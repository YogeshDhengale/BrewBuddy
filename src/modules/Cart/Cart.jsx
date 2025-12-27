import { View, ScrollView, StyleSheet, Pressable, Image } from "react-native";
import React, { useState } from "react";
import Header from "../../components/Header/Header";
import SoraText from "../../components/Texts/SoraText";
import Hr from "../../components/Dividers/Hr";
import BottomDrawer from "../BottomDrawer/BottomDrawer";

const money = require("../../../assets/icons/icon-money.png");
const info = require("../../../assets/icons/icon-info.png");
const edit = require("../../../assets/icons/icon-edit.png");
const addNote = require("../../../assets/icons/icon-add-note.png");

const Cart = ({ navigation }) => {
  const [deliveryType, setDeliveryType] = useState("Delivery");
  return (
    <View style={{ flex: 1, backgroundColor: "#f9f9f9" }}>
      <Header title={"Order"} />
      <ScrollView style={styles.container}>
        <View style={styles.deliveryStatusWrapper}>
          <Pressable
            style={[
              styles.typeBtn,
              deliveryType === "Delivery" && styles.typeBtnActive,
            ]}
            onPress={() => setDeliveryType("Delivery")}
          >
            <SoraText
              Children={"Deliver"}
              style={[
                styles.typeText,
                deliveryType === "Delivery" && styles.typeTextActive,
              ]}
            />
          </Pressable>
          <Pressable
            style={[
              styles.typeBtn,
              deliveryType === "Pick Up" && styles.typeBtnActive,
            ]}
            onPress={() => setDeliveryType("Pick Up")}
          >
            <SoraText
              Children={"Pick Up"}
              style={[
                styles.typeText,
                deliveryType === "Pick Up" && styles.typeTextActive,
              ]}
            />
          </Pressable>
        </View>
        <View style={styles.deliveryAddressContainer}>
          <SoraText Children={"Delivery Address"} style={styles.typeText} />
          <SoraText
            Children={"Jl. Kpg Sutoyo"}
            style={{ fontSize: 16, color: "#2F2D2C" }}
          />
          <SoraText
            Children={"Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai."}
            style={{ fontSize: 14, color: "#808080" }}
          />
          <View style={{ flexDirection: "row", gap: 5 }}>
            <Pressable style={styles.labeledBtn}>
              <Image source={edit} style={{ width: 15, height: 15 }} />
              <SoraText Children={"Edit Address"} />
            </Pressable>
            <Pressable style={styles.labeledBtn}>
              <Image source={addNote} style={{ width: 15, height: 15 }} />
              <SoraText Children={"Add note"} />
            </Pressable>
          </View>
        </View>
        <Hr />
        <View style={styles.productsWrapper}></View>
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.paymentContainer}>
          <View style={styles.paymentWrapper}>
            <Image source={money} />
            <SoraText Children={"Cash"} style={styles.cashLabel} />
            <SoraText Children={"$ 5.53"} style={styles.cashAmount} />
          </View>
          <Image source={info} style={styles.infoIcon} />
        </View>
        <Pressable style={styles.buyNowBtn}>
          <SoraText Children={"Buy now"} style={styles.buyNowText} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    paddingHorizontal: 25,
    paddingVertical: 10,
    backgroundColor: "#f9f9f9",
  },
  deliveryStatusWrapper: {
    backgroundColor: "black",
    flex: 1,
    width: "100%",
    backgroundColor: "#F0F0F0",
    borderRadius: 15,
    paddingHorizontal: 4,
    paddingVertical: 5,
    flexDirection: "row",
  },
  typeBtn: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  typeBtnActive: {
    backgroundColor: "#C67C4E",
  },
  typeText: {
    fontSize: 18,
    color: "#2F2D2C",
  },
  typeTextActive: {
    color: "white",
  },
  deliveryAddressContainer: {
    paddingTop: 25,
    flexDirection: "column",
    gap: 14,
    paddingBottom: 25,
  },
  labeledBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 30,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#DEDEDE",
  },
  footer: {
    flexDirection: "column",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    borderTopWidth: 1,
    borderTopColor: "#F1F1F1",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 10,
  },
  buyNowBtn: {
    height: 55,
    width: "100%",
    backgroundColor: "#C67C4E",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  cashLabel: {
    padding: 10,
    paddingVertical: 5,
    color: "#fff",
    backgroundColor: "#C67C4E",
    borderRadius: 20,
  },
  cashAmount: {
    fontSize: 16,
    fontWeight: "400",
  },
  paymentContainer: {
    height: 30,
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  infoIcon: { width: 25, height: 25 },
  paymentWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  buyNowText: {
    fontSize: 18,
    color: "#fff",
  },
});

export default Cart;
