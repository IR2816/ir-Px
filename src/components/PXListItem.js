import React from "react";
import { StyleSheet } from "react-native";
import { List, Divider, useTheme } from "react-native-paper";

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
  },
});

const PXListItem = ({ withDivider = true, ...restProps }) => {
  const theme = useTheme();
  if (withDivider) {
    return (
      <>
        <List.Item {...restProps} />
        <Divider
          style={[styles.divider, { backgroundColor: theme.colors.border }]}
        />
      </>
    );
  }
  return <List.Item {...restProps} />;
};

export default PXListItem;
