import React, { Component } from "react";
import { View, StyleSheet, Image, Linking } from "react-native";
import DeviceInfo from "react-native-device-info";
import { withTheme, Text } from "react-native-paper";
import { Icon } from "react-native-elements";
import { connectLocalization } from "../../components/Localization";
import PXListItem from "../../components/PXListItem";
import { globalStyles } from "../../styles";

const projectSourceUrl = "https://github.com/IR2816/ir-Px";
const originalSourceUrl = "https://github.com/alphasp/pxview";

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 28,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 22,
    marginBottom: 12,
  },
  attribution: {
    fontSize: 12.5,
    marginTop: 6,
    textAlign: "center",
    lineHeight: 18,
  },
  nameContainer: {
    flexDirection: "row",
    marginBottom: 4,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
  },
  listContainer: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
  },
  listItem: {
    minHeight: 58,
    paddingHorizontal: 12,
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

const list = [
  {
    id: "projectSourceCode",
    title: "ir Px Source Code",
    subtitle: projectSourceUrl,
    url: projectSourceUrl,
    icon: "github",
    type: "feather",
  },
  {
    id: "originalSourceCode",
    title: "Original Source Code (PxView R)",
    subtitle: originalSourceUrl,
    url: originalSourceUrl,
    icon: "code",
    type: "feather",
  },
];

class About extends Component {
  handleOnPressListItem = (item) => {
    if (item.url) {
      this.openUrl(item.url);
    }
  };

  openUrl = (url) => {
    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          return null;
        }
        return Linking.openURL(url);
      })
      .catch((err) => err);
  };

  render() {
    const { i18n, theme } = this.props;
    return (
      <View
        style={[
          globalStyles.container,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <View style={styles.logoContainer}>
          <Image
            source={require("../../images/logo.png")} // eslint-disable-line global-require
            style={styles.logo}
          />
          <View style={styles.nameContainer}>
            <Text style={styles.name}>ir Px v{DeviceInfo.getVersion()}</Text>
          </View>
          <Text
            style={[styles.attribution, { color: theme.colors.textSecondary }]}
          >
            {i18n.originalProjectCredit}
          </Text>
          <Text
            style={[styles.attribution, { color: theme.colors.textSecondary }]}
          >
            {i18n.pixivDisclaimer}
          </Text>
        </View>
        <View
          style={[
            styles.listContainer,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          {list.map((item, index) => (
            <PXListItem
              key={item.id}
              title={item.title}
              description={item.subtitle}
              descriptionStyle={{
                color: theme.colors.textSecondary,
                fontSize: 12.5,
              }}
              style={styles.listItem}
              withDivider={index < list.length - 1}
              left={() => (
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: theme.colors.surfaceMuted },
                  ]}
                >
                  <Icon
                    name={item.icon}
                    type={item.type}
                    color={theme.colors.primary}
                    size={18}
                  />
                </View>
              )}
              right={() => (
                <Icon
                  name="chevron-right"
                  type="feather"
                  size={18}
                  color={theme.colors.textSecondary}
                  containerStyle={styles.chevron}
                />
              )}
              onPress={() => this.handleOnPressListItem(item)}
            />
          ))}
        </View>
      </View>
    );
  }
}

export default withTheme(connectLocalization(About));
