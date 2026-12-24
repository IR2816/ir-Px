import React, { Component } from "react";
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Linking,
  RefreshControl,
  Platform,
  InteractionManager,
} from "react-native";
import { connect } from "react-redux";
import { withTheme, Text } from "react-native-paper";
import Hyperlink from "react-native-hyperlink";
import Icon from "react-native-vector-icons/FontAwesome";
import truncate from "lodash.truncate";
import * as Animatable from "react-native-animatable";
import Share from "react-native-share";
import FollowButtonContainer from "../../containers/FollowButtonContainer";
import { logAnalyticsEvent } from "../../common/helpers/firebase";
import { connectLocalization } from "../../components/Localization";
import PremiumBadge from "../../components/PremiumBadge";
import PXHeader from "../../components/PXHeader";
import IllustCollection from "../../components/IllustCollection";
import NovelCollection from "../../components/NovelCollection";
import PXTouchable from "../../components/PXTouchable";
import PXThumbnail from "../../components/PXThumbnail";
import PXThumbnailTouchable from "../../components/PXThumbnailTouchable";
import PXImage from "../../components/PXImage";
import PXBottomSheet from "../../components/PXBottomSheet";
import PXBottomSheetButton from "../../components/PXBottomSheetButton";
import PXBottomSheetCancelButton from "../../components/PXBottomSheetCancelButton";
import HeaderMenuButton from "../../components/HeaderMenuButton";
import Loader from "../../components/Loader";
import * as userDetailActionCreators from "../../common/actions/userDetail";
import * as userIllustsActionCreators from "../../common/actions/userIllusts";
import * as userMangasActionCreators from "../../common/actions/userMangas";
import * as userNovelsActionCreators from "../../common/actions/userNovels";
import * as userBookmarkIllustsActionCreators from "../../common/actions/userBookmarkIllusts";
import * as userBookmarkNovelsActionCreators from "../../common/actions/userBookmarkNovels";
import * as muteUsersActionCreators from "../../common/actions/muteUsers";
import { makeGetUserDetailPageItems } from "../../common/selectors";
import { SCREENS, FOLLOWING_TYPES } from "../../common/constants";
import { globalStyleVariables } from "../../styles";

const avatarSize = 80;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  coverOuterContainer: {
    height: 150,
  },
  coverScrim: {
    ...StyleSheet.absoluteFillObject,
    height: 110,
    backgroundColor: "rgba(15, 23, 42, 0.25)",
  },
  avatarContainer: {
    position: "absolute",
    bottom: 0,
    width: globalStyleVariables.WINDOW_WIDTH,
    alignItems: "center",
  },
  avatarRing: {
    padding: 3,
    borderRadius: (avatarSize + 6) / 2,
  },
  profileContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  userNameContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  userName: {
    fontSize: 21,
    fontWeight: "700",
  },
  premiumBadge: {
    marginLeft: 6,
  },
  linksRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 6,
  },
  linkItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
    marginVertical: 2,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  statChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    marginHorizontal: 5,
  },
  statCount: {
    fontSize: 14,
    fontWeight: "700",
    marginRight: 4,
  },
  statType: {
    fontSize: 13,
  },
  row: {
    flexDirection: "row",
  },
  infoContainer: {
    marginHorizontal: 12,
    marginTop: 14,
    marginBottom: 14,
    borderRadius: 16,
  },
  commentContainer: {
    padding: 16,
  },
  hyperlink: {
    color: "#0284C7",
  },
  externalLink: {
    fontWeight: "600",
    fontSize: 13,
  },
  icon: {
    fontSize: 14,
    marginRight: 5,
  },
  navbarHeader: {
    margin: 10,
    ...Platform.select({
      ios: {
        top: 15,
      },
    }),
    alignItems: "center",
    opacity: 0,
  },
  thumnailNameContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  nameContainer: {
    flexDirection: "column",
    marginLeft: 10,
  },
  headerText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "600",
  },
  headerSubText: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 11,
  },
  followButton: {
    borderColor: "#FFFFFF",
  },
  followButtonText: {
    color: "#FFFFFF",
  },
});

class UserDetail extends Component {
  static defaultProps = {
    userDetail: { refreshing: false },
    userIllusts: {},
    userMangas: {},
    userNovels: {},
    userBookmarkIllusts: {},
  };

