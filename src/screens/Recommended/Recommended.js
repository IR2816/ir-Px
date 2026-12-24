import React, { useState, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { TabBar } from "react-native-tab-view";
import { Icon } from "react-native-elements";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "react-native-paper";
import PXTabView from "../../components/PXTabView";
import RecommendedIllusts from "./RecommendedIllusts";
import RecommendedMangas from "./RecommendedMangas";
import RecommendedNovels from "./RecommendedNovels";
import { useLocalization } from "../../components/Localization";
import useIsMounted from "../../common/hooks/useIsMounted";
import { SCREENS } from "../../common/constants";

const ACCENT_COLOR = "#0096FA";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  brandRow: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandLockup: {
    flexDirection: "row",
    alignItems: "center",
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  brandMarkText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  brand: {
    marginLeft: 8,
    fontSize: 25,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  searchButton: {
    height: 48,
    marginTop: 14,
    paddingHorizontal: 9,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  searchIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontWeight: "500",
  },
  tabBar: {
    elevation: 0,
    shadowOpacity: 0,
  },
  tab: {
    width: "auto",
    paddingHorizontal: 18,
  },
  tabLabel: {
    margin: 0,
    fontSize: 14,
    fontWeight: "600",
    textTransform: "none",
  },
  tabIndicator: {
    height: 3,
    borderRadius: 2,
    backgroundColor: ACCENT_COLOR,
  },
});

const Recommended = () => {
  const { i18n, lang } = useLocalization();
  const navigation = useNavigation();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const [routes, setRoutes] = useState([
    { key: "1", title: i18n.illust },
    { key: "2", title: i18n.manga },
    { key: "3", title: i18n.novel },
  ]);
  const isMounted = useIsMounted();
  useEffect(() => {
    if (isMounted) {
      setRoutes([
        { key: "1", title: i18n.illust },
        { key: "2", title: i18n.manga },
        { key: "3", title: i18n.novel },
      ]);
    }
  }, [lang, isMounted, i18n]);

  const renderScene = ({ route }) => {
    switch (route.key) {
      case "1":
        return <RecommendedIllusts active={index === 0} modernCards />;
      case "2":
        return <RecommendedMangas active={index === 1} modernCards />;
      case "3":
        return <RecommendedNovels active={index === 2} />;
      default:
        return null;
    }
  };

  const renderTabBar = (props) => (
    <TabBar
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...props}
      style={[
        styles.tabBar,
        {
          backgroundColor: theme.colors.surface,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.colors.border,
        },
      ]}
      tabStyle={styles.tab}
      labelStyle={styles.tabLabel}
      activeColor={theme.colors.primary}
      inactiveColor={theme.colors.textSecondary}
      renderLabel={({ route, focused }) => (
        <Text
          style={[
            styles.tabLabel,
            {
              color: focused
                ? theme.colors.primary
                : theme.colors.textSecondary,
            },
          ]}
        >
          {route.title}
        </Text>
      )}
      indicatorStyle={[
        styles.tabIndicator,
        { backgroundColor: theme.colors.primary },
      ]}
    />
  );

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
        <View style={styles.brandRow}>
          <View style={styles.brandLockup}>
            <View
              style={[
                styles.brandMark,
                {
                  backgroundColor: theme.dark
                    ? theme.colors.primary
                    : "#FFFFFF",
                },
              ]}
            >
              <Text
                style={[
                  styles.brandMarkText,
                  { color: theme.dark ? "#FFFFFF" : theme.colors.primary },
                ]}
              >
                ir
              </Text>
            </View>
            <Text style={[styles.brand, { color: "#FFFFFF" }]}>Px</Text>
          </View>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={i18n.myPage}
            activeOpacity={0.7}
            onPress={() => navigation.navigate(SCREENS.MyPageTab)}
            style={[
              styles.profileButton,
              {
                backgroundColor: theme.dark
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(255,255,255,0.18)",
              },
            ]}
          >
            <Icon name="user" type="feather" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={i18n.searchPlaceholder}
          activeOpacity={0.75}
          onPress={() => navigation.navigate(SCREENS.Trending)}
          style={[
            styles.searchButton,
            {
              backgroundColor: theme.dark ? "#252B35" : "#FFFFFF",
              borderColor: theme.dark ? theme.colors.border : "#FFFFFF",
            },
          ]}
        >
          <View
            style={[
              styles.searchIconContainer,
              {
                backgroundColor: theme.dark ? "#1F3A52" : "#EAF7FF",
              },
            ]}
          >
            <Icon
              name="search"
              type="feather"
              size={17}
              color={theme.colors.primary}
            />
          </View>
          <Text
            numberOfLines={1}
            style={[
              styles.searchPlaceholder,
              { color: theme.colors.textSecondary },
            ]}
          >
            {i18n.searchPlaceholder}
          </Text>
        </TouchableOpacity>
      </View>
      <PXTabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        renderTabBar={renderTabBar}
      />
    </SafeAreaView>
  );
};

export default Recommended;
