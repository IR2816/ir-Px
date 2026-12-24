import React, { Component } from "react";
import { View, StyleSheet } from "react-native";
import { withTheme, Text } from "react-native-paper";
import { connectLocalization } from "./Localization";
import PXTouchable from "./PXTouchable";
import PXImage from "./PXImage";
import OverlayBookmarkNovelButton from "./OverlayBookmarkNovelButton";
import OverlayNovelPages from "./OverlayNovelPages";
import OverlayMutedIndicator from "./OverlayMutedIndicator";
import { globalStyleVariables } from "../styles";

const HIGHLIGHT_BORDER_WIDTH = 3;
const styles = StyleSheet.create({
  innerContainer: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  contentContainer: {
    flexDirection: "row",
  },
  muteContainer: {
    height: 120,
    justifyContent: "center",
  },
  imageContainer: {
    width: 82,
    height: 112,
    borderRadius: 10,
    overflow: "hidden",
  },
  highlight: {
    borderWidth: HIGHLIGHT_BORDER_WIDTH,
    borderColor: globalStyleVariables.HIGHLIGHT_COLOR,
  },
  subRightContainer: {
    flex: 1,
    marginLeft: 14,
    justifyContent: "flex-start",
  },
  seriesTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: globalStyleVariables.PRIMARY_COLOR,
    marginBottom: 3,
  },
  title: {
    fontWeight: "700",
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 4,
  },
  user: {
    fontSize: 13,
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  infoPill: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  info: {
    fontSize: 11,
    fontWeight: "600",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  tag: {
    fontSize: 12,
    lineHeight: 17,
  },
});

class NovelListViewItem extends Component {
  renderTags = (tags, theme) => (
    <View style={styles.tagsContainer}>
      <Text
        numberOfLines={2}
        style={[styles.tag, { color: theme.colors.textSecondary }]}
      >
        {tags.map((tag) => `#${tag.name}`).join("  ")}
      </Text>
    </View>
  );

  render() {
    const {
      i18n,
      item,
      onPressItem,
      containerStyle,
      imageStyle,
      isHighlight,
      isMute,
      theme,
      isShowLikeCount,
    } = this.props;
    return (
      <PXTouchable
        style={[
          styles.innerContainer,
          { backgroundColor: theme.colors.surface },
          containerStyle,
          isHighlight && styles.highlight,
        ]}
        onPress={onPressItem}
        disabled={isMute}
      >
        {isMute ? (
          <View style={styles.muteContainer}>
            <OverlayMutedIndicator />
          </View>
        ) : (
          <View style={styles.contentContainer}>
            <View
              style={[
                styles.imageContainer,
                { backgroundColor: theme.colors.surfaceMuted },
              ]}
            >
              <PXImage
                uri={item.image_urls.square_medium}
                style={[
                  {
                    resizeMode: "cover",
                    flex: 1,
                  },
                  imageStyle,
                ]}
              />
              {
                <OverlayBookmarkNovelButton
                  item={item}
                  total={item.total_bookmarks}
                  isShowLikeCount={isShowLikeCount}
                />
              }
              {item.page_count > 1 ? (
                <OverlayNovelPages total={item.page_count} />
              ) : null}
            </View>
            <View style={styles.subRightContainer}>
              {item.series && item.series.id && (
                <Text numberOfLines={1} style={styles.seriesTitle}>
                  {item.series.title}
                </Text>
              )}
              <Text numberOfLines={2} style={styles.title} ellipsisMode="tail">
                {item.title}
              </Text>
              <Text
                numberOfLines={1}
                style={[styles.user, { color: theme.colors.textSecondary }]}
              >
                by {item.user.name}
              </Text>
              <View style={styles.metaRow}>
                <View
                  style={[
                    styles.infoPill,
                    { backgroundColor: theme.colors.surfaceMuted },
                  ]}
                >
                  <Text
                    style={[styles.info, { color: theme.colors.textSecondary }]}
                  >
                    {`${item.text_length}${i18n.novelWords}`}
                  </Text>
                </View>
              </View>
              {item.tags && item.tags.length
                ? this.renderTags(item.tags, theme)
                : null}
            </View>
          </View>
        )}
      </PXTouchable>
    );
  }
}

export default withTheme(connectLocalization(NovelListViewItem));
