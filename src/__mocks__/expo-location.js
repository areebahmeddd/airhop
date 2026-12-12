// Jest mock for expo-location.
//
// Empty on purpose: most suites reach location-service or place-names-store only
// through an import, and the simulation relies on an empty module meaning "no
// fix", so a phone is placed nowhere until a scenario installs a location
// fabric. A suite that exercises location passes jest.mock its own factory,
// which wins over this file.
module.exports = {};
