import React from "react";
import { View, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(15, 23, 42, 0.65)",
    top: 6,
    right: 6,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    width: 24,
    height: 24,
    borderRadius: 12,
    paddingLeft: 2,
  },
});

const OverlayUgoiraIndicator = () => (
  <View style={styles.container}>
    <Icon name="play" size={11} color="#FFFFFF" />
  </View>
);

export default OverlayUgoiraIndicator;
