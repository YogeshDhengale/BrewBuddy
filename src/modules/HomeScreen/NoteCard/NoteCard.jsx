import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const NoteCard = ({active, noteType, count}) => {

    const styles = StyleSheet.create({
      card: {
        // height: 50,
        justifyContent: "space-between",
        flexDirection: "row",
        padding: 10,
      },
      cardTitle: {
        justifyContent: "center",
        alignItems: "center",
      },
      cardHeading: {
        color: active ? "#E62D1D" : "#353670",
        fontSize: 30,
        fontWeight: "700",
      },
      cardCount: {
        minWidth: 50,
        backgroundColor: active ? "#FAD6D3" : "white",
        padding: 10,
        borderRadius: 50,
      },
    });
  return (
    <View style={styles.card}>
      <View style={styles.cardTitle}>
        <Text style={[styles.cardHeading]}>{noteType}</Text>
      </View>
      <View style={[styles.cardTitle, styles.cardCount]}>
        <Text style={[styles.cardHeading]}>{count}</Text>
      </View>
    </View>
  );
}


export default NoteCard