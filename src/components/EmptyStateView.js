import React from "react";
import { View, StyleSheet } from "react-native";
import { withTheme, Text } from "react-native-paper";
import { Icon } from "react-native-elements";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 32,
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  titleContainer: {
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});

const EmptyState = (props) => {
  const {
    iconName,
    iconType,
    iconSize,
    iconStyle,
    title,
    description,
    actionButton,
    theme,
  } = props;
  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View
        style={[
          styles.iconWrapper,
          { backgroundColor: theme.colors.surfaceMuted },
        ]}
      >
        <Icon
          name={iconName}
          type={iconType}
          size={iconSize || 34}
          style={iconStyle}
          color={theme.colors.textSecondary}
        />
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
        {description && (
          <Text
            style={[styles.description, { color: theme.colors.textSecondary }]}
          >
            {description}
          </Text>
        )}
      </View>
      {actionButton}
    </View>
  );
};

export default withTheme(EmptyState);
