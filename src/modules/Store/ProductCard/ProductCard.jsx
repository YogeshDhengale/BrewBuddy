import { View, Pressable, StyleSheet, Image } from "react-native";
import React from "react";
import SoraText from "../../../components/Texts/SoraText";

const exampleProduct = require("../../../../assets/backgrounds/product1.png");

const ProductCard = ({ onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <View
          style={{
            flex: 1,
            height: 183,
            backgroundColor: "white",
            borderRadius: 20,
          }}
        >
          <Image source={exampleProduct} style={styles.productPic} />
        </View>
        <View style={styles.productDetails}>
          <SoraText Children={"Cappucino"} style={styles.productTitle} />
          <SoraText
            Children={"With Chocolate"}
            style={styles.productDescription}
          />
          <View style={styles.priceDetails}>
            <SoraText Children={"$ 4.53"} style={styles.price} />
            <Pressable style={styles.addBtn}>
              <View style={{ flex: 1 }}>
                <Image
                  source={require("../../../../assets/icons/icon-add.png")}
                  style={{ resizeMode: "cover", width: 18, flex: 1 }}
                />
              </View>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 180,
    flex: 1,
    borderRadius: 20,
    padding: 5,
    backgroundColor: "#fff",
  },
  productDetails: {
    padding: 5,
    marginBottom: 10,
  },
  productTitle: {
    fontSize: 20,
    color: "#2F2D2C",
  },
  productPic: {
    flex: 1,
    resizeMode: "cover",
    width: "100%",
    height: 183,
    borderRadius: 20,
    position: "relative",
  },
  productDescription: {
    fontSize: 14,
    color: "#9B9B9B",
  },
  priceDetails: {
    flex: 1,
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    fontSize: 20,
    color: "#2F4B4E",
  },
  addBtn: {
    justifyContent: "center",
    alignItems: "center",
    width: 38,
    height: 38,
    backgroundColor: "rgba(198, 124, 78, 1)",
    borderRadius: 11,
    padding: 10,
  },
});

export default ProductCard;
