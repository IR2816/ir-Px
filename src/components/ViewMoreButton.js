import React from "react";
import { StyleSheet, View } from "react-native";
import { Icon } from "react-native-elements";
import { withTheme, Text } from "react-native-paper";
import { connectLocalization } from "./Localization";
import PXTouchable from "./PXTouchable";

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    marginVertical: 4,
  },
  viewMoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 22,
    borderWidth: 1,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
  },
  chevronIcon: {
    marginLeft: 6,
  },
});

const ViewMoreButton = ({ i18n, onPress, theme }) => (
  <View style={styles.container}>
    <PXTouchable onPress={onPress}>
      <View
        style={[
          styles.viewMoreContainer,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Text style={[styles.text, { color: theme.colors.primary }]}>
          {i18n.viewMore}
        </Text>
        <Icon
          name="chevron-down"
          type="feather"
          size={16}
          style={styles.chevronIcon}
          color={theme.colors.primary}
        />
      </View>
    </PXTouchable>
  </View>
);

export default withTheme(connectLocalization(ViewMoreButton));
