import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import SoraText from "../Texts/SoraText";

const RadioInput = ({ active, title, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        width: 96,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: active ? "#C67C4E" : "#DEDEDE",
        height: 43,
        padding: 10,
        borderRadius: 10,
        backgroundColor: active ? "#FFF5EE" : "#fff",
      }}
    >
      <SoraText
        Children={title}
        style={{ fontSize: 16, color: active ? "#C67C4E" : "#2F2D2C" }}
      />
    </TouchableOpacity>
  );
};

export default RadioInput;