  constructor(props) {
    super(props);
    this.state = {
      isScrolled: false,
      isShowTitle: false,
      isOpenMenuBottomSheet: false,
    };
  }

  componentDidMount() {
    const { userId, userDetail, route } = this.props;
    InteractionManager.runAfterInteractions(() => {
      logAnalyticsEvent(`Screen_${SCREENS.UserDetail}`, {
        id: userId.toString(),
        fromDeepLink: !!route?.params?.id || !!route?.params?.uid,
      });
      if (!userDetail?.item) {
        this.fetchUserInfos();
      }
    });
  }

  fetchUserInfos = () => {
    const {
      userId,
      fetchUserDetail,
      clearUserDetail,
      fetchUserIllusts,
      clearUserIllusts,
      fetchUserMangas,
      clearUserMangas,
      fetchUserNovels,
      clearUserNovels,
      fetchUserBookmarkIllusts,
      clearUserBookmarkIllusts,
      fetchUserBookmarkNovels,
      clearUserBookmarkNovels,
    } = this.props;
    clearUserDetail(userId);
    clearUserIllusts(userId);
    clearUserMangas(userId);
    clearUserNovels(userId);
    clearUserBookmarkIllusts(userId);
    clearUserBookmarkNovels(userId);
    fetchUserDetail(userId);
    fetchUserIllusts(userId);
    fetchUserMangas(userId);
    fetchUserNovels(userId);
    fetchUserBookmarkIllusts(userId);
    fetchUserBookmarkNovels(userId);
  };

