import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { useDispatch } from "react-redux";
import { Searchbar, useTheme } from "react-native-paper";
import { useLocalization } from "./Localization";
import PXHeader from "./PXHeader";
import { addSearchHistory } from "../common/actions/searchHistory";
import { SEARCH_TYPES } from "../common/constants";
import { globalStyles } from "../styles";

const styles = StyleSheet.create({
  searchBar: {
    marginHorizontal: 12,
    borderRadius: 14,
    elevation: 0,
    shadowOpacity: 0,
    height: Platform.OS === "ios" ? 38 : 42,
  },
  searchInput: {
    fontSize: 15,
    paddingLeft: 0,
    minHeight: 0,
  },
});

const PXSearchBar = ({
  searchType = SEARCH_TYPES.ILLUST,
  onFocus,
  onChangeText,
  autoFocus,
  word,
  headerRight,
  showBackButton,
  showMenuButton,
  onPressBackButton,
  onSubmitSearch,
  withShadow,
}) => {
  const dispatch = useDispatch();
  const { i18n } = useLocalization();
  const theme = useTheme();

  const handleOnSubmitSearch = (e) => {
    const searchWord = e.nativeEvent.text.trim();
    if (searchWord) {
      dispatch(addSearchHistory(searchWord));
      if (onSubmitSearch) {
        onSubmitSearch(searchWord);
      }
    }
  };

  const renderSearchBar = () => {
    const inputBg = theme.dark ? "#2A313C" : "#FFFFFF";
    const iconColor = theme.dark ? "#94A3B8" : theme.colors.primary;
    return (
      <View style={globalStyles.container}>
        <Searchbar
          style={[
            styles.searchBar,
            { backgroundColor: inputBg },
            showBackButton && {
              marginLeft: 0,
            },
            headerRight && {
              marginRight: 4,
            },
          ]}
          inputStyle={[styles.searchInput, { color: theme.colors.text }]}
          placeholderTextColor={theme.colors.textSecondary}
          iconColor={iconColor}
          selectionColor="#90CAF9"
          placeholder={
            searchType === SEARCH_TYPES.USER
              ? i18n.searchUserPlaceholder
              : i18n.searchPlaceholder
          }
          autoFocus={autoFocus}
          onFocus={onFocus}
          onChangeText={onChangeText}
          onSubmitEditing={handleOnSubmitSearch}
          value={word}
          autoCorrect={false}
        />
      </View>
    );
  };

  return (
    <PXHeader
      headerTitle={renderSearchBar()}
      headerRight={headerRight}
      word={word}
      showBackButton={showBackButton}
      showMenuButton={showMenuButton}
      onPressBackButton={onPressBackButton}
      withShadow={withShadow}
      darkTheme
    />
  );
};

export default PXSearchBar;
