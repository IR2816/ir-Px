import React from "react";
import { StyleSheet, Text } from "react-native";
import { connectLocalization } from "./Localization";
import PXTouchable from "./PXTouchable";
import { globalStyleVariables } from "../styles";

const styles = StyleSheet.create({
  button: {
    backgroundColor: "transparent",
    borderColor: globalStyleVariables.PRIMARY_COLOR,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 84,
  },
  buttonFollowing: {
    backgroundColor: globalStyleVariables.PRIMARY_COLOR,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: "600",
    color: globalStyleVariables.PRIMARY_COLOR,
  },
  buttonTextFollowing: {
    color: "#FFFFFF",
  },
});

const FollowButton = (props) => {
  const {
    isFollow,
    onPress,
    onLongPress,
    i18n,
    buttonStyle,
    textStyle,
    ...restProps
  } = props;
  return (
    <PXTouchable
      style={[styles.button, isFollow && styles.buttonFollowing, buttonStyle]}
      onPress={onPress}
      onLongPress={onLongPress}
      {...restProps}
    >
      <Text
        style={[
          styles.buttonText,
          isFollow && styles.buttonTextFollowing,
          textStyle,
        ]}
      >
        {isFollow ? i18n.following : i18n.follow}
      </Text>
    </PXTouchable>
  );
};

export default connectLocalization(FollowButton);
