import { Dimensions, Platform, StatusBar } from "react-native";
import { isIphoneX } from "react-native-iphone-x-helper";

function getStatusBarHeight() {
  if (Platform.OS === "ios") {
    if (isIphoneX()) {
      return 44;
    }
    return 20;
  }
  return StatusBar.currentHeight;
}

export const HEADER_BACKGROUND_COLOR = "#0096FA";
export const HEADER_TINT_COLOR = "#fff";
export const CARD_BACKGROUND_COLOR = "#fff";
export const PRIMARY_COLOR = "#0096FA";
export const SECONDARY_COLOR = "#EF4444";
export const BACKGROUND_COLOR = "#F4F6F9";
export const HIGHLIGHT_COLOR = "#16A34A";
export const MUTE_COLOR = "#EF4444";
export const BORDER_COLOR = "#E2E8F0";
export const DARK_BORDER_COLOR = "#2D3440";
export const TEXT_SECONDARY_COLOR = "#64748B";
export const DARK_TEXT_SECONDARY_COLOR = "#94A3B8";

export const WINDOW_WIDTH = Math.floor(Dimensions.get("window").width);
export const WINDOW_HEIGHT = Math.floor(Dimensions.get("window").height);

// https://material.io/guidelines/layout/structure.html#structure-app-bar
export const APPBAR_HEIGHT = Platform.OS === "ios" ? 44 : 56;
export const STATUSBAR_HEIGHT = getStatusBarHeight();
export const DRAWER_WIDTH =
  WINDOW_WIDTH - (Platform.OS === "android" ? 56 : 64);
