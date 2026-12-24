import React from "react";
import { View, StyleSheet } from "react-native";
import { withTheme, Text } from "react-native-paper";
import IonicIcon from "react-native-vector-icons/Ionicons";
import PXTouchable from "./PXTouchable";

const styles = StyleSheet.create({
  bottomSheetListItem: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    height: 52,
    paddingHorizontal: 4,
    marginTop: 4,
  },
  iconContainer: {
    width: 32,
    alignItems: "center",
  },
  bottomSheetCancelText: {
    marginLeft: 18,
    fontSize: 15,
    fontWeight: "500",
  },
});

const PXBottomSheetCancelButton = ({ onPress, text, textStyle, theme }) => (
  <PXTouchable onPress={onPress}>
    <View style={styles.bottomSheetListItem}>
      <View style={styles.iconContainer}>
        <IonicIcon
          name="md-close"
          size={22}
          color={theme.colors.textSecondary}
        />
      </View>
      <Text
        style={[
          styles.bottomSheetCancelText,
          { color: theme.colors.textSecondary },
          textStyle,
        ]}
      >
        {text}
      </Text>
    </View>
  </PXTouchable>
);

export default withTheme(PXBottomSheetCancelButton);
