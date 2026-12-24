import React from "react";
import { View, StyleSheet, Text } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(15, 23, 42, 0.65)",
    top: 6,
    right: 6,
    position: "absolute",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
  },
  text: {
    marginLeft: 4,
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
    backgroundColor: "transparent",
  },
});

const OverlayImagePages = (props) => (
  <View style={styles.container}>
    <Icon name="picture-o" size={10} color="#FFFFFF" />
    <Text style={styles.text}>{props.total}</Text>
  </View>
);

export default OverlayImagePages;
