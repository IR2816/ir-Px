import React, { useEffect, useState, useRef } from "react";
import { View, StyleSheet, StatusBar, Platform } from "react-native";
import { useSelector } from "react-redux";
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
  useLinking,
} from "@react-navigation/native";
import { getStateFromPath } from "@react-navigation/core";
import {
  DefaultTheme as PaperDefaultTheme,
  DarkTheme as PaperDarkTheme,
  Provider as PaperProvider,
} from "react-native-paper";
import SplashScreen from "react-native-splash-screen";
import FlashMessage from "react-native-flash-message";
import AppNavigator from "../../navigations/AppNavigator";
import AuthNavigator from "../../navigations/AuthNavigator";
import Loader from "../../components/Loader";
import ModalRoot from "../../containers/ModalRoot";
import PXSnackbar from "../../components/PXSnackbar";
import ErrorBoundary from "../../components/ErrorBoundary";
import { THEME_TYPES, SCREENS } from "../../common/constants";
import { globalStyleVariables } from "../../styles";
import usePrevious from "../../common/hooks/usePrevious";
import { logAnalyticsScreenView } from "../../common/helpers/firebase";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const getActiveRouteName = (state) => {
  const route = state.routes[state.index];

  if (route.state) {
    // Dive into nested navigators
    return getActiveRouteName(route.state);
  }

  return route.name;
};

const App = () => {
  const [initialState, setInitialState] = useState();
  const [navigationIsReady, setNavigationIsReady] = useState(false);
  const rehydrated = useSelector((state) => state.auth.rehydrated);
  const user = useSelector((state) => state.auth.user);
  const initialRouteName = useSelector(
    (state) => state.initialScreenSettings.routeName
  );
  const themeName = useSelector((state) => state.theme.name);
  const navigationRef = useRef();
  const routeNameRef = useRef();
  const prevRehydrated = usePrevious(rehydrated);

  const { getInitialState } = useLinking(navigationRef, {
    prefixes: [
      "https://www.pixiv.net/en",
      "https://www.pixiv.net",
      "http://www.pixiv.net",
      "http://www.pixiv.net/en",
      "https://touch.pixiv.net",
      "pixiv://",
    ],
    config: {
      [SCREENS.Detail]: "artworks/:illustId",
      [SCREENS.NovelDetail]: "novel/show.php",
      [SCREENS.UserDetail]: "users/:uid",
      // workaround to handle deep link to one screen with multiple path
      [`${SCREENS.Detail}-1`]: "illusts/:illustId",
      [`${SCREENS.Detail}-2`]: "member_illust.php",
      [`${SCREENS.NovelDetail}-1`]: "novels/:novelId",
      [`${SCREENS.UserDetail}-1`]: "member.php",
      [SCREENS.Login]: "account/login",
    },
    getStateFromPath: (path, options) => {
      const state = getStateFromPath(path, options);
      const newRoutes = [...state.routes];
      // eslint-disable-next-line prefer-destructuring
      newRoutes[0].name = newRoutes[0].name.split("-")[0];
      let routes;
      if (user) {
        routes = [
          {
            name: SCREENS.Main, // Load tab navigation first
          },
          ...newRoutes,
        ];
      } else {
        routes = newRoutes;
      }
      return {
        ...state,
        routes,
      };
    },
  });

  useEffect(() => {
    Promise.race([
      getInitialState(),
      new Promise((resolve) =>
        // Timeout in 150ms if `getInitialState` doesn't resolve
        // Workaround for https://github.com/facebook/react-native/issues/25675
        setTimeout(resolve, 150)
      ),
    ])
      .catch((e) => {
        console.error("Error getting initial state ", e);
      })
      .then((state) => {
        if (state !== undefined) {
          setInitialState(state);
        }

        setNavigationIsReady(true);
      });
  }, [getInitialState]);

  useEffect(() => {
    if (rehydrated && navigationIsReady) {
      const state = navigationRef.current.getRootState();
      // Save the initial route name
      routeNameRef.current = getActiveRouteName(state);
    }
  }, [rehydrated, navigationIsReady]);

  useEffect(() => {
    if (!prevRehydrated && rehydrated) {
      SplashScreen.hide();
    }
  }, [prevRehydrated, rehydrated]);

  const handleOnNavigationStateChange = (state) => {
    const previousRouteName = routeNameRef.current;
    const currentRouteName = getActiveRouteName(state);
    if (previousRouteName !== currentRouteName) {
      logAnalyticsScreenView(currentRouteName);
    }
    routeNameRef.current = currentRouteName;
  };

  let renderComponent;
  let theme;
  const isDark = themeName === THEME_TYPES.DARK;
  const extraColorsConfig = {
    primary: globalStyleVariables.PRIMARY_COLOR,
    activeTint: globalStyleVariables.PRIMARY_COLOR,
    headerBackground: isDark ? "#181C22" : globalStyleVariables.PRIMARY_COLOR,
    modalTitleBackground: isDark ? "#181C22" : "#EEF2F6",
    bottomTabBarBackground: isDark ? "#181C22" : "#FFFFFF",
    surfaceMuted: isDark ? "#252B35" : "#EEF2F6",
    textSecondary: isDark
      ? globalStyleVariables.DARK_TEXT_SECONDARY_COLOR
      : globalStyleVariables.TEXT_SECONDARY_COLOR,
    border: isDark
      ? globalStyleVariables.DARK_BORDER_COLOR
      : globalStyleVariables.BORDER_COLOR,
  };
  if (isDark) {
    theme = {
      ...PaperDarkTheme,
      ...NavigationDarkTheme,
      colors: {
        ...PaperDarkTheme.colors,
        ...NavigationDarkTheme.colors,
        ...extraColorsConfig,
        background: "#111418",
        surface: "#1C2128",
        text: "#F1F5F9",
      },
    };
  } else {
    theme = {
      ...PaperDefaultTheme,
      ...NavigationDefaultTheme,
      colors: {
        ...PaperDefaultTheme.colors,
        ...NavigationDefaultTheme.colors,
        ...extraColorsConfig,
        background: "#F4F6F9",
        surface: "#FFFFFF",
        text: "#1A202C",
      },
    };
  }
  if (!rehydrated || !navigationIsReady) {
    renderComponent = <Loader />;
  } else if (user) {
    renderComponent = <AppNavigator initialRouteName={initialRouteName} />;
  } else {
    renderComponent = <AuthNavigator />;
  }
  return (
    <PaperProvider theme={theme}>
      <ErrorBoundary>
        {(!rehydrated || !navigationIsReady) && <Loader />}
        {rehydrated && navigationIsReady && (
          <NavigationContainer
            ref={navigationRef}
            initialState={initialState}
            theme={theme}
            onStateChange={handleOnNavigationStateChange}
          >
            <View style={styles.container}>
              <StatusBar
                barStyle={
                  Platform.OS === "ios" && !isDark
                    ? "dark-content"
                    : "light-content"
                }
                backgroundColor={theme.colors.headerBackground}
                // translucent
                animated
              />
              {renderComponent}
              <FlashMessage />
              <ModalRoot />
              <PXSnackbar />
            </View>
          </NavigationContainer>
        )}
      </ErrorBoundary>
    </PaperProvider>
  );
};

export default App;
