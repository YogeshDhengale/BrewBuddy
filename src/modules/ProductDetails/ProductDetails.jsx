import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
} from "react-native";
import React from "react";
import Header from "../../components/Header/Header";
import NavigationBar from "../../components/NavigationBar/NavigationBar";
import SoraText from "../../components/Texts/SoraText";
import ImageLabel from "./ImageLabel/ImageLabel";
import Hr from "../../components/Dividers/Hr";
import RadioInput from "../../components/RadioInputs/RadioInput";
import { useState } from "react";

const productImage = require("../../../assets/backgrounds/product1.png");
const star = require("../../../assets/icons/icon-star.png");
const beans = require("../../../assets/icons/icon-bean-active.png");
const milk = require("../../../assets/icons/icon-active-milk.png");

const ProductDetails = ({navigation}) => {
  const [activeSize, setActiveSize] = useState("M");
  return (
    <View style={{ flex: 1, backgroundColor: "#f9f9f9" }}>
      <Header title={"Details"} isLike />
      <ScrollView style={styles.container}>
        <View style={styles.contentWrapper}>
          <Image style={styles.productImage} source={productImage} />
          <View style={styles.productDetails}>
            <SoraText Children={"Cappucino"} style={styles.productTitle} />
            <View style={styles.spacedCenterRow}>
              <View style={{ gap: 10, flex: 1 }}>
                <SoraText
                  Children={"with Chocolate"}
                  style={styles.productDescriptionText}
                />
                <View
                  style={{ flexDirection: "row", gap: 6, alignItems: "center" }}
                >
                  <Image source={star} style={{ width: 22, height: 22 }} />
                  <SoraText
                    Children={
                      <>
                        4.8{" "}
                        <Text style={{ fontSize: 14, color: "#808080" }}>
                          {"(203)"}
                        </Text>
                      </>
                    }
                    style={{ fontSize: 18, color: "#2F2D2C" }}
                  />
                </View>
              </View>
              <View style={{ flexDirection: "row", gap: 10 }}>
                <ImageLabel icon={beans} />
                <ImageLabel icon={milk} />
              </View>
            </View>
          </View>
          <Hr />
          <View styles={styles.productDescription}>
            <SoraText
              Children={"Description"}
              style={styles.descriptionTitle}
            />
            <Pressable>
              <SoraText
                Children={
                  <>
                    A cappuccino is an approximately 150 ml (5 oz) beverage,
                    with 25 ml of espresso coffee and 85ml of fresh milk the
                    fo..
                    <SoraText Children={"Read more"} style={styles.readMore} />
                  </>
                }
                style={styles.descriptionContent}
              />
            </Pressable>
          </View>
          <View style={styles.sizeContainer}>
            <SoraText Children={"Size"} style={styles.descriptionTitle} />
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              <RadioInput
                title={"S"}
                onPress={() => setActiveSize("S")}
                active={activeSize === "S"}
              />
              <RadioInput
                title={"M"}
                onPress={() => setActiveSize("M")}
                active={activeSize === "M"}
              />
              <RadioInput
                title={"L"}
                onPress={() => setActiveSize("L")}
                active={activeSize === "L"}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.buyNow}>
        <View>
          <SoraText
            Children={"Price"}
            style={{ ...styles.descriptionContent, marginTop: 0 }}
          />
          <SoraText
            Children={"$ 4.53"}
            style={{ color: "#C67C4E", fontSize: 22 }}
          />
        </View>
        <Pressable style={styles.buyNowBtn} onPress={() => navigation.navigate("Cart")}>
          <SoraText
            Children={"Buy now"}
            style={{ fontSize: 18, color: "#fff" }}
          />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  contentWrapper: {
    paddingHorizontal: 25,
    paddingVertical: 10,
    flexDirection: "column",
    gap: 20,
  },
  productImage: { flex: 1, height: 250, width: "100%", borderRadius: 20 },
  productDetails: { flexDirection: "column", gap: 5 },
  productTitle: { fontSize: 22, color: "#2F2D2C" },
  productDescriptionText: { fontSize: 14, color: "#9B9B9B" },
  spacedCenterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productDescription: {
    marginTop: 10,
    flex: 1,
    flexDirection: "column",
  },
  descriptionTitle: {
    fontSize: 18,
    color: "#2F2D2C",
  },
  descriptionContent: {
    fontSize: 16,
    color: "#9B9B9B",
    marginTop: 15,
    alignItems: "center",
  },
  readMore: {
    fontSize: 16,
    color: "#C67C4E",
    height: 6,
  },
  sizeContainer: {
    flexDirection: "column",
    gap: 15,
  },
  buyNow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderTopWidth: 1,
    borderTopColor: "#F1F1F1",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    height: 80,
    gap: 20
  },
  buyNowBtn: {
    flex: 1,
    height: 55,
    backgroundColor: "#C67C4E",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10
  },
});

export default ProductDetails;
