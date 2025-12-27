import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

const ImageLabel = ({ icon }) => {
  return (
    <View style={styles.label}>
      <Image source={icon} style={styles.icon}/>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF0F0",
    borderRadius: 10,
  },
  icon: {
    width: 25,
    height: 25,
    resizeMode: "contain"
  },
});

export default ImageLabel