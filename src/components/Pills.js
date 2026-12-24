import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { withTheme } from "react-native-paper";
import PXTouchable from "./PXTouchable";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  subContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  pillButton: {
    minHeight: 34,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  pillTitle: {
    fontSize: 13,
    fontWeight: "600",
  },
});

const Pills = (props) => {
  const {
    items,
    selectedIndex,
    style,
    onPressItem,
    renderRightButton,
    theme,
  } = props;
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
        style,
      ]}
    >
      <View style={styles.subContainer}>
        {items.map((item, index) => {
          const isSelected = index === selectedIndex;
          return (
            <PXTouchable
              key={item.title}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => onPressItem(index)}
              style={[
                styles.pillButton,
                {
                  backgroundColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.surfaceMuted,
                },
              ]}
            >
              <Text
                style={[
                  styles.pillTitle,
                  {
                    color: isSelected ? "#FFFFFF" : theme.colors.textSecondary,
                  },
                ]}
              >
                {item.title}
              </Text>
            </PXTouchable>
          );
        })}
      </View>
      {renderRightButton && renderRightButton()}
    </View>
  );
};

export default withTheme(Pills);
