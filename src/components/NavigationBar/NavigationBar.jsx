import React from "react";
import { View, TouchableOpacity, StyleSheet, Image } from "react-native";

const home = require("../../../assets/icons/icon-house.png");
const homeActive = require("../../../assets/icons/icon-house-active.png");
const heart = require("../../../assets/icons/icon-heart.png");
const heartActive = require("../../../assets/icons/icon-heart-active.png");
const cart = require("../../../assets/icons/icon-bag.png");
const cartActive = require("../../../assets/icons/icon-bag-active.png");
const bell = require("../../../assets/icons/icon-bell.png");
const bellActive = require("../../../assets/icons/icon-bell-active.png");


const NavigationBar = ({ activeTab, onTabPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.tab, activeTab === "Home" && styles.activeTab]}
        onPress={() => onTabPress("Home")}
      >
        <Image
          source={activeTab === "Home" ? homeActive : home}
          style={{ width: 24, height: 24 }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === "Wishlist" && styles.activeTab]}
        onPress={() => onTabPress("Profile")}
      >
        <Image
          source={activeTab === "Wishlist" ? heartActive : heart}
          style={{ width: 24, height: 24 }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === "Cart" && styles.activeTab]}
        onPress={() => onTabPress("Home")}
      >
        <Image
          source={activeTab === "Cart" ? cartActive : cart}
          style={{ width: 24, height: 24 }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === "Notification" && styles.activeTab]}
        onPress={() => onTabPress("Profile")}
      >
        <Image
          source={activeTab === "Notification" ? bellActive : bell}
          style={{ width: 24, height: 24 }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderTopWidth: 1,
    borderTopColor: "#F1F1F1",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#C67C4E", // Customize the active tab indicator color
  },
  tabText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default NavigationBar;
