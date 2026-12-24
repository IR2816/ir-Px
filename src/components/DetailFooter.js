import React, { PureComponent } from "react";
import { View, StyleSheet, Linking, SafeAreaView } from "react-native";
import { withTheme, Text } from "react-native-paper";
import moment from "moment";
import HtmlView from "react-native-htmlview";
import Icon from "react-native-vector-icons/FontAwesome";
import RelatedIllusts from "../screens/Shared/RelatedIllusts";
import IllustComments from "../screens/Shared/IllustComments";
import NovelComments from "../screens/Shared/NovelComments";
import NovelSeries from "../screens/Shared/NovelSeries";
import FollowButtonContainer from "../containers/FollowButtonContainer";
import { connectLocalization } from "./Localization";
import Tags from "./Tags";
import PXTouchable from "./PXTouchable";
import PXThumbnail from "./PXThumbnail";
import { SCREENS } from "../common/constants";
import { globalStyleVariables } from "../styles";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: globalStyleVariables.WINDOW_WIDTH,
    paddingTop: 12,
    paddingBottom: 24,
  },
  infoContainer: {
    marginHorizontal: 12,
    marginBottom: 14,
    padding: 16,
    borderRadius: 16,
  },
  sectionContainer: {
    marginHorizontal: 12,
    marginBottom: 14,
    paddingVertical: 14,
    borderRadius: 16,
    overflow: "hidden",
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  sectionSeriesTitle: {
    color: globalStyleVariables.PRIMARY_COLOR,
  },
  thumnailNameContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  profileContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nameContainer: {
    flex: 1,
    flexDirection: "column",
    marginLeft: 12,
  },
  userName: {
    fontSize: 15,
    fontWeight: "700",
  },
  userAccount: {
    fontSize: 12.5,
    marginTop: 2,
  },
  captionContainer: {
    marginTop: 14,
    marginBottom: 12,
  },
  statContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 4,
  },
  statPill: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 4,
  },
  statText: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  dateText: {
    fontSize: 12,
    fontWeight: "500",
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    lineHeight: 26,
    marginBottom: 6,
  },
  seriesTitle: {
    color: globalStyleVariables.PRIMARY_COLOR,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 4,
  },
});

class DetailFooter extends PureComponent {
  handleOnPressAvatar = () => {
    const { onPressAvatar, item } = this.props;
    onPressAvatar(item.user.id);
  };

  handleOnPressLink = (url) => {
    const {
      navigation: { push },
    } = this.props;
    if (url.indexOf("pixiv://illusts/") !== -1) {
      const illustId = url.split("/").pop();
      if (parseInt(illustId, 10)) {
        push(SCREENS.Detail, { items: [], illustId, index: 0 });
      }
    } else if (url.indexOf("pixiv://novels/") !== -1) {
      const novelId = url.split("/").pop();
      if (parseInt(novelId, 10)) {
        push(SCREENS.NovelDetail, { items: [], novelId, index: 0 });
      }
    } else if (url.indexOf("pixiv://users/") !== -1) {
      const uid = url.split("/").pop();
      if (parseInt(uid, 10)) {
        push(SCREENS.UserDetail, { uid });
      }
    } else {
      Linking.canOpenURL(url)
        .then((supported) => {
          if (!supported) {
            return null;
          }
          return Linking.openURL(url);
        })
        .catch((err) => err);
    }
  };

  renderHtmlViewTextComponent = (props) => {
    // eslint-disable-next-line react/jsx-props-no-spreading
    return <Text {...props} />;
  };

