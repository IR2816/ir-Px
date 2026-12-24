import React, { Component, useRef } from "react";
import { StyleSheet, View, ScrollView, Alert } from "react-native";
import { connect } from "react-redux";
import { useScrollToTop } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "react-native-elements";
import { withTheme } from "react-native-paper";
// import CookieManager from 'react-native-cookies';
import { connectLocalization } from "../../components/Localization";
import UserCover from "../../components/UserCover";
import PXListItem from "../../components/PXListItem";
import * as authActionCreators from "../../common/actions/auth";
import * as browsingHistoryIllustsActionCreators from "../../common/actions/browsingHistoryIllusts";
import * as browsingHistoryNovelsActionCreators from "../../common/actions/browsingHistoryNovels";
import * as searchHistoryActionCreators from "../../common/actions/searchHistory";
import * as themeActionCreators from "../../common/actions/theme";
import { SCREENS, THEME_TYPES } from "../../common/constants";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  listContainer: {
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
  },
  menuItem: {
    minHeight: 54,
    paddingHorizontal: 12,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: "500",
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginRight: 4,
  },
  chevron: {
    alignSelf: "center",
    marginRight: 4,
  },
});

const menuList = [
  {
    id: "works",
    title: "myWorks",
    icon: "image",
    type: "feather",
  },
  {
    id: "connection",
    title: "connection",
    icon: "users",
    type: "feather",
  },
  {
    id: "collection",
    title: "collection",
    icon: "heart",
    type: "feather",
  },
  {
    id: "browsingHistory",
    title: "browsingHistory",
    icon: "clock",
    type: "feather",
  },
];

const menuList2 = [
  {
    id: "settings",
    title: "settings",
    icon: "settings",
    type: "feather",
  },
  {
    id: "feedback",
    title: "feedback",
    icon: "message-circle",
    type: "feather",
  },
  {
    id: "logout",
    title: "logout",
    icon: "log-out",
    type: "feather",
    destructive: true,
  },
];

class MyPage extends Component {
  handleOnPressListItem = (item) => {
    const {
      user,
      navigation: { navigate },
    } = this.props;
    switch (item.id) {
      case "works":
        navigate(SCREENS.MyWorks, { userId: user.id });
        break;
      case "collection":
        navigate(SCREENS.MyCollection, { userId: user.id });
        break;
      case "connection":
        navigate(SCREENS.MyConnection, { userId: user.id });
        break;
      case "browsingHistory":
        navigate(SCREENS.BrowsingHistory);
        break;
      case "settings": {
        navigate(SCREENS.Settings);
        break;
      }
      case "feedback": {
        navigate(SCREENS.Feedback);
        break;
      }
      case "logout": {
        this.handleOnPressLogout();
        break;
      }
      default:
        break;
    }
  };

  handleOnPressLogout = () => {
    const { user, i18n } = this.props;
    if (user.isProvisionalAccount) {
      Alert.alert(
        i18n.logoutConfirmNoRegisterTitle,
        i18n.logoutConfirmNoRegisterDescription,
        [
          { text: i18n.cancel, style: "cancel" },
          {
            text: i18n.commentRequireAccountRegistrationAction,
            onPress: this.handleOnPressRegisterAccount,
          },
          {
            text: i18n.logout,
            style: "destructive",
            onPress: this.handleOnPressConfirmLogout,
          },
        ],
        { cancelable: false }
      );
    } else {
      Alert.alert(
        i18n.logoutConfirm,
        null,
        [
          { text: i18n.cancel, style: "cancel" },
          {
            text: i18n.logout,
            style: "destructive",
            onPress: this.handleOnPressConfirmLogout,
          },
        ],
        { cancelable: false }
      );
    }
  };

  handleOnPressConfirmLogout = () => {
    const {
      clearBrowsingHistoryIllusts,
      clearBrowsingHistoryNovels,
      clearSearchHistory,
      logout,
    } = this.props;
    logout();
    clearBrowsingHistoryIllusts();
    clearBrowsingHistoryNovels();
    clearSearchHistory();
    // clear cookies set from webview for advance account settings
    // CookieManager.clearAll();
  };

  handleOnPressRegisterAccount = () => {
    const {
      navigation: { navigate },
    } = this.props;
    navigate(SCREENS.AccountSettingsModal, {
      hideAdvanceSettings: true,
    });
  };

  handleOnPressAvatar = () => {
    const {
      user,
      navigation: { navigate },
    } = this.props;
    if (user) {
      navigate(SCREENS.UserDetail, {
        userId: user.id,
      });
    }
  };

  handleOnPressChangeTheme = () => {
    const { themeName, setTheme } = this.props;
    if (themeName === THEME_TYPES.DARK) {
      setTheme(THEME_TYPES.LIGHT);
    } else {
      setTheme(THEME_TYPES.DARK);
    }
  };

  renderCover = () => {
    const { user, i18n, themeName } = this.props;
    return (
      <UserCover
        user={user}
        i18n={i18n}
        themeName={themeName}
        onPressAvatar={this.handleOnPressAvatar}
        onPressChangeTheme={this.handleOnPressChangeTheme}
      />
    );
  };

  renderList = (list) => {
    const { user, i18n, theme } = this.props;
    const filteredList =
      !user && list.some((l) => l.id === "logout")
        ? list.filter((l) => l.id !== "logout")
        : list;
    return (
      <View
        style={[
          styles.listContainer,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        {filteredList.map((item, index) => {
          const isDestructive = Boolean(item.destructive);
          const neutralIconBg = theme.colors.surfaceMuted;
          const destructiveIconBg = theme.dark
            ? "rgba(239, 68, 68, 0.16)"
            : "#FEE2E2";
          const iconBg = isDestructive ? destructiveIconBg : neutralIconBg;
          const iconColor = isDestructive ? "#EF4444" : theme.colors.primary;
          return (
            <PXListItem
              key={item.id}
              title={i18n[item.title]}
              titleStyle={[
                styles.menuTitle,
                isDestructive && { color: "#EF4444" },
              ]}
              style={styles.menuItem}
              withDivider={index < filteredList.length - 1}
              left={() => (
                <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
                  <Icon
                    name={item.icon}
                    type={item.type}
                    color={iconColor}
                    size={18}
                  />
                </View>
              )}
              right={() =>
                !isDestructive ? (
                  <Icon
                    name="chevron-right"
                    type="feather"
                    size={18}
                    color={theme.colors.textSecondary}
                    containerStyle={styles.chevron}
                  />
                ) : null
              }
              onPress={() => this.handleOnPressListItem(item)}
            />
          );
        })}
      </View>
    );
  };

  render() {
    const { theme, scrollRef } = this.props;
    return (
      <SafeAreaView
        edges={["top"]}
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <ScrollView
          ref={scrollRef}
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
        >
          {this.renderCover()}
          {this.renderList(menuList)}
          {this.renderList(menuList2)}
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const MyPageWithHOC = withTheme(
  connectLocalization(
    connect(
      (state) => ({
        user: state.auth.user,
        themeName: state.theme.name,
      }),
      {
        ...authActionCreators,
        ...browsingHistoryIllustsActionCreators,
        ...browsingHistoryNovelsActionCreators,
        ...searchHistoryActionCreators,
        ...themeActionCreators,
      }
    )(MyPage)
  )
);

export default function (props) {
  const ref = useRef(null);
  useScrollToTop(ref);
  // eslint-disable-next-line react/jsx-props-no-spreading
  return <MyPageWithHOC {...props} scrollRef={ref} />;
}
