jest.doMock('@react-native-firebase/app', () => ({
  __esModule: true,
  default: { apps: [] },
}));

jest.doMock('@react-native-firebase/analytics', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const firebase = require('@react-native-firebase/app').default;
const analytics = require('@react-native-firebase/analytics').default;
const {
  hasDefaultFirebaseApp,
  logAnalyticsEvent,
  logAnalyticsScreenView,
} = require('../../../src/common/helpers/firebase');

describe('Firebase helpers', () => {
  const logEvent = jest.fn();
  const logScreenView = jest.fn();

  beforeEach(() => {
    firebase.apps.length = 0;
    analytics.mockReturnValue({ logEvent, logScreenView });
    jest.clearAllMocks();
  });

  it('detects when no native Firebase app is configured', () => {
    expect(hasDefaultFirebaseApp()).toBe(false);
  });

  it('does not treat a named app as the default app', () => {
    firebase.apps.push({ name: 'other' });

    expect(hasDefaultFirebaseApp()).toBe(false);
  });

  it('skips analytics when no native Firebase app is configured', () => {
    logAnalyticsEvent('test_event', { value: 1 });
    logAnalyticsScreenView('Home');

    expect(analytics).not.toHaveBeenCalled();
  });

  it('logs analytics when a native Firebase app is configured', () => {
    firebase.apps.push({ name: '[DEFAULT]' });

    logAnalyticsEvent('test_event', { value: 1 });
    logAnalyticsScreenView('Home');

    expect(analytics).toHaveBeenCalledTimes(2);
    expect(logEvent).toHaveBeenCalledWith('test_event', { value: 1 });
    expect(logScreenView).toHaveBeenCalledWith({
      screen_name: 'Home',
      screen_class: 'Home',
    });
  });
});
