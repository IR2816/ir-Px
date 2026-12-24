/* eslint-disable camelcase */
import React, { Component } from "react";
import { StyleSheet, View, RefreshControl, FlatList } from "react-native";
import { withTheme, Text } from "react-native-paper";
import moment from "moment";
import { connectLocalization } from "./Localization";
import NoResult from "./NoResult";
import Loader from "./Loader";
import PXTouchable from "./PXTouchable";
import PXThumbnailTouchable from "./PXThumbnailTouchable";
import PXImage from "./PXImage";
import { globalStyles, globalStyleVariables } from "../styles";
import { SCREENS } from "../common/constants";

const styles = StyleSheet.create({
  commentContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  nameCommentContainer: {
    flex: 1,
    flexDirection: "column",
    marginLeft: 12,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
  },
  authorBadge: {
    backgroundColor: globalStyleVariables.PRIMARY_COLOR,
    marginLeft: 6,
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: 10,
  },
  authorBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  replyToContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  replyToUserName: {
    marginLeft: 5,
  },
  dateAndReply: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  date: {
    fontSize: 12,
  },
  replyButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: globalStyleVariables.PRIMARY_COLOR,
  },
  comment: {
    marginTop: 5,
  },
  commentText: {
    fontSize: 14,
    lineHeight: 20,
  },
  stamp: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginTop: 4,
  },
  nullResultContainer: {
    flex: 1,
    alignItems: "center",
  },
  footer: {
    marginBottom: 20,
  },
});
class CommentList extends Component {
  handleOnPressUser = (userId) => {
    const {
      navigation: { push },
    } = this.props;
    push(SCREENS.UserDetail, { userId });
  };

  renderRow = ({ item }) => {
    const {
      authorId,
      i18n,
      onPressReplyCommentButton,
      renderCommentReplies,
      theme,
    } = this.props;
    return (
      <View key={item.id} style={styles.commentContainer}>
        <PXThumbnailTouchable
          uri={item.user.profile_image_urls.medium}
          onPress={() => this.handleOnPressUser(item.user.id)}
        />
        <View style={styles.nameCommentContainer}>
          <View style={styles.nameContainer}>
            <PXTouchable onPress={() => this.handleOnPressUser(item.user.id)}>
              <Text style={styles.name}>{item.user.name}</Text>
            </PXTouchable>
            {item.user.id === authorId && (
              <View style={styles.authorBadge}>
                <Text style={styles.authorBadgeText}>
                  {i18n.commentWorkAuthor}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.comment}>
            {item.comment ? (
              <Text style={styles.commentText}>{item.comment}</Text>
            ) : null}
            {item.stamp?.stamp_url && (
              <PXImage uri={item.stamp.stamp_url} style={styles.stamp} />
            )}
          </View>
          <View style={styles.dateAndReply}>
            <Text style={[styles.date, { color: theme.colors.textSecondary }]}>
              {moment(item.date).format("YYYY-MM-DD HH:mm")}
            </Text>
            {onPressReplyCommentButton && (
              <>
                <Text> ・ </Text>
                <PXTouchable
                  onPress={() => onPressReplyCommentButton(item)}
                  hitSlop={{ top: 20, left: 20, bottom: 20, right: 20 }}
                >
                  <Text style={styles.replyButtonText}>
                    {i18n.commentReply}
                  </Text>
                </PXTouchable>
              </>
            )}
          </View>
          {item.has_replies &&
            renderCommentReplies &&
            renderCommentReplies(item.id)}
        </View>
      </View>
    );
  };

  renderFooter = () => {
    const {
      data: { nextUrl, loading },
    } = this.props;
    return nextUrl && loading ? (
      <View style={styles.footer}>
        <Loader />
      </View>
    ) : null;
  };

  handleOnPressUser = (userId) => {
    const {
      navigation: { push },
    } = this.props;
    push(SCREENS.UserDetail, { userId });
  };

  renderList = () => {
    const {
      data: { items, refreshing },
      onRefresh,
      loadMoreItems,
      maxItems,
    } = this.props;
    if (maxItems) {
      return items.slice(0, maxItems).map((item) => {
        return this.renderRow({ item });
      });
    }
    return (
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={this.renderRow}
        onEndReachedThreshold={0.1}
        onEndReached={loadMoreItems}
        removeClippedSubviews={false}
        ListFooterComponent={this.renderFooter}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    );
  };

  render() {
    const {
      data: { items, loading, loaded },
      i18n,
      theme,
    } = this.props;
    return (
      <View
        style={[
          globalStyles.container,
          { backgroundColor: theme.colors.background },
        ]}
      >
        {!loaded && loading && <Loader />}
        {loaded ? this.renderList() : null}
        {loaded && (!items || !items.length) && (
          <NoResult text={i18n.noComments} />
        )}
      </View>
    );
  }
}

export default withTheme(connectLocalization(CommentList));
