import React, { useState, useRef } from "react";
import { FlatList, StyleSheet, RefreshControl, View, Text } from "react-native";
import { useNavigation, useScrollToTop } from "@react-navigation/native";
import { useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import RankingHorizontalList from "./RankingHorizontalList";
import NovelRankingPreview from "./NovelRankingPreview";
import { useLocalization } from "../../components/Localization";
import { RANKING_TYPES, RANKING_FOR_UI } from "../../common/constants";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 56,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  content: {
    flex: 1,
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 20,
  },
});

const RankingPreview = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const { i18n } = useLocalization();
  const [refreshing, toggleRefreshing] = useState(false);
  const ref = useRef(null);
  useScrollToTop(ref);

  const renderHeader = () => {
    return (
      <>
        <RankingHorizontalList
          rankingMode={RANKING_FOR_UI.DAILY_ILLUST}
          rankingType={RANKING_TYPES.ILLUST}
          navigation={navigation}
          refreshing={refreshing}
          theme={theme}
          onRefreshSuccess={() => toggleRefreshing(false)}
        />
        <RankingHorizontalList
          rankingMode={RANKING_FOR_UI.DAILY_MANGA}
          rankingType={RANKING_TYPES.MANGA}
          navigation={navigation}
          refreshing={refreshing}
          theme={theme}
        />
      </>
    );
  };
  return (
    <SafeAreaView
      edges={["top"]}
      style={[
        styles.container,
        { backgroundColor: theme.colors.headerBackground },
      ]}
    >
      <View
        style={[
          styles.header,
          { backgroundColor: theme.colors.headerBackground },
        ]}
      >
        <Text style={styles.title}>{i18n.ranking}</Text>
      </View>
      <View
        style={[styles.content, { backgroundColor: theme.colors.background }]}
      >
        <FlatList
          ref={ref}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={renderHeader}
          ListFooterComponent={
            <NovelRankingPreview
              rankingMode={RANKING_FOR_UI.DAILY_NOVEL}
              navigation={navigation}
              refreshing={refreshing}
              theme={theme}
            />
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => toggleRefreshing(true)}
            />
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default RankingPreview;
