import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';

const AdsFirstSection = ({ onSlidePress }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Slide content data
  const slides = [
    {
      id: 1,
      title: "Shop Smart, Save Big!",
      subtitle: "Get Up To 40% OFF",
      image: require('../assets/images/advert/one.png'),
      backgroundColor: "#F5F7FF",
      primaryColor: "#4B83F7",
      link: "/sale"
    },
    {
      id: 2,
      title: "New Arrivals!",
      subtitle: "Fresh Styles Just In",
      image: require('../assets/images/advert/two.png'),
      backgroundColor: "#FFF5F5",
      primaryColor: "#F56565",
      link: "/new"
    },
    {
      id: 3,
      title: "Limited Time Offer",
      subtitle: "Free Shipping Today",
      image: require('../assets/images/advert/one.png'),
      backgroundColor: "#F0FFF4",
      primaryColor: "#48BB78",
      link: "/shipping"
    }
  ];

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    
    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[activeSlide];

  const handlePress = () => {
    if (onSlidePress) {
      onSlidePress(currentSlide.link);
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.container, { backgroundColor: currentSlide.backgroundColor }]}
      onPress={handlePress}
      activeOpacity={0.9}
    >
      {/* Left Side - Image */}
      <View style={styles.leftSection}>
        <Image 
          source={currentSlide.image}
          style={styles.slideImage}
          resizeMode="contain"
        />
      </View>

      {/* Right Side - Text Content */}
      <View style={styles.rightSection}>
        <Text style={styles.title}>{currentSlide.title}</Text>
        <Text style={[styles.subtitle, { color: currentSlide.primaryColor }]}>
          {currentSlide.subtitle}
        </Text>
        
        {/* Dots Indicator */}
        <View style={styles.dotsContainer}>
          {slides.map((slide, index) => (
            <TouchableOpacity
              key={slide.id}
              onPress={() => setActiveSlide(index)}
              style={styles.dotButton}
            >
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: activeSlide === index 
                      ? currentSlide.primaryColor 
                      : '#D1D5DB',
                    width: activeSlide === index ? 20 : 8,
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Decorative Elements */}
      <View style={styles.decorativeContainer}>
        {[...Array(5)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.confetti,
              {
                top: `${Math.random() * 100}%`,
                right: `${Math.random() * 30}%`,
                transform: [{ rotate: `${Math.random() * 360}deg` }],
                backgroundColor: currentSlide.primaryColor,
                opacity: 0.2 + (Math.random() * 0.3),
              },
            ]}
          />
        ))}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    borderRadius: 10,
    height: 100,
    width: Dimensions.get('window').width - 32,
    marginHorizontal: 16,
    overflow: 'hidden',
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slideImage: {
    width: 100,
    height: 100,
  },
  rightSection: {
    flex: 2,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dotButton: {
    padding: 5, // Larger touch target
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  decorativeContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '30%',
  },
  confetti: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 2,
  },
});

export default AdsFirstSection;