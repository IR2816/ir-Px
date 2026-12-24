import firebase from '@react-native-firebase/app';
import analytics from '@react-native-firebase/analytics';

export const hasDefaultFirebaseApp = () =>
  firebase.apps.some((app) => app.name === '[DEFAULT]');

export const logAnalyticsEvent = (name, parameters) => {
  if (!hasDefaultFirebaseApp()) {
    return;
  }

  analytics().logEvent(name, parameters);
};

export const logAnalyticsScreenView = (screenName) => {
  if (!hasDefaultFirebaseApp()) {
    return;
  }

  analytics().logScreenView({
    screen_name: screenName,
    screen_class: screenName,
  });
};
