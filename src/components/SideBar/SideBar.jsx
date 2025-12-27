import React from "react";
import { Image, Modal, Pressable, StyleSheet, View } from "react-native";

const SideBar = ({ visible, onClose }) => {
  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
      // animationIn="slideInRight"
      // animationOut="slideOutRight"
      // animationInTiming={900}
      // animationOutTiming={900}
      anima
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.closeIconWrapper}>
            <Pressable onPress={onClose}>
              <Image
                source={require("../../../assets/icon-close.png")}
                style={styles.closeIcon}
              />
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  modalView: {
    flex: 1,
    width: 250,
    backgroundColor: "white",
    alignItems: "center",
    shadowColor: "#000",
    padding: 35,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  closeIconWrapper: {
    position: "absolute",
    top: 12,
    right: 10
  },
  closeIcon: { width: 40, height: 40 },
});

export default SideBar;
