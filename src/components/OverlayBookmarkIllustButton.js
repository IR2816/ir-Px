/* eslint-disable camelcase */

import React from "react";
import { View, StyleSheet, Text } from "react-native";
import BookmarkIllustButton from "./BookmarkIllustButton";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(15, 23, 42, 0.68)",
    bottom: 6,
    right: 6,
    position: "absolute",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
  },
  bookmarkCount: {
    marginRight: 4,
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
});

const OverlayBookmarkIllustButton = (props) => {
  const { item, isShowLikeCount } = props;
  const showLikeCount = isShowLikeCount && item.total_bookmarks > 0;
  return (
    <View style={styles.container}>
      {showLikeCount && (
        <Text style={styles.bookmarkCount}>{item.total_bookmarks}</Text>
      )}
      <BookmarkIllustButton {...props} />
    </View>
  );
};

export default OverlayBookmarkIllustButton;
