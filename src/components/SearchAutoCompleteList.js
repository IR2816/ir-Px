import React, { PureComponent } from "react";
import { View, StyleSheet, FlatList, Keyboard } from "react-native";
import { Text, Caption, withTheme } from "react-native-paper";
import { Icon } from "react-native-elements";
import { connectLocalization } from "./Localization";
import PXTouchable from "./PXTouchable";
import Loader from "./Loader";
import Separator from "./Separator";
import { globalStyles } from "../styles";

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  rowIcon: {
    marginRight: 12,
  },
  rowTextContainer: {
    flex: 1,
    flexDirection: "column",
  },
  rowTitle: {
    fontSize: 15,
  },
  searchAutoCompleteHeaderContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  searchAutoCompleteTitle: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});

class SearchAutoCompleteList extends PureComponent {
  renderItem = ({ item }) => {
    const { onPressItem, theme } = this.props;
    // TODO - to fix on scroll trigger onPress event
    return (
      <PXTouchable onPress={() => onPressItem(item.name)}>
        <View style={[styles.row, { backgroundColor: theme.colors.surface }]}>
          <Icon
            name="search"
            type="feather"
            size={16}
            color={theme.colors.textSecondary}
            containerStyle={styles.rowIcon}
          />
          <View style={styles.rowTextContainer}>
            <Text style={styles.rowTitle}>{item.name}</Text>
            {item.translated_name && <Caption>{item.translated_name}</Caption>}
          </View>
        </View>
      </PXTouchable>
    );
  };

  render() {
    const {
      data: { items, loading, loaded },
      i18n,
      theme,
    } = this.props;
    return (
      <View
        style={[
          globalStyles.container,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <View style={styles.searchAutoCompleteHeaderContainer}>
          <Text
            style={[
              styles.searchAutoCompleteTitle,
              { color: theme.colors.textSecondary },
            ]}
          >
            {i18n.searchSuggest}
          </Text>
        </View>
        {!loaded && loading && <Loader />}
        {items && items.length ? (
          <FlatList
            data={items}
            keyExtractor={(item) => item.name}
            renderItem={this.renderItem}
            ItemSeparatorComponent={Separator}
            keyboardShouldPersistTaps="always"
            removeClippedSubviews={false} // to prevent flatlist hidden after switch language
            onScroll={Keyboard.dismiss}
          />
        ) : null}
      </View>
    );
  }
}

export default withTheme(connectLocalization(SearchAutoCompleteList));
