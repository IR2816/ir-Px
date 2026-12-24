import React from "react";
import { View, StyleSheet, Text } from "react-native";
import BookmarkNovelButton from "./BookmarkNovelButton";

const styles = StyleSheet.create({
  container: {
    bottom: 6,
    right: 6,
    position: "absolute",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 14,
  },
  gridViewContainer: {
    backgroundColor: "rgba(15, 23, 42, 0.6)",
  },
  listViewContainer: {
    backgroundColor: "rgba(15, 23, 42, 0.68)",
  },
  bookmarkCount: {
    marginRight: 4,
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
});

const OverlayBookmarkNovelButton = ({
  total,
  gridView,
  isShowLikeCount,
  ...restProps
}) => {
  return (
    <View
      style={[
        styles.container,
        gridView ? styles.gridViewContainer : styles.listViewContainer,
      ]}
    >
      {isShowLikeCount && total > 0 && (
        <Text style={styles.bookmarkCount}>{total}</Text>
      )}
      <BookmarkNovelButton {...restProps} />
    </View>
  );
};

export default OverlayBookmarkNovelButton;
