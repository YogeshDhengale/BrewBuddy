import React from "react";
import { View, StyleSheet, Pressable, Image, Text } from "react-native";
import { useFonts } from "expo-font";
import { Sora_600SemiBold } from "@expo-google-fonts/sora";
import { LinearGradient } from "expo-linear-gradient";

const HomeScreen = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold,
  });

  if (!fontsLoaded) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/backgrounds/background-landing.png")}
        style={{ width: "100%", height: "100%", resizeMode: "contain" }}
      />
      <View style={styles.introContent}>
        <LinearGradient
          colors={["rgba(0, 0, 0, 0.00)", "#000"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{width: "100%"}}
        >
          <Text style={styles.landingHeading}>
            Coffee so good, your taste buds will love it.
          </Text>
          <Text style={styles.landingDescription}>
            The best grain, the finest roast, the powerful flavor.
          </Text>
          <Pressable onPress={() => navigation.navigate("Store")}>
            <View style={styles.continueBtn}>
              <Image
                source={require("../../../assets/icons/icon-google.png")}
                style={{ width: 24, height: 24 }}
              />
              <Text style={styles.continueBtnText}>Continue with Google</Text>
            </View>
          </Pressable>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingBottom: 30,
    position: "relative",
  },
  body: {
    flex: 1,
    padding: 5,
    paddingTop: 15,
  },
  introContent: {
    flex: 1,
    flexBasis: 100,
    paddingTop: 10,
    paddingBottom: 15,
    // backgroundColor: "#000",
    gap: 15,
    position: "absolute",
    bottom: 0,
    paddingBottom: 15,
    width: "100%"
  },
  landingHeading: {
    color: "white",
    fontSize: 45,
    textAlign: "center",
    paddingLeft: 26,
    paddingRight: 26,
    fontWeight: "600",
    lineHeight: 55,
    fontFamily: "Sora_600SemiBold",
    marginBottom: 10,
  },
  landingDescription: {
    color: "#A9A9A9",
    textAlign: "center",
    fontSize: 16,
    paddingLeft: 35,
    paddingRight: 35,
    letterSpacing: 1.75,
    marginBottom: 10,
  },
  continueBtn: {
    paddingLeft: 22,
    paddingRight: 22,
    marginBottom: 5,
    height: 54,
    backgroundColor: "white",
    marginLeft: 22,
    marginRight: 22,
    borderRadius: 10,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.17,
    shadowRadius: 2.54,
    elevation: 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },
  continueBtnText: {
    fontSize: 20,
    color: "rgba(0, 0, 0, 0.54)",
    fontWeight: "500",
    fontFamily: "Roboto",
  },
});

export default HomeScreen;
