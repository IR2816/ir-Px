import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "react-native-paper";
import FollowingUserNewWorks from "./FollowingUserNewWorks";
import UserNewWorks from "./UserNewWorks";
import MyPixivNewWorks from "./MyPixivNewWorks";
import PXTabView from "../../components/PXTabView";
import { useLocalization } from "../../components/Localization";
import useIsMounted from "../../common/hooks/useIsMounted";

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
});

const NewWorks = () => {
  const { i18n, lang } = useLocalization();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const [routes, setRoutes] = useState([
    { key: "1", title: i18n.following },
    { key: "2", title: i18n.newest },
    { key: "3", title: i18n.myPixiv },
  ]);
  const navigation = useNavigation();
  const isMounted = useIsMounted();
  useEffect(() => {
    if (isMounted) {
      setRoutes([
        { key: "1", title: i18n.following },
        { key: "2", title: i18n.newest },
        { key: "3", title: i18n.myPixiv },
      ]);
    }
  }, [lang, isMounted, i18n]);

  const renderScene = ({ route }) => {
    switch (route.key) {
      case "1":
        return (
          <FollowingUserNewWorks active={index === 0} navigation={navigation} />
        );
      case "2":
        return <UserNewWorks active={index === 1} navigation={navigation} />;
      case "3":
        return <MyPixivNewWorks active={index === 2} />;
      default:
        return null;
    }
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
        <Text style={styles.title}>{i18n.newest}</Text>
      </View>
      <PXTabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
      />
    </SafeAreaView>
  );
};

export default NewWorks;
