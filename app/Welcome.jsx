import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { Colors } from "../constants/Colors";
import { MaterialIcons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

const screens = [
  {
    title: "Convenience at Your Fingertips",
    description: "Save time and energy, let us handle your market errands so you can focus on what matters the most.",
    image: require("../assets/images/onboarding/1.png"),  
  },
  {
    title: "Timely Deliveries",
    description: "Receive your market items within 24 hours, ensuring fresh produce and reliable service.",
    image: require("../assets/images/onboarding/2.png"),  
  },
  {
    title: "Personalized Service",
    description: "Whether you need express delivery or bulk purchases, our tailored options cater to your specific needs.",
    image: require("../assets/images/onboarding/3.png"), // Add your assets path
  },
  {
    title: "All-in-One Solutions",
    description: "From food essentials to bulk orders, we've got you covered with fair service and delivery fees.",
    image: require("../assets/images/onboarding/4.png"), // Add your assets path
  },
];

export default function Welcome() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  const nextScreen = () => {
    if (currentIndex < screens.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevScreen = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToSignUp = () => {
    router.push("/Register");
  };

  const goToSigIn = () => {
    router.push("/Login");
  };

  return (
    <View style={styles.container}> 
            {
                currentIndex === screens.length - 1 && 
                (<TouchableOpacity onPress={prevScreen} style={styles.backTop}> 
                            <Text> <MaterialIcons name="arrow-back-ios-new" size={12} color="black" /> Back</Text> 
                </TouchableOpacity>)
        }
      <Animated.View
        style={styles.screen}
        entering={FadeIn}
        exiting={FadeOut}
        key={currentIndex}
      >
        <Image source={screens[currentIndex].image} style={styles.image} />
      </Animated.View>
      <View style={styles.navigation}>

         <View>
            <Text style={styles.title}>{screens[currentIndex].title}</Text>
            <Text style={styles.description}>{screens[currentIndex].description}</Text>
         </View>
        


        {currentIndex < screens.length - 1 ? (
            <View style={styles.nav}>
                <TouchableOpacity onPress={nextScreen} style={styles.btn}>
                    <Text style={styles.navText}>Next</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={prevScreen} disabled={currentIndex === 0}>
                     <Text style={[styles.navText,{color:'#fff'}, currentIndex === 0 && styles.disabled]}>Back</Text>
                </TouchableOpacity>
            </View>
        ) : (
            <View style={[styles.nav2]}>
                <TouchableOpacity onPress={goToSignUp} style={[styles.btn,{marginRight:4}]}>
                    <Text style={styles.navText}>Sign Up</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={goToSigIn} style={[styles.btn,{marginLeft:4}]}>
                    <Text style={[styles.navText,{color:'black'}]}>SignIn</Text>
                </TouchableOpacity>
          </View>
        )}
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    width:width,
  },
  nav: {
    flex: 1, 
    alignItems: "center",
    justifyContent: "center",
    width:width
  },
  nav2: {
    flex: 1, 
    alignItems: "center",
    justifyContent: "space-around",
    width:width*0.85,
    flexDirection:'row',
    marginHorizontal: 'auto'
  },
  btn:{
    backgroundColor: Colors.textWhite,
    padding: 14,
    borderRadius: 5,
    width: '50%', 
    height: 55,
    justifyContent: "center",
    alignItems: "center", 
  },
  screen: {
    alignItems: "center",
    paddingHorizontal: 20, 
    position: "absolute",
    paddingTop: 50,
    backgroundColor:'#FFFFFF',
    top: 0,
    height:height * 0.6 ,
    borderBottomLeftRadius:width*0.9,
    borderBottomRightRadius:width*0.9,
    width:width*1.999999,
    flex:0.6,
  },
  image: {
    width: width*0.89,
    height: height/2 + 15,
    resizeMode: "contain",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.textWhite,
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: Colors.textWhite,
    textAlign: "center",
  },
  navigation: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 10,
    paddingVertical: 10, 
    width: "100%",
    height:height * 0.4 ,
    position: "absolute",
    bottom: 0,
    flex:0.4,
  },
  navText: {
    fontSize: 18,
    color: Colors.primary,
    fontWeight: "bold",
    textAlign: "center", 
  },
  disabled: {
    color: "#AAA",
  },
  backTop: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: Colors.textWhite,
    padding: 5,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 100,
    width: 70,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  }
});
