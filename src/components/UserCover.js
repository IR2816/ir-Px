import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Icon } from "react-native-elements";
import { useTheme } from "react-native-paper";
import PXThumbnailTouchable from "./PXThumbnailTouchable";
import PXTouchable from "./PXTouchable";
import PremiumBadge from "./PremiumBadge";
import { THEME_TYPES } from "../common/constants";

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 20,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  profileSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
  },
  usernameContainer: {
    flex: 1,
    marginLeft: 14,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  username: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
    flexShrink: 1,
  },
  account: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 13,
    marginTop: 3,
  },
  avatar: {
    borderWidth: 2.5,
    borderColor: "rgba(255,255,255,0.9)",
  },
  premiumBadge: {
    marginLeft: 6,
  },
  themeButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
});

const UserCover = ({
  user,
  avatarSize,
  onPressAvatar,
  onPressChangeTheme,
  themeName,
}) => {
  const theme = useTheme();
  const isDark = themeName === THEME_TYPES.DARK;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? "#1E293B" : theme.colors.primary,
          borderWidth: isDark ? 1 : 0,
          borderColor: isDark ? theme.colors.border : "transparent",
        },
      ]}
    >
      <View style={styles.profileSection}>
        <PXThumbnailTouchable
          key={user.profile_image_urls.px_170x170}
          uri={user.profile_image_urls.px_170x170}
          size={avatarSize || 64}
          style={styles.avatar}
          onPress={onPressAvatar}
        />
        <View style={styles.usernameContainer}>
          <PXTouchable
            onPress={onPressAvatar}
            hitSlop={{ top: 12, left: 8, bottom: 12, right: 12 }}
          >
            <View style={styles.nameRow}>
              <Text numberOfLines={1} style={styles.username}>
                {user.name}
              </Text>
              {user.is_premium && (
                <PremiumBadge containerStyle={styles.premiumBadge} />
              )}
            </View>
            {user.account ? (
              <Text numberOfLines={1} style={styles.account}>
                @{user.account}
              </Text>
            ) : null}
          </PXTouchable>
        </View>
      </View>
      <PXTouchable
        accessibilityRole="button"
        onPress={onPressChangeTheme}
        hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
        style={styles.themeButton}
      >
        <Icon
          name={isDark ? "sun" : "moon"}
          type="feather"
          size={20}
          color="#FFFFFF"
        />
      </PXTouchable>
    </View>
  );
};

export default UserCover;
