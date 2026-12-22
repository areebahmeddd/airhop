const GITHUB_OWNER = "areebahmeddd";

export const SITE_URL = "https://airhop.1mindlabs.org";

export const REPO_URL = `https://github.com/${GITHUB_OWNER}/airhop`;

export const FIRMWARE_URL = `https://github.com/${GITHUB_OWNER}/airlink`;

export const CLI_URL = `https://github.com/${GITHUB_OWNER}/airhop-cli`;

export const SPONSOR_URL = `https://github.com/sponsors/${GITHUB_OWNER}`;

export const AUTHOR_NAME = "Areeb Ahmed";

export const AUTHOR_URL = "https://areeb.dev";

export const BITCHAT_URL = "https://bitchat.free";

export const SOCIAL_LINKS = {
  x: "https://x.com/areebahmeddd",
  instagram: "https://instagram.com/areebahmeddd",
  linkedin: "https://linkedin.com/in/areebahmeddd",
} as const;

export const STORE_LINKS = {
  appStore: "https://apps.apple.com/app/airhop/id000000000",
  testFlight: "https://testflight.apple.com/join/airhop",
  playStore:
    "https://play.google.com/store/apps/details?id=org.onemindlabs.airhop",
  zapstore: "https://zapstore.dev/apps/org.onemindlabs.airhop",
  npm: "https://npmjs.com/package/airhop-cli",
} as const;

export const REPO_LINKS = {
  license: `${REPO_URL}/blob/main/LICENSE`,
  contributing: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
  securityReview: `${REPO_URL}/blob/main/.github/agents/security-review.md`,
  architectureDoc: `${REPO_URL}/blob/main/docs/spec/ARCHITECTURE.md`,
  threatModelDoc: `${REPO_URL}/blob/main/docs/spec/ARCHITECTURE.md#11-threat-model`,
  protocolsDoc: `${REPO_URL}/blob/main/docs/spec/PROTOCOLS.md`,
  glossaryDoc: `${REPO_URL}/blob/main/docs/dev/GLOSSARY.md`,
  progressDoc: `${REPO_URL}/blob/main/docs/dev/PROGRESS.md`,
  roadmapDoc: `${REPO_URL}/blob/main/docs/design/ROADMAP.md`,
  visionDoc: `${REPO_URL}/blob/main/docs/design/VISION.md`,
  airhopWhitepaper: `${AUTHOR_URL}/airhop-whitepaper.pdf`,
  airlinkWhitepaper: `${AUTHOR_URL}/airlink-whitepaper.pdf`,
  issues: `${REPO_URL}/issues`,
  discussions: `${REPO_URL}/discussions`,
  releases: `${REPO_URL}/releases/latest`,
  firmwareReleases: `${FIRMWARE_URL}/releases/latest`,
  apk: `${REPO_URL}/releases/latest/download/airhop.apk`,
  pressAssets: `${REPO_URL}/tree/maintainer/press-kit/press/out`,
} as const;
