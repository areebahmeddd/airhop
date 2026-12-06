#!/usr/bin/env bash
# Stamps the version into app.json and the iOS project, then commits and tags.
#
# Usage: scripts/release.sh X.Y.Z         final release, committed on main
#        scripts/release.sh X.Y.Z-rc.N    release candidate, tag only
#
# A release candidate's commit is made off main and reachable from its tag
# alone, so main, the landing page and the changelog keep describing the last
# final release until the final itself is tagged.
set -euo pipefail

ARG="${1:-}"
if [[ ! "$ARG" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]?)\.(0|[1-9][0-9]?)(-rc\.([1-9][0-9]?))?$ ]]; then
  echo "Usage: scripts/release.sh X.Y.Z | X.Y.Z-rc.N (minor and patch 0 to 99, N 1 to 98)" >&2
  exit 1
fi
MAJOR="${BASH_REMATCH[1]}"
MINOR="${BASH_REMATCH[2]}"
PATCH="${BASH_REMATCH[3]}"
RC="${BASH_REMATCH[5]}"
if [ "${RC:-0}" -gt 98 ]; then
  echo "A release candidate is numbered 1 to 98; 99 is the final's." >&2
  exit 1
fi

# A candidate's version carries no suffix, since iOS accepts only numbers.
VERSION="${MAJOR}.${MINOR}.${PATCH}"
TAG="v${ARG}"
FINAL_TAG="v${VERSION}"
# The Android versionCode and iOS build number. The last two digits are the
# candidate, or 99 for the final, so each upload sorts above the one before:
# 1.1.0-rc.1 is 1010001, 1.1.0 is 1010099.
BUILD=$((MAJOR * 1000000 + MINOR * 10000 + PATCH * 100 + ${RC:-99}))

if [ -z "$RC" ] && ! command -v git-cliff >/dev/null 2>&1; then
  echo "git-cliff is not installed. Install it: winget install orhun.git-cliff" >&2
  exit 1
fi

cd "$(git rev-parse --show-toplevel)"

BRANCH="$(git branch --show-current)"
if [ "$BRANCH" != "main" ]; then
  echo "Must be on main (currently on ${BRANCH:-a detached HEAD})." >&2
  exit 1
fi

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "Working tree has uncommitted changes to tracked files." >&2
  exit 1
fi

git fetch origin main --tags
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
  echo "main is behind origin/main. Pull first." >&2
  exit 1
fi

if git rev-parse -q --verify "refs/tags/${TAG}" >/dev/null; then
  echo "Tag ${TAG} already exists." >&2
  exit 1
fi
if [ -n "$RC" ] && git rev-parse -q --verify "refs/tags/${FINAL_TAG}" >/dev/null; then
  echo "${FINAL_TAG} is already released; a candidate for it would ship nothing new." >&2
  exit 1
fi
# Candidates are off main, so only their tags record the build numbers the
# stores have seen, and the stores refuse a repeat.
LAST_RC="$(git tag -l "${FINAL_TAG}-rc.*" | sed 's/.*-rc\.//' | sort -n | tail -1)"
if [ -n "$RC" ] && [ -n "$LAST_RC" ] && [ "$RC" -le "$LAST_RC" ]; then
  echo "${FINAL_TAG}-rc.${LAST_RC} is already tagged; the next candidate is rc.$((LAST_RC + 1))." >&2
  exit 1
fi

# main holds the last final's build number; anything not above it is a typo.
CURRENT_BUILD="$(node -p "require('./app.json').expo.android.versionCode")"
if [ "$BUILD" -le "$CURRENT_BUILD" ]; then
  echo "${TAG} builds as ${BUILD}, not above the released ${CURRENT_BUILD}." >&2
  exit 1
fi

if [ -n "$RC" ]; then
  git switch -q --detach
  # Back to main however the script ends, discarding a half-done stamp; the
  # tag keeps the commit.
  trap 'git switch -q --discard-changes main' EXIT
fi

sed -i -E "s/(\"version\": \")[^\"]*(\")/\1${VERSION}\2/" app.json
grep -q "\"version\": \"${VERSION}\"" app.json

sed -i -E "s/(\"versionCode\": )[0-9]+/\1${BUILD}/" app.json
grep -q "\"versionCode\": ${BUILD}" app.json

RELEASE_DATE="$(date -u +%F)"
sed -i -E "s/(\"releaseDate\": \")[^\"]*(\")/\1${RELEASE_DATE}\2/" app.json
grep -q "\"releaseDate\": \"${RELEASE_DATE}\"" app.json

sed -i -E "s/(MARKETING_VERSION = )[^;]*(;)/\1${VERSION}\2/" ios/Airhop.xcodeproj/project.pbxproj
sed -i -E "s/(CURRENT_PROJECT_VERSION = )[^;]*(;)/\1${BUILD}\2/" ios/Airhop.xcodeproj/project.pbxproj
grep -q "MARKETING_VERSION = ${VERSION};" ios/Airhop.xcodeproj/project.pbxproj
grep -q "CURRENT_PROJECT_VERSION = ${BUILD};" ios/Airhop.xcodeproj/project.pbxproj

git add app.json ios/Airhop.xcodeproj/project.pbxproj

if [ -n "$RC" ]; then
  git commit -m "chore(release): set version for ${TAG}"
  git tag -a "${TAG}" -m "${TAG}"
  echo
  echo "Tagged ${TAG} (${VERSION}, build ${BUILD}) at $(git rev-parse --short HEAD), off main. Review it, then:"
  echo "  git push origin refs/tags/${TAG}"
  exit 0
fi

git-cliff --config cliff.toml --unreleased --tag "${TAG}" --prepend docs/dev/CHANGELOG.md
sed -i '/^$/N;/^\n$/D' docs/dev/CHANGELOG.md

CODENAME=$(sed -n "s/^[[:space:]]*\"${MAJOR}\":[[:space:]]*\"\([^\"]*\)\".*/\1/p" src/data/releases.ts | head -1)
if [ -n "${CODENAME}" ]; then
  sed -i "0,/^## ${TAG} (/s//## ${TAG} · ${CODENAME} (/" docs/dev/CHANGELOG.md
fi

git add docs/dev/CHANGELOG.md

# No [skip ci]: GitHub applies it to a tag push of this commit too, and the tag
# push is what starts the release workflow.
git commit -m "chore(release): set version and changelog for ${TAG}"
git tag -a "${TAG}" -m "${TAG}"

echo
echo "Tagged ${TAG} (build ${BUILD}) at $(git rev-parse --short HEAD). Review the commit, then:"
echo "  git push origin main"
echo "  git push origin refs/tags/${TAG}"
