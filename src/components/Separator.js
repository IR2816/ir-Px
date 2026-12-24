import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";

const styles = StyleSheet.create({
  separatorContainer: {
    paddingHorizontal: 16,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
});

const Separator = ({ noPadding }) => {
  const theme = useTheme();
  return (
    <View style={!noPadding && styles.separatorContainer}>
      <View
        style={[styles.separator, { backgroundColor: theme.colors.border }]}
      />
    </View>
  );
};

export default Separator;
