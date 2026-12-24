import React, { Component } from "react";
import { View, StyleSheet, ViewPropTypes, Image, Text } from "react-native";
import { PropTypes } from "prop-types";
import { connect } from "react-redux";
import { DarkTheme } from "react-native-paper";
import PXTouchable from "./PXTouchable";
import PXImage from "./PXImage";
import OverlayImagePages from "./OverlayImagePages";
import OverlayUgoiraIndicator from "./OverlayUgoiraIndicator";
import OverlayBookmarkIllustButton from "./OverlayBookmarkIllustButton";
import OverlayMutedIndicator from "./OverlayMutedIndicator";
import { makeGetIllustItem } from "../common/selectors";
import { globalStyleVariables } from "../styles";

const HIGHLIGHT_BORDER_WIDTH = 3;
const GRID_GAP = 4;
const styles = StyleSheet.create({
  highlight: {
    borderWidth: HIGHLIGHT_BORDER_WIDTH,
    borderColor: globalStyleVariables.HIGHLIGHT_COLOR,
  },
  modernInfo: {
    height: 50,
    paddingHorizontal: 10,
    paddingVertical: 7,
    justifyContent: "center",
  },
  modernTitle: {
    fontSize: 12.5,
    fontWeight: "600",
  },
  modernAuthor: {
    marginTop: 2,
    fontSize: 11,
  },
});

class IllustItem extends Component {
  static propTypes = {
    item: PropTypes.object.isRequired,
    index: PropTypes.number.isRequired,
    numColumns: PropTypes.number.isRequired,
    onPressItem: PropTypes.func.isRequired,
    parentContainerMargin: PropTypes.number,
    containerStyle: ViewPropTypes.style,
    imageStyle: Image.propTypes.style,
    isHighlight: PropTypes.bool,
    isMute: PropTypes.bool,
    showMetadata: PropTypes.bool,
    theme: PropTypes.object,
  };

  static defaultProps = {
    parentContainerMargin: 0,
    containerStyle: {},
    imageStyle: {},
    isHighlight: false,
    isMute: false,
    showMetadata: false,
    theme: null,
  };

  shouldComponentUpdate(nextProps) {
    const {
      item: prevItem,
      isHighlight: prevIsHighlight,
      isMute: prevIsMute,
      isShowLikeCount: prevIsShowLikeCount,
      showMetadata: prevShowMetadata,
      theme: prevTheme,
    } = this.props;
    const {
      item,
      isHighlight,
      isMute,
      isShowLikeCount,
      showMetadata,
      theme,
    } = nextProps;
    // console.log(item.id, (prevItem.is_bookmarked !== item.is_bookmarked) || (prevItem.user.is_followed !== item.user.is_followed));
    return (
      prevItem.is_bookmarked !== item.is_bookmarked ||
      prevItem.user.is_followed !== item.user.is_followed ||
      prevItem.title !== item.title ||
      prevItem.user.name !== item.user.name ||
      prevIsHighlight !== isHighlight ||
      prevIsMute !== isMute ||
      prevIsShowLikeCount !== isShowLikeCount ||
      prevShowMetadata !== showMetadata ||
      (prevTheme && prevTheme.dark) !== (theme && theme.dark)
    );
  }

  render() {
    const {
      item,
      index,
      numColumns,
      onPressItem,
      parentContainerMargin,
      containerStyle,
      imageStyle,
      isHighlight,
      isMute,
      hideBookmarkButton,
      isShowLikeCount,
      showMetadata,
      theme,
    } = this.props;
    const imageWidthOffset = isHighlight ? HIGHLIGHT_BORDER_WIDTH * 2 + 1 : 1;
    const itemSize = Math.floor(
      (globalStyleVariables.WINDOW_WIDTH -
        parentContainerMargin * 2 -
        GRID_GAP * (numColumns - 1)) /
        numColumns
    );
    return (
      <PXTouchable
        style={[
          {
            marginRight: index % numColumns < numColumns - 1 ? GRID_GAP : 0,
            marginBottom: GRID_GAP,
            backgroundColor: theme
              ? theme.colors.surface
              : DarkTheme.colors.surface,
            width: itemSize,
            height: itemSize,
          },
          containerStyle,
          isHighlight && styles.highlight,
        ]}
        onPress={onPressItem}
        disabled={isMute}
      >
        {isMute ? (
          <OverlayMutedIndicator />
        ) : (
          <View>
            <PXImage
              uri={item.image_urls.square_medium}
              style={[
                {
                  resizeMode: "cover",
                  width: itemSize - imageWidthOffset,
                  height: itemSize - imageWidthOffset,
                },
                imageStyle,
              ]}
            />
            {!hideBookmarkButton && (
              <OverlayBookmarkIllustButton
                item={item}
                isShowLikeCount={isShowLikeCount}
              />
            )}
          </View>
        )}
        {item.meta_pages && item.meta_pages.length ? (
          <OverlayImagePages total={item.meta_pages.length} />
        ) : null}
        {item.type === "ugoira" && <OverlayUgoiraIndicator />}
        {showMetadata && !isMute && (
          <View style={styles.modernInfo}>
            <Text
              numberOfLines={1}
              style={[styles.modernTitle, { color: theme.colors.text }]}
            >
              {item.title}
            </Text>
            <Text
              numberOfLines={1}
              style={[
                styles.modernAuthor,
                { color: theme.dark ? "#A1A8B2" : "#77818B" },
              ]}
            >
              {item.user.name}
            </Text>
          </View>
        )}
      </PXTouchable>
    );
  }
}

export default connect(() => {
  const getIllustItem = makeGetIllustItem();
  return (state, props) => {
    const { highlightTags, muteTags, muteUsers, likeButtonSettings } = state;
    const item = getIllustItem(state, props);
    const { tags, user } = item;
    return {
      item,
      isHighlight: tags.some((t) => highlightTags.items.includes(t.name)),
      isMute:
        tags.some((t) => muteTags.items.includes(t.name)) ||
        muteUsers.items.some((m) => m.id === user.id),
      isShowLikeCount: likeButtonSettings.isShowLikeCount,
    };
  };
})(IllustItem);
