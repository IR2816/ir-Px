import React, { Component } from "react";
import { View, InteractionManager, StyleSheet } from "react-native";
import { connect } from "react-redux";
import { Text } from "react-native-paper";
import Icon from "react-native-vector-icons/Feather";
import { connectLocalization } from "../../components/Localization";
import NovelList from "../../components/NovelList";
import PXTouchable from "../../components/PXTouchable";
import ViewMoreButton from "../../components/ViewMoreButton";
import * as rankingActionCreators from "../../common/actions/ranking";
import { makeGetNovelRankingItems } from "../../common/selectors";
import { SCREENS, RANKING_TYPES } from "../../common/constants";

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 14,
    borderRadius: 16,
    overflow: "hidden",
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  viewMoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  viewMoreText: {
    fontSize: 13,
    fontWeight: "600",
  },
  chevronIcon: {
    marginLeft: 2,
  },
  bottomViewMoreButtonContainer: {
    marginTop: 12,
    paddingHorizontal: 12,
  },
});

class NovelRankingPreview extends Component {
  componentDidMount() {
    const { rankingMode, options, fetchRanking, clearRanking } = this.props;
    InteractionManager.runAfterInteractions(() => {
      clearRanking(rankingMode);
      fetchRanking(rankingMode, options);
    });
  }

  componentDidUpdate(prevProps) {
    const { refreshing, onRefreshSuccess } = this.props;
    const { refreshing: prevRefreshing } = prevProps;
    if (refreshing && refreshing !== prevRefreshing) {
      this.handleOnRefresh();
      if (onRefreshSuccess) {
        onRefreshSuccess();
      }
    }
  }

  handleOnRefresh = () => {
    const { rankingMode, fetchRanking, clearRanking } = this.props;
    clearRanking(rankingMode);
    fetchRanking(rankingMode, null, null, true);
  };

  handleOnPressViewMore = () => {
    const {
      navigation: { navigate },
    } = this.props;
    navigate(SCREENS.NovelRanking, {
      rankingType: RANKING_TYPES.NOVEL,
    });
  };

  render() {
    const { ranking, items, i18n, theme } = this.props;
    return (
      <View
        style={[styles.container, { backgroundColor: theme.colors.surface }]}
      >
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{i18n.novel}</Text>
          <PXTouchable
            hitSlop={{ top: 16, left: 16, bottom: 16, right: 16 }}
            style={[
              styles.viewMoreContainer,
              { backgroundColor: theme.colors.surfaceMuted },
            ]}
            onPress={this.handleOnPressViewMore}
          >
            <Text
              style={[styles.viewMoreText, { color: theme.colors.primary }]}
            >
              {i18n.viewMore}
            </Text>
            <Icon
              name="chevron-right"
              size={15}
              style={styles.chevronIcon}
              color={theme.colors.primary}
            />
          </PXTouchable>
        </View>
        <NovelList
          data={{ ...ranking, items }}
          onRefresh={this.handleOnRefresh}
          maxItems={10}
        />
        <View style={styles.bottomViewMoreButtonContainer}>
          <ViewMoreButton onPress={this.handleOnPressViewMore} />
        </View>
      </View>
    );
  }
}

export default connectLocalization(
  connect(() => {
    const getRankingItems = makeGetNovelRankingItems();
    return (state, props) => {
      const { ranking } = state;
      return {
        ranking: ranking[props.rankingMode],
        items: getRankingItems(state, props),
      };
    };
  }, rankingActionCreators)(NovelRankingPreview)
);
