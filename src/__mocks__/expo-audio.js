// Jest mock for expo-audio.
//
// The real module reads a prototype off a native class at import time. That
// class does not exist in node, so anything that transitively imports it throws
// before a test runs, and mesh-service does, through services/audio-session.
//
// Inert, and only the surface the app imports: nothing asserts on audio.
const setAudioModeAsync = jest.fn(async () => undefined);

const recorderState = {
  canRecord: false,
  isRecording: false,
  durationMillis: 0,
  mediaServicesDidReset: false,
  url: null,
};

const recorder = {
  record: jest.fn(),
  pause: jest.fn(),
  stop: jest.fn(async () => undefined),
  prepareToRecordAsync: jest.fn(async () => undefined),
  getStatus: jest.fn(() => ({ ...recorderState })),
  isRecording: false,
  uri: null,
};

module.exports = {
  setAudioModeAsync,
  AudioModule: {
    getRecordingPermissionsAsync: jest.fn(async () => ({ granted: true })),
    requestRecordingPermissionsAsync: jest.fn(async () => ({ granted: true })),
  },
  RecordingPresets: { HIGH_QUALITY: {}, LOW_QUALITY: {} },
  useAudioPlayer: jest.fn(() => ({
    play: jest.fn(),
    pause: jest.fn(),
    seekTo: jest.fn(async () => undefined),
    remove: jest.fn(),
  })),
  useAudioPlayerStatus: jest.fn(() => ({
    playing: false,
    currentTime: 0,
    duration: 0,
    didJustFinish: false,
  })),
  useAudioRecorder: jest.fn(() => recorder),
  useAudioRecorderState: jest.fn(() => ({ ...recorderState })),
};
