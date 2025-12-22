// Jest setup file
// Extended matchers are now built-in to @testing-library/react-native

// Mock structuredClone if not available
if (typeof globalThis.structuredClone === 'undefined') {
  globalThis.structuredClone = (obj: any) => JSON.parse(JSON.stringify(obj));
}

// Mock Expo's winter runtime to avoid import scope issues
(globalThis as any).__ExpoImportMetaRegistry = {
  register: jest.fn(),
  get: jest.fn(),
};

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
  useLocalSearchParams: jest.fn(),
  Redirect: 'Redirect',
}));
