import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  Pressable,
  ImageBackground,
} from "react-native";
import { Entypo } from "@expo/vector-icons";
import { loadAsync, useFonts } from "expo-font";
import { Sora_600SemiBold } from "@expo-google-fonts/sora";
import NavigationBar from "../../components/NavigationBar/NavigationBar";
import TabControls from "./TabControls/TabControls";
import ProductCard from "./ProductCard/ProductCard";
import { LinearGradient } from "expo-linear-gradient";

const Store = ({ navigation }) => {
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold,
  });

  useEffect(() => {
    const loadFonts = async () => {
      await loadAsync({
        entypo: require("@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Entypo.ttf"),
      });
    };
    loadFonts();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.banner}>
          <View style={styles.profileHeader}>
            <View style={styles.location}>
              <Text style={styles.locationLabel}>Location</Text>
              <View style={styles.userLocationWrapper}>
                <Text style={styles.userLocationText}>Bilzen,Tanjungbalai</Text>
                <Entypo name="chevron-thin-down" size={20} color="white" />
              </View>
            </View>
            <Image
              source={require("../../../assets/icons/icon-profile.png")}
              style={{ width: 44, height: 44 }}
            />
          </View>
          <View style={styles.searchBox}>
            <Image
              source={require("../../../assets/icons/icon-search.png")}
              style={{ marginLeft: 10 }}
            />
            <TextInput
              style={styles.input}
              placeholder="Search coffee"
              autoFocus={false}
            />
            <Pressable style={styles.settingBtn}>
              <Image
                source={require("../../../assets/icons/icon-search-setting.png")}
              />
            </Pressable>
          </View>
        </View>
        <View style={styles.container}>
          <ImageBackground
            source={require("../../../assets/backgrounds/background-offer.png")}
            style={styles.offerBanner}
          >
            <View style={styles.offerCard}>
              <View style={styles.promo}>
                <Text
                  style={{
                    fontSize: 16,
                    color: "white",
                    textAlign: "center",
                    fontWeight: "600",
                    fontFamily: "Sora_600SemiBold",
                  }}
                >
                  Promo
                </Text>
              </View>
              <View style={{ flexDirection: "column", gap: -10 }}>
                <LinearGradient
                  colors={[
                    "rgba(255, 255, 255, 0)",
                    "rgba(255, 255, 255, 0)",
                    "#1C1C1C",
                    "#1C1C1C",
                  ]}
                  locations={[0, 0.5, 0.5, 1]}
                >
                  <Text style={styles.offerText}>Buy one get</Text>
                </LinearGradient>
                <LinearGradient
                  colors={[
                    "rgba(255, 255, 255, 0)",
                    "rgba(255, 255, 255, 0)",
                    "#1C1C1C",
                    "#1C1C1C",
                  ]}
                  locations={[0, 0.5, 0.5, 1]}
                >
                  <Text style={{ ...styles.offerText }}>one Free</Text>
                </LinearGradient>
              </View>
            </View>
          </ImageBackground>
          <TabControls />
        </View>
        <View style={styles.productListing}>
          <ProductCard onPress={() => navigation.navigate("Details")} />
          <ProductCard onPress={() => navigation.navigate("Details")} />
          <ProductCard onPress={() => navigation.navigate("Details")} />
          <ProductCard onPress={() => navigation.navigate("Details")} />
          <ProductCard onPress={() => navigation.navigate("Details")} />
          <ProductCard onPress={() => navigation.navigate("Details")} />
        </View>
      </ScrollView>
      <NavigationBar activeTab={"Home"} />
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    height: 270,
    backgroundColor: "#131313",
    padding: 15,
    paddingTop: 50,
    flexDirection: "column",
    gap: 20,
  },
  profileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
    alignItems: "center",
  },
  location: {
    flexDirection: "column",
    gap: 3,
  },
  locationLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  userLocationWrapper: {
    flexDirection: "row",
    gap: 5,
    fontSize: 18,
    color: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  userLocationText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "600",
  },
  searchBox: {
    backgroundColor: "#313131",
    height: 54,
    borderRadius: 16,
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 40,
    paddingLeft: 10,
    width: "80%",
    fontSize: 20,
    color: "#fff",
  },
  settingBtn: {
    justifyContent: "center",
    alignItems: "center",
    width: 44,
    height: 44,
    backgroundColor: "rgba(198, 124, 78, 1)",
    borderRadius: 11,
  },
  container: {
    flex: 1,
    padding: 10,
    position: "relative",
    paddingTop: 100,
    backgroundColor: "#F9F9F9",
  },
  offerBanner: {
    width: "100%",
    position: "absolute",
    height: 150,
    top: -60,
    left: 10,
    borderRadius: 10,
    overflow: "hidden",
    resizeMode: "cover",
  },
  offerCard: {
    flex: 1,
    paddingTop: 15,
    paddingLeft: 25,
    paddingBottom: 15,
    gap: 5,
    height: 150,
  },
  promo: {
    backgroundColor: "#ED5151",
    width: 65,
    height: 30,
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  offerText: {
    fontSize: 38,
    color: "white",
    fontWeight: "600",
    borderBottomColor: "#313131",
    borderBottomWidth: 0,
    fontFamily: "Sora_600SemiBold",
    alignItems: "center",
    // marginTop: -5
    width: "auto"
  },
  productListing: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    backgroundColor: "#F9F9F9",
    padding: 5,
    paddingTop: 0,
  },
});

export default Store;
