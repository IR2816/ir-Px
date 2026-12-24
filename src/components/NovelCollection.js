import React from "react";
import { View, StyleSheet } from "react-native";
import { withTheme, Text } from "react-native-paper";
import Icon from "react-native-vector-icons/Feather";
import NovelList from "./NovelList";
import PXTouchable from "./PXTouchable";

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginBottom: 14,
  },
  listCard: {
    borderRadius: 16,
    overflow: "hidden",
  },
  title: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "700",
  },
  viewAllContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  total: {
    fontWeight: "700",
    fontSize: 12.5,
    marginRight: 4,
  },
  viewMoreText: {
    fontSize: 12.5,
    fontWeight: "600",
  },
  chevronIcon: {
    marginLeft: 2,
  },
});

const NovelCollection = (props) => {
  const {
    items,
    title,
    total,
    viewMoreTitle,
    maxItems,
    onPressViewMore,
    theme,
  } = props;
  if (!items || !items.length) {
    return null;
  }
  return (
    <View style={styles.container}>
      <View style={styles.title}>
        <Text style={styles.titleText}>{title}</Text>
        <PXTouchable
          onPress={onPressViewMore}
          hitSlop={{ top: 16, left: 16, bottom: 16, right: 16 }}
        >
          <View
            style={[
              styles.viewAllContainer,
              { backgroundColor: theme.colors.surfaceMuted },
            ]}
          >
            {total ? (
              <Text style={[styles.total, { color: theme.colors.primary }]}>
                {total}
              </Text>
            ) : null}
            <Text
              style={[styles.viewMoreText, { color: theme.colors.primary }]}
            >
              {viewMoreTitle}
            </Text>
            <Icon
              name="chevron-right"
              size={14}
              style={styles.chevronIcon}
              color={theme.colors.primary}
            />
          </View>
        </PXTouchable>
      </View>
      <View style={styles.listCard}>
        <NovelList
          data={{ loading: false, loaded: true, refreshing: false, items }}
          maxItems={maxItems}
        />
      </View>
    </View>
  );
};

export default withTheme(NovelCollection);
