import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import { Sora_600SemiBold } from "@expo-google-fonts/sora";
import { useFonts } from "expo-font";

const TabControls = () => {
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold,
  });
  const [tabs, setTabs] = useState([
    { title: "Cappuccino", active: true },
    { title: "Machiato", active: false },
    { title: "Latte", active: false },
    {
      title: "Espresso",
      active: false,
    },
    { title: "Americano", active: false },
  ]);

  const toggleCheck = (index) => {
    setTabs((prev) =>
      prev.map((t, idx) => ({ ...t, active: idx === index ? true : false }))
    );
  };

  return (
    <ScrollView horizontal >
      <View style={styles.tabs}>
        {tabs.map((tab, idx) => (
          <Pressable key={tab.title} onPress={() => toggleCheck(idx)}>
            <View style={[styles.tabWrapper, tab.active && styles.activeTab]}>
              <Text style={[styles.tab, tab.active && { color: "#fff" }]}>
                {tab.title}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    gap: 5,
  },
  tabWrapper: {
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#F3F3F3",
  },
  activeTab: {
    backgroundColor: "#C67C4E",
  },
  tab: {
    fontSize: 20,
    fontFamily: "Sora_600SemiBold",
  },
});
export default TabControls;