  handleOnLinkPress = (url) => {
    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          return null;
        }
        return Linking.openURL(url);
      })
      .catch((err) => err);
  };

  handleOnRefresh = () => {
    this.fetchUserInfos();
  };

  handleOnScroll = ({ nativeEvent }) => {
    const { userDetail } = this.props;
    const { isShowTitle, isScrolled } = this.state;
    let newState;
    if (userDetail && userDetail.item) {
      if (nativeEvent.contentOffset.y >= 135) {
        if (!isScrolled) {
          if (!isShowTitle) {
            newState = {
              isScrolled: true,
              isShowTitle: true,
            };
          } else {
            newState = {
              isScrolled: true,
            };
          }
        } else if (!isShowTitle) {
          newState = {
            isShowTitle: true,
          };
        }
      } else if (isShowTitle) {
        newState = {
          isShowTitle: false,
        };
      }
      if (newState) {
        this.setState(newState);
      }
    }
  };

  handleOnPressHeaderBackButton = () => {
    const { navigation } = this.props;
    navigation.goBack();
  };

  handleOnPressOpenMenuBottomSheet = () => {
    this.setState({
      isOpenMenuBottomSheet: true,
    });
  };

  handleOnCancelMenuBottomSheet = () => {
    this.setState({
      isOpenMenuBottomSheet: false,
    });
  };

  handleOnPressShareUser = () => {
    const { user } = this.props.userDetailItem;
    const shareOptions = {
      message: `${user.name} #pxviewr`,
      url: `https://www.pixiv.net/users/${user.id}`,
    };
    Share.open(shareOptions)
      .then(this.handleOnCancelMenuBottomSheet)
      .catch(this.handleOnCancelMenuBottomSheet);
  };

  handleOnPressToggleMuteUser = () => {
    const {
      userId,
      isMuteUser,
      addMuteUser,
      removeMuteUser,
      userDetailItem: { user },
    } = this.props;
    if (isMuteUser) {
      removeMuteUser(userId);
    } else {
      addMuteUser({
        id: user.id,
        name: user.name,
        profile_image_urls: user.profile_image_urls,
      });
    }
    this.handleOnCancelMenuBottomSheet();
  };

  handleOnPressViewUserFollowing = () => {
    const {
      userId,
      navigation: { navigate },
    } = this.props;
    navigate(SCREENS.UserFollowing, {
      userId,
      followingType: FOLLOWING_TYPES.PUBLIC,
    });
  };

  handleOnPressViewUserMyPixiv = () => {
    const {
      userId,
      navigation: { navigate },
    } = this.props;
    navigate(SCREENS.UserMyPixiv, {
      userId,
    });
  };

  renderHeaderTitle = () => {
    const { userDetailItem } = this.props;
    const { isShowTitle, isScrolled } = this.state;
    if (!userDetailItem || !userDetailItem.user) {
      return null;
    }
    const { user } = userDetailItem;
    return (
      <Animatable.View
        style={[
          styles.thumnailNameContainer,
          {
            opacity: isScrolled ? 1 : 0,
            flex: 1,
            justifyContent: Platform.OS === "android" ? "flex-start" : "center",
          },
        ]}
        // eslint-disable-next-line no-nested-ternary
        animation={isScrolled ? (isShowTitle ? "fadeIn" : "fadeOut") : null}
        duration={100}
      >
        <PXThumbnailTouchable uri={user.profile_image_urls.medium} />
        <View style={styles.nameContainer}>
          <Text
            style={styles.headerText}
            ellipsizeMode="tail"
            numberOfLines={1}
          >
            {user.name}
          </Text>
          <Text
            style={styles.headerSubText}
            ellipsizeMode="tail"
            numberOfLines={1}
          >
            @{user.account}
          </Text>
        </View>
      </Animatable.View>
    );
  };

  renderHeaderRight = () => {
    const { userDetailItem, authUser } = this.props;
    if (!userDetailItem || !userDetailItem.user) {
      return null;
    }
    const { user } = userDetailItem;
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {user && ((authUser && user.id !== authUser.id) || !authUser) && (
          <FollowButtonContainer
            userId={user.id}
            buttonStyle={styles.followButton}
            textStyle={styles.followButtonText}
          />
        )}
        <HeaderMenuButton
          onPress={this.handleOnPressOpenMenuBottomSheet}
          style={{ marginLeft: 10 }}
        />
      </View>
    );
  };

  renderProfile = (detail) => {
    const { i18n, theme } = this.props;
    if (!detail || !detail.user || !detail.profile) {
      return null;
    }
    const avatarUri =
      detail.user.profile_image_urls && detail.user.profile_image_urls.medium;
    return (
      <View>
        <View style={styles.coverOuterContainer}>
          <View style={styles.coverInnerContainer}>
            <PXImage
              uri={avatarUri}
              style={{
                resizeMode: "cover",
                width: globalStyleVariables.WINDOW_WIDTH,
                height: 110,
                backgroundColor: theme.colors.surfaceMuted,
              }}
              blurRadius={Platform.OS === "android" ? 2 : 8}
            />
            <View style={styles.coverScrim} />
          </View>
          <View style={styles.avatarContainer}>
            <View
              style={[
                styles.avatarRing,
                { backgroundColor: theme.colors.background },
              ]}
            >
              <PXThumbnail uri={avatarUri} size={avatarSize} />
            </View>
          </View>
        </View>
        <View style={styles.profileContainer}>
          <View style={styles.userNameContainer}>
            <Text style={styles.userName}>{detail.user.name}</Text>
            {detail.profile.is_premium && (
              <PremiumBadge containerStyle={styles.premiumBadge} />
            )}
          </View>
          {detail.profile.webpage || detail.profile.twitter_account ? (
            <View style={styles.linksRow}>
              {detail.profile.webpage ? (
                <View style={styles.linkItem}>
                  <Icon
                    name="home"
                    style={[styles.icon, { color: theme.colors.textSecondary }]}
                  />
                  <Hyperlink
                    linkStyle={[
                      styles.externalLink,
                      { color: theme.colors.textSecondary },
                    ]}
                    linkText={truncate(
                      detail.profile.webpage.replace(/https?:\/\//i, ""),
                      { length: 18 }
                    )}
                    onPress={(url) => this.handleOnLinkPress(url)}
                  >
                    <Text style={styles.stat}>{detail.profile.webpage}</Text>
                  </Hyperlink>
                </View>
              ) : null}
              {detail.profile.twitter_account ? (
                <View style={styles.linkItem}>
                  <Icon
                    name="twitter"
                    style={[styles.icon, { color: theme.colors.textSecondary }]}
                  />
                  <Hyperlink
                    linkStyle={[
                      styles.externalLink,
                      { color: theme.colors.textSecondary },
                    ]}
                    linkText={detail.profile.twitter_account}
                    onPress={(url) => this.handleOnLinkPress(url)}
                  >
                    <Text style={styles.stat}>
                      {detail.profile.twitter_url}
                    </Text>
                  </Hyperlink>
                </View>
              ) : null}
            </View>
          ) : null}
          <View style={styles.statsRow}>
            <PXTouchable onPress={this.handleOnPressViewUserFollowing}>
              <View
                style={[
                  styles.statChip,
                  { backgroundColor: theme.colors.surface },
                ]}
              >
                <Text style={styles.statCount}>
                  {detail.profile.total_follow_users}
                </Text>
                <Text
                  style={[
                    styles.statType,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {i18n.following}
                </Text>
              </View>
            </PXTouchable>
            <PXTouchable onPress={this.handleOnPressViewUserMyPixiv}>
              <View
                style={[
                  styles.statChip,
                  { backgroundColor: theme.colors.surface },
                ]}
              >
                <Text style={styles.statCount}>
                  {detail.profile.total_mypixiv_users}
                </Text>
                <Text
                  style={[
                    styles.statType,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {i18n.myPixiv}
                </Text>
              </View>
            </PXTouchable>
          </View>
        </View>
        {detail.user.comment ? (
          <View
            style={[
              styles.infoContainer,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <View style={styles.commentContainer}>
              <Hyperlink
                linkStyle={styles.hyperlink}
                onPress={(url) => this.handleOnLinkPress(url)}
              >
                <Text selectable>{detail.user.comment}</Text>
              </Hyperlink>
            </View>
          </View>
        ) : null}
      </View>
    );
  };

  renderIllustCollection = (items, profile) => {
    const { userId, navigation, i18n } = this.props;
    return (
      <IllustCollection
        title={i18n.userIllusts}
        total={profile.total_illusts}
        viewMoreTitle={i18n.worksCount}
        items={items}
        maxItems={6}
        onPressViewMore={() => navigation.push(SCREENS.UserIllusts, { userId })}
        navigation={navigation}
      />
    );
  };

  renderMangaCollection = (items, profile) => {
    const { userId, navigation, i18n } = this.props;
    return (
      <IllustCollection
        title={i18n.userMangas}
        total={profile.total_manga}
        viewMoreTitle={i18n.worksCount}
        items={items}
        maxItems={6}
        onPressViewMore={() => navigation.push(SCREENS.UserMangas, { userId })}
        navigation={navigation}
      />
    );
  };

  renderNovelCollection = (items, profile) => {
    const { userId, navigation, i18n } = this.props;
    return (
      <NovelCollection
        title={i18n.userNovels}
        total={profile.total_novels}
        viewMoreTitle={i18n.worksCount}
        items={items}
        maxItems={3}
        onPressViewMore={() => navigation.push(SCREENS.UserNovels, { userId })}
      />
    );
  };

  renderBookmarkIllusts = (items) => {
    const { userId, navigation, i18n } = this.props;
    return (
      <IllustCollection
        title={i18n.illustMangaCollection}
        viewMoreTitle={i18n.list}
        items={items}
        maxItems={6}
        onPressViewMore={() =>
          navigation.push(SCREENS.UserBookmarkIllusts, { userId })
        }
        navigation={navigation}
      />
    );
  };

  renderBookmarkNovels = (items) => {
    const { userId, navigation, i18n } = this.props;
    return (
      <NovelCollection
        title={i18n.novelCollection}
        viewMoreTitle={i18n.list}
        items={items}
        maxItems={3}
        onPressViewMore={() =>
          navigation.push(SCREENS.UserBookmarkNovels, { userId })
        }
      />
    );
  };

  renderContent = (detail) => {
    const {
      userIllusts,
      userMangas,
      userNovels,
      userBookmarkIllusts,
      userBookmarkNovels,
      userIllustsItems,
      userMangasItems,
      userNovelsItems,
      userBookmarkIllustsItems,
      userBookmarkNovelsItems,
    } = this.props;
    return (
      <SafeAreaView>
        {this.renderProfile(detail)}
        {userIllusts &&
        !userIllusts.loading &&
        userIllusts.items &&
        userIllusts.items.length
          ? this.renderIllustCollection(userIllustsItems, detail.profile)
          : null}
        {userMangas &&
        !userMangas.loading &&
        userMangas.items &&
        userMangas.items.length
          ? this.renderMangaCollection(userMangasItems, detail.profile)
          : null}
        {userNovels &&
        !userNovels.loading &&
        userNovels.items &&
        userNovels.items.length
          ? this.renderNovelCollection(userNovelsItems, detail.profile)
          : null}
        {userBookmarkIllusts &&
        !userBookmarkIllusts.loading &&
        userBookmarkIllusts.items &&
        userBookmarkIllusts.items.length
          ? this.renderBookmarkIllusts(userBookmarkIllustsItems)
          : null}
        {userBookmarkNovels &&
        !userBookmarkNovels.loading &&
        userBookmarkNovels.items &&
        userBookmarkNovels.items.length
          ? this.renderBookmarkNovels(userBookmarkNovelsItems)
          : null}
      </SafeAreaView>
    );
  };

  render() {
    const {
      userDetail: { loaded, loading, refreshing, item },
      userDetailItem,
      userId,
      authUser,
      isMuteUser,
      i18n,
      theme,
    } = this.props;
    const { isOpenMenuBottomSheet } = this.state;
    return (
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <PXHeader
          headerTitle={this.renderHeaderTitle()}
          headerRight={this.renderHeaderRight()}
          darkTheme
          withShadow
          showBackButton
          onPressBackButton={this.handleOnPressHeaderBackButton}
        />
        {(!loaded || loading) && !item && <Loader />}
        {loaded && !loading && !item && (
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
            }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={this.handleOnRefresh}
              />
            }
          >
            <Text style={{ fontSize: 15, marginBottom: 12 }}>
              {i18n.noSearchResult}
            </Text>
            <PXTouchable
              onPress={this.handleOnRefresh}
              style={{
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderRadius: 18,
                backgroundColor: theme.colors.primary,
              }}
            >
              <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
                {i18n.ok}
              </Text>
            </PXTouchable>
          </ScrollView>
        )}
        {item &&
        userDetailItem &&
        userDetailItem.user &&
        userDetailItem.profile ? (
          <ScrollView
            onScroll={this.handleOnScroll}
            scrollEventThrottle={16}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={this.handleOnRefresh}
              />
            }
          >
            {this.renderContent(userDetailItem)}
          </ScrollView>
        ) : null}
        <PXBottomSheet
          visible={isOpenMenuBottomSheet}
          onCancel={this.handleOnCancelMenuBottomSheet}
        >
          <PXBottomSheetButton
            onPress={this.handleOnPressShareUser}
            iconName="share"
            iconType="entypo"
            text={i18n.share}
          />
          {((authUser && userId !== authUser.id) || !authUser) && (
            <PXBottomSheetButton
              onPress={this.handleOnPressToggleMuteUser}
              iconName="user-times"
              iconType="font-awesome"
              text={isMuteUser ? i18n.userMuteRemove : i18n.userMuteAdd}
            />
          )}
          <PXBottomSheetCancelButton
            onPress={this.handleOnCancelMenuBottomSheet}
            text={i18n.cancel}
          />
        </PXBottomSheet>
      </View>
    );
  }
}

export default withTheme(
  connectLocalization(
    connect(
      () => {
        const getUserDetailPageItem = makeGetUserDetailPageItems();
        return (state, props) => {
          const {
            auth,
            userDetail,
            userIllusts,
            userMangas,
            userNovels,
            userBookmarkIllusts,
            userBookmarkNovels,
            muteUsers,
          } = state;
          const userId =
            props.userId ||
            props.route.params.userId ||
            parseInt(props.route.params.id || props.route.params.uid, 10);
          const {
            userDetailItem,
            userIllustsItems,
            userMangasItems,
            userNovelsItems,
            userBookmarkIllustsItems,
            userBookmarkNovelsItems,
          } = getUserDetailPageItem(state, props);
          const isMuteUser = muteUsers.items.some((m) => m.id === userId);
          return {
            authUser: auth.user,
            userDetail: userDetail[userId],
            userIllusts: userIllusts[userId],
            userMangas: userMangas[userId],
            userNovels: userNovels[userId],
            userBookmarkIllusts: userBookmarkIllusts[userId],
            userBookmarkNovels: userBookmarkNovels[userId],
            userDetailItem,
            userIllustsItems,
            userMangasItems,
            userNovelsItems,
            userBookmarkIllustsItems,
            userBookmarkNovelsItems,
            userId,
            isMuteUser,
          };
        };
      },
      {
        ...userDetailActionCreators,
        ...userIllustsActionCreators,
        ...userMangasActionCreators,
        ...userNovelsActionCreators,
        ...userBookmarkIllustsActionCreators,
        ...userBookmarkNovelsActionCreators,
        ...muteUsersActionCreators,
      }
    )(UserDetail)
  )
);
