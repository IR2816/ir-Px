import React, { Component, forwardRef } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Text, useTheme } from "react-native-paper";
import Loader from "./Loader";
import EmptyStateView from "./EmptyStateView";
import PXTouchable from "./PXTouchable";
import PXThumbnailTouchable from "./PXThumbnailTouchable";
import FollowButtonContainer from "../containers/FollowButtonContainer";
import IllustItem from "./IllustItem";
import NovelItem from "./NovelItem";
import { SCREENS } from "../common/constants";

const AVATAR_SIZE = 48;
const PREVIEW_COLUMNS = 3;
const CARD_HORIZONTAL_MARGIN = 12;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 12,
  },
  itemContainer: {
    marginHorizontal: CARD_HORIZONTAL_MARGIN,
    marginBottom: 14,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
  },
  imagePreviews: {
    flexDirection: "row",
  },
  userInfoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  userName: {
    marginLeft: 12,
    fontSize: 15,
    fontWeight: "700",
    flexShrink: 1,
  },
  footer: {
    marginBottom: 20,
  },
});

class UserList extends Component {
  renderItem = ({ item }) => {
    const { theme } = this.props;
    return (
      <View
        key={item.user.id}
        style={[
          styles.itemContainer,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.imagePreviews}>
          {item.illusts &&
            item.illusts.map((illust, index) => (
              <IllustItem
                key={`userIllust-${illust.id}`}
                illustId={illust.id}
                index={index}
                numColumns={PREVIEW_COLUMNS}
                parentContainerMargin={CARD_HORIZONTAL_MARGIN}
                theme={theme}
                onPressItem={() =>
                  this.handleOnPressIllustPreview(item.illusts, index)
                }
              />
            ))}
          {(!item.illusts || !item.illusts.length) &&
            item.novels &&
            item.novels.map((novel, index) => (
              <NovelItem
                key={`userNovel-${novel.id}`}
                gridView
                novelId={novel.id}
                index={index}
                numColumns={PREVIEW_COLUMNS}
                onPressItem={() =>
                  this.handleOnPressNovelPreview(item.novels, index)
                }
              />
            ))}
        </View>
        <View style={styles.userInfoContainer}>
          <PXTouchable
            style={styles.userInfo}
            onPress={() => this.handleOnPressAvatar(item.user.id)}
          >
            <PXThumbnailTouchable
              uri={item.user.profile_image_urls.medium}
              size={AVATAR_SIZE}
              onPress={() => this.handleOnPressAvatar(item.user.id)}
            />
            <Text numberOfLines={1} style={styles.userName}>
              {item.user.name}
            </Text>
          </PXTouchable>
          <FollowButtonContainer userId={item.user.id} />
        </View>
      </View>
    );
  };

  renderFooter = () => {
    const {
      userList: { nextUrl },
    } = this.props;
    return nextUrl ? (
      <View style={styles.footer}>
        <Loader />
      </View>
    ) : null;
  };

  handleOnPressIllustPreview = (illusts, index) => {
    const {
      navigation: { push },
    } = this.props;
    push(SCREENS.Detail, { items: illusts, index });
  };

  handleOnPressNovelPreview = (novels, index) => {
    const {
      navigation: { push },
    } = this.props;
    push(SCREENS.NovelDetail, { items: novels, index });
  };

  handleOnPressAvatar = (userId) => {
    const {
      navigation: { push },
    } = this.props;
    push(SCREENS.UserDetail, { userId });
  };

  render() {
    const {
      userList: { items, loading, loaded, refreshing },
      loadMoreItems,
      onRefresh,
      theme,
      innerRef,
    } = this.props;
    return (
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        {!loaded && loading && <Loader />}
        {loaded && !loading && (!items || !items.length) ? (
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            <EmptyStateView
              iconName="users"
              iconType="feather"
              title="No users found"
              description="Pull down to refresh and try again."
              actionButton={
                onRefresh ? (
                  <PXTouchable
                    onPress={onRefresh}
                    style={{
                      paddingHorizontal: 22,
                      paddingVertical: 10,
                      borderRadius: 20,
                      backgroundColor: theme.colors.primary,
                    }}
                  >
                    <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
                      Retry
                    </Text>
                  </PXTouchable>
                ) : null
              }
            />
          </ScrollView>
        ) : null}
        {items && items.length ? (
          <FlatList
            ref={innerRef}
            data={items}
            contentContainerStyle={styles.listContent}
            keyExtractor={(item) => item.user.id.toString()}
            renderItem={this.renderItem}
            onEndReachedThreshold={0.1}
            onEndReached={loadMoreItems}
            ListFooterComponent={this.renderFooter}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        ) : null}
      </View>
    );
  }
}

export default forwardRef((props, ref) => {
  const navigation = useNavigation();
  const theme = useTheme();
  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <UserList {...props} navigation={navigation} theme={theme} innerRef={ref} />
  );
});
