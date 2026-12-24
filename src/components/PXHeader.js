import React from "react";
import { StyleSheet, View, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { HeaderBackButton } from "@react-navigation/stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "react-native-paper";
import DrawerMenuButton from "./DrawerMenuButton";
import { globalStyleVariables } from "../styles";

const styles = StyleSheet.create({
  containerShadow: {
    ...Platform.select({
      ios: {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "rgba(0, 0, 0, 0.14)",
      },
      android: {
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 3,
        shadowOffset: {
          height: 1,
        },
        elevation: 3,
      },
    }),
  },
  containerDark: {
    backgroundColor: globalStyleVariables.PRIMARY_COLOR,
  },
  absolutePosition: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
  },
  overlayHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
  },
  subContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: globalStyleVariables.APPBAR_HEIGHT,
  },
});

const PXHeader = ({
  showMenuButton,
  showBackButton,
  headerTitle,
  headerRight,
  darkTheme,
  absolutePosition,
  overlayHeader,
  withShadow = true,
  onPressBackButton,
}) => {
  const theme = useTheme();
  const navigation = useNavigation();

  const handleOnPressDrawerMenuButton = () => {
    navigation.openDrawer();
  };

  const handleOnPressBackButton = () => {
    if (onPressBackButton) {
      onPressBackButton();
    } else {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={[
        { backgroundColor: theme.colors.headerBackground },
        absolutePosition && styles.absolutePosition,
        overlayHeader && styles.overlayHeader,
        withShadow &&
          !overlayHeader &&
          !absolutePosition &&
          styles.containerShadow,
      ]}
    >
      <View style={styles.subContainer}>
        {showMenuButton && (
          <DrawerMenuButton
            onPress={handleOnPressDrawerMenuButton}
            color={darkTheme ? "#fff" : globalStyleVariables.PRIMARY_COLOR}
          />
        )}
        {showBackButton && (
          <HeaderBackButton
            onPress={handleOnPressBackButton}
            tintColor={darkTheme ? "#fff" : theme.colors.text}
          />
        )}
        {headerTitle}
        {headerRight}
      </View>
    </SafeAreaView>
  );
};

export default PXHeader;
