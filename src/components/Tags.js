import React from "react";
import { View, StyleSheet, Text } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useTheme } from "react-native-paper";
import PXTouchable from "./PXTouchable";
import { globalStyleVariables } from "../styles";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginTop: 8,
  },
  tagContainer: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  highlightTag: {
    backgroundColor: globalStyleVariables.HIGHLIGHT_COLOR,
  },
  muteTag: {
    backgroundColor: globalStyleVariables.MUTE_COLOR,
  },
  tagLabel: {
    fontSize: 13,
    fontWeight: "600",
    backgroundColor: "transparent",
  },
  tagLabelActive: {
    color: "#FFFFFF",
  },
  translatedTagLabel: {
    fontSize: 12,
    backgroundColor: "transparent",
    fontWeight: "400",
  },
});

const Tags = ({ tags, onPressTag, onLongPressTag }) => {
  const theme = useTheme();
  const defaultBg = theme.dark ? "#1F3A52" : "#E8F4FE";
  const defaultText = theme.dark ? "#7DD3FC" : "#0284C7";
  const defaultTranslated = theme.dark ? "#93C5FD" : "#38BDF8";
  return (
    <View style={styles.container}>
      {tags.map((tag) => {
        const isSpecial = tag.isHighlight || tag.isMute;
        return (
          <PXTouchable
            key={tag.name}
            style={
              !(tag.isHighlight && tag.isMute) && [
                styles.tagContainer,
                { backgroundColor: defaultBg },
                tag.isHighlight && styles.highlightTag,
                tag.isMute && styles.muteTag,
              ]
            }
            onPress={() => onPressTag(tag.name)}
            onLongPress={() => onLongPressTag(tag.name)}
          >
            {tag.isHighlight && tag.isMute ? (
              <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 1 }}
                colors={[
                  globalStyleVariables.HIGHLIGHT_COLOR,
                  globalStyleVariables.MUTE_COLOR,
                ]}
                style={styles.tagContainer}
              >
                <Text style={[styles.tagLabel, styles.tagLabelActive]}>
                  #{tag.name}
                  {tag.translated_name ? (
                    <Text
                      style={[styles.translatedTagLabel, { color: "#F1F5F9" }]}
                    >
                      {` ${tag.translated_name}`}
                    </Text>
                  ) : null}
                </Text>
              </LinearGradient>
            ) : (
              <Text
                style={[
                  styles.tagLabel,
                  { color: isSpecial ? "#FFFFFF" : defaultText },
                ]}
              >
                #{tag.name}
                {tag.translated_name ? (
                  <Text
                    style={[
                      styles.translatedTagLabel,
                      {
                        color: isSpecial ? "#F1F5F9" : defaultTranslated,
                      },
                    ]}
                  >
                    {` ${tag.translated_name}`}
                  </Text>
                ) : null}
              </Text>
            )}
          </PXTouchable>
        );
      })}
    </View>
  );
};

export default Tags;
