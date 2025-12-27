import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity,
} from "react-native";

const BottomDrawer = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerPosition, setDrawerPosition] = useState(0);
  const screenHeight = Dimensions.get("window").height;
  const translateY = useRef(new Animated.Value(screenHeight)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        const { dy } = gestureState;
        const newPosition = drawerPosition + dy;
        translateY.setValue(newPosition);
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dy } = gestureState;
        const newPosition = drawerPosition + dy;
        if (newPosition < -50) {
          openDrawer();
        } else if (newPosition > 50) {
          closeDrawer();
        } else {
          resetDrawer();
        }
        setDrawerPosition(newPosition);
      },
    })
  ).current;

  const openDrawer = () => {
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
    }).start(() => {
      setIsDrawerOpen(true);
      setDrawerPosition(0);
    });
  };

  const closeDrawer = () => {
    Animated.spring(translateY, {
      toValue: screenHeight,
      useNativeDriver: true,
    }).start(() => {
      setIsDrawerOpen(false);
      setDrawerPosition(screenHeight);
    });
  };

  const resetDrawer = () => {
    Animated.spring(translateY, {
      toValue: drawerPosition,
      useNativeDriver: true,
    }).start();
  };

  const toggleDrawer = () => {
    if (isDrawerOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleDrawer} style={styles.button}>
        <Text style={styles.buttonText}>Toggle Drawer</Text>
      </TouchableOpacity>
      <Animated.View
        style={[
          styles.drawer,
          { transform: [{ translateY }] },
          isDrawerOpen ? null : styles.hidden,
        ]}
        {...panResponder.panHandlers}
      >
        <Text style={styles.drawerText}>
          Drawer Content Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Dicta, assumenda. Vel laborum magni incidunt accusamus eos
          molestias quibusdam dolorem eligendi rerum recusandae inventore iste
          repudiandae distinctio porro ipsa autem quisquam voluptatem corporis
          aperiam, laudantium, hic asperiores doloribus! Vel laboriosam animi
          quasi nobis, ea tenetur velit veniam neque exercitationem commodi non
          reiciendis aspernatur, voluptatem impedit fuga. Quas iure corporis
          accusantium laudantium distinctio sed dolor, repudiandae delectus quia
          iste. Sit voluptatibus ullam error sunt suscipit placeat assumenda
          itaque. A ex nobis voluptas atque veniam dolores? Distinctio
          laboriosam quos est quibusdam fugit adipisci, tempore accusantium
          libero? Aliquid eum iste consectetur odit cum delectus quasi. Odio
          nesciunt labore dolores! Ipsum, harum dolorum. Aut tenetur minima
          consectetur, placeat dolor nihil impedit accusantium repudiandae natus
          sint dolore a quasi cum voluptas. Odio, suscipit sapiente. Dolore
          vitae, suscipit blanditiis quidem, culpa sit eius explicabo autem sunt
          quo neque dolorum? Consequuntur dignissimos vitae autem unde ipsam
          dicta repellat dolores perspiciatis doloremque, placeat quae error
          molestiae magni earum adipisci aspernatur neque voluptatum. Doloremque
          ab velit sequi sunt veritatis, voluptates officiis modi necessitatibus
          officia eveniet iste explicabo deleniti ipsa non expedita quia placeat
          fugiat enim illo repudiandae facilis veniam quos repellat! Inventore
          assumenda sapiente rem qui voluptates eligendi numquam. Explicabo?
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#3498db",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  drawer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    elevation: 5, // for Android shadow
    shadowColor: "#000", // for iOS shadow
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  drawerText: {
    fontSize: 20,
  },
  hidden: {
    display: "none",
  },
});

export default BottomDrawer;
