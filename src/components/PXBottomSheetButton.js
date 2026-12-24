import React from "react";
import { View, StyleSheet } from "react-native";
import { Icon } from "react-native-elements";
import { withTheme, Text } from "react-native-paper";
import PXTouchable from "./PXTouchable";

const styles = StyleSheet.create({
  bottomSheetListItem: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    height: 52,
    paddingHorizontal: 4,
  },
  iconContainer: {
    width: 32,
    alignItems: "center",
  },
  bottomSheetText: {
    marginLeft: 18,
    fontSize: 15,
    fontWeight: "500",
  },
});

const PXBottomSheetButton = ({
  onPress,
  iconName,
  iconType,
  iconSize,
  text,
  textStyle,
  theme,
}) => (
  <PXTouchable onPress={onPress}>
    <View style={styles.bottomSheetListItem}>
      {iconName && iconType && (
        <View style={styles.iconContainer}>
          <Icon
            name={iconName}
            type={iconType}
            size={iconSize || 22}
            color={theme.colors.text}
          />
        </View>
      )}

      <Text style={[styles.bottomSheetText, textStyle]}>{text}</Text>
    </View>
  </PXTouchable>
);

export default withTheme(PXBottomSheetButton);
