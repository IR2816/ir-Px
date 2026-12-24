import React, { useCallback } from "react";
import { View, StyleSheet, FlatList, Keyboard, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Icon } from "react-native-elements";
import { useTheme, Text } from "react-native-paper";
import { useLocalization } from "./Localization";
import PXTouchable from "./PXTouchable";
import Separator from "./Separator";
import {
  removeSearchHistory,
  clearSearchHistory,
} from "../common/actions/searchHistory";
import { globalStyles } from "../styles";

const styles = StyleSheet.create({
  listItemContainer: {
    paddingHorizontal: 16,
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchHistoryContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchHistoryTitle: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  itemTouchable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingRight: 12,
  },
  itemIcon: {
    marginRight: 12,
  },
  searchHistoryText: {
    flex: 1,
    fontSize: 15,
  },
  removeButton: {
    padding: 8,
  },
});

const SearchHistory = ({ onPressItem }) => {
  const theme = useTheme();
  const { i18n } = useLocalization();
  const dispatch = useDispatch();
  const searchHistory = useSelector((state) => state.searchHistory);

  const handleOnPressClearSearchHistory = useCallback(() => {
    Alert.alert(
      i18n.searchHistoryClearConfirmation,
      null,
      [
        { text: i18n.cancel, style: "cancel" },
        {
          text: i18n.ok,
          onPress: () => dispatch(clearSearchHistory()),
        },
      ],
      { cancelable: false }
    );
  }, [dispatch, i18n.searchHistoryClearConfirmation, i18n.cancel, i18n.ok]);

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          styles.listItemContainer,
          { backgroundColor: theme.colors.surface },
        ]}
        key={item}
      >
        <PXTouchable
          onPress={() => onPressItem(item)}
          style={styles.itemTouchable}
        >
          <Icon
            name="clock"
            type="feather"
            size={16}
            color={theme.colors.textSecondary}
            containerStyle={styles.itemIcon}
          />
          <Text numberOfLines={1} style={styles.searchHistoryText}>
            {item}
          </Text>
        </PXTouchable>
        <PXTouchable
          hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
          style={styles.removeButton}
          onPress={() => dispatch(removeSearchHistory(item))}
        >
          <Icon
            name="x"
            type="feather"
            size={18}
            color={theme.colors.textSecondary}
          />
        </PXTouchable>
      </View>
    );
  };

  return (
    <View
      style={[
        globalStyles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <View style={styles.searchHistoryContainer}>
        <Text
          style={[
            styles.searchHistoryTitle,
            { color: theme.colors.textSecondary },
          ]}
        >
          {i18n.searchHistory}
        </Text>
        <PXTouchable
          hitSlop={{ top: 12, left: 12, bottom: 12, right: 12 }}
          onPress={handleOnPressClearSearchHistory}
        >
          <Text
            style={[styles.clearButtonText, { color: theme.colors.primary }]}
          >
            {i18n.searchHistoryClear}
          </Text>
        </PXTouchable>
      </View>
      <FlatList
        data={searchHistory.items}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        keyboardShouldPersistTaps="always"
        removeClippedSubviews={false} // to prevent flatlist hidden after switch language
        onScroll={Keyboard.dismiss}
      />
    </View>
  );
};

export default SearchHistory;
