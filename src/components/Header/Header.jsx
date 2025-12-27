import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import SoraText from "../Texts/SoraText";

const like = require("../../../assets/icons/icon-like.png");
const likeActive = require("../../../assets/icons/icon-active-like.png");
const back = require("../../../assets/icons/icon-back.png");

const Header = ({ title, isLike }) => {
  const [liked, setLiked] = useState(false);
  return (
    <View style={styles.header}>
      <Pressable>
        <Image source={back} style={[styles.icon, { height: 30 }]} />
      </Pressable>
      <SoraText Children={title} style={styles.heading} />
      <TouchableOpacity
        onPress={() => {
          if (isLike) setLiked(!liked);
        }}
        style={{ opacity: isLike ? 1 : 0 }}
      >
        {/* {isLike && ( */}
        <Image
          source={liked ? likeActive : like}
          style={[styles.icon, { opacity: isLike ? 1 : 0 }]}
        />
        {/* )} */}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 80,
    paddingTop: 30,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    flexDirection: "row",
    paddingHorizontal: 20,
  },
  icon: {
    height: 25,
    width: 25,
    resizeMode: "cover",
  },
  heading: {
    flex: 1,
    width: "auto",
    fontSize: 18,
    textAlign: "center",
  },
});

export default Header;