  render() {
    const {
      item,
      authUser,
      navigation,
      route,
      i18n,
      onLayoutView,
      onPressTag,
      onLongPressTag,
      tags,
      theme,
      isDetailPageReady,
    } = this.props;
    return (
      <SafeAreaView>
        <View
          style={[
            styles.container,
            { backgroundColor: theme.colors.background },
          ]}
          onLayout={onLayoutView}
        >
          <View
            style={[
              styles.infoContainer,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <View style={styles.profileContainer}>
              <PXTouchable
                style={styles.thumnailNameContainer}
                onPress={this.handleOnPressAvatar}
              >
                <PXThumbnail
                  uri={item.user.profile_image_urls.medium}
                  size={42}
                />
                <View style={styles.nameContainer}>
                  <Text numberOfLines={1} style={styles.userName}>
                    {item.user.name}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.userAccount,
                      { color: theme.colors.textSecondary },
                    ]}
                  >
                    @{item.user.account}
                  </Text>
                </View>
              </PXTouchable>
              {((authUser && authUser.id !== item.user.id) || !authUser) && (
                <FollowButtonContainer userId={item.user.id} />
              )}
            </View>
            <View style={styles.captionContainer}>
              {item.series && item.series.id && (
                <Text style={styles.seriesTitle} selectable>
                  {item.series.title}
                </Text>
              )}
              <Text style={styles.title} selectable>
                {item.title}
              </Text>
              {item.caption ? (
                <HtmlView
                  value={item.caption}
                  onLinkPress={this.handleOnPressLink}
                  textComponentProps={{ selectable: true }}
                  TextComponent={this.renderHtmlViewTextComponent}
                />
              ) : null}
            </View>
            <View style={styles.statContainer}>
              <View
                style={[
                  styles.statPill,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <Text
                  style={[
                    styles.dateText,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {moment(item.create_date).format("YYYY-MM-DD")}
                </Text>
              </View>
              <View
                style={[
                  styles.statPill,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <Icon name="eye" size={12} color={theme.colors.textSecondary} />
                <Text
                  style={[
                    styles.statText,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {item.total_view}
                </Text>
              </View>
              <View
                style={[
                  styles.statPill,
                  { backgroundColor: theme.colors.surfaceMuted },
                ]}
              >
                <Icon name="heart" size={11} color="#EF4444" />
                <Text
                  style={[
                    styles.statText,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {item.total_bookmarks}
                </Text>
              </View>
            </View>
            <Tags
              tags={tags}
              onPressTag={onPressTag}
              onLongPressTag={onLongPressTag}
            />
          </View>
          <View
            style={[
              styles.sectionContainer,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{i18n.comments}</Text>
            </View>
            {item.text_length ? (
              <NovelComments
                novelId={item.id}
                authorId={item.user.id}
                isFeatureInDetailPage
                isDetailPageReady={isDetailPageReady}
                maxItems={6}
                navigation={navigation}
                route={route}
              />
            ) : (
              <IllustComments
                illustId={item.id}
                authorId={item.user.id}
                isFeatureInDetailPage
                isDetailPageReady={isDetailPageReady}
                maxItems={6}
                navigation={navigation}
                route={route}
              />
            )}
          </View>
          {!item.text_length && (
            <View
              style={[
                styles.sectionContainer,
                { backgroundColor: theme.colors.surface },
              ]}
            >
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{i18n.relatedWorks}</Text>
              </View>
              <RelatedIllusts
                illustId={item.id}
                listKey={`relatedIllusts-${route.key}-${item.id}`}
                isFeatureInDetailPage
                isDetailPageReady={isDetailPageReady}
                maxItems={6}
                parentContainerMargin={12}
                navigation={navigation}
                route={route}
              />
            </View>
          )}
          {item.series && item.series.id && item.text_length > 0 && (
            <View
              style={[
                styles.sectionContainer,
                { backgroundColor: theme.colors.surface },
              ]}
            >
              <View style={styles.sectionHeader}>
                <Text
                  style={[styles.sectionTitle, styles.sectionSeriesTitle]}
                  selectable
                >
                  {item.series.title}
                </Text>
              </View>
              <NovelSeries
                seriesId={item.series.id}
                seriesTitle={item.series.title}
                isFeatureInDetailPage
                isDetailPageReady={isDetailPageReady}
                maxItems={6}
                navigation={navigation}
                route={route}
              />
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}

export default withTheme(connectLocalization(DetailFooter));
