import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Sora_600SemiBold } from "@expo-google-fonts/sora";
import { useFonts } from "expo-font";

const SoraText = ({style, Children}) => {
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold,
  });
  const styles = StyleSheet.create({
    text: {
      fontFamily: "Sora_600SemiBold",
    },
  });
  return <Text style={[styles.text, style]}>{Children}</Text>;
};

export default SoraText;
