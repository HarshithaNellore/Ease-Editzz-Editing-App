import React, { useEffect, useRef } from "react";
import { Animated, View, StyleSheet, Easing } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface BackgroundPanelProps {
  children?: React.ReactNode;
}

const colorsSets = [
  ["#4f46e5", "#8b5cf6"], // blue → purple
  ["#8b5cf6", "#ec4899"], // purple → pink
  ["#ec4899", "#f59e0b"], // pink → orange
];

const BackgroundPanel: React.FC<BackgroundPanelProps> = ({ children }) => {
  const colorIndex = useRef(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 5000,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(() => {
        colorIndex.current = (colorIndex.current + 1) % colorsSets.length;
        animate();
      });
    };
    animate();
  }, []);

  const currentColors = colorsSets[colorIndex.current];
  const nextColors = colorsSets[(colorIndex.current + 1) % colorsSets.length];

  const interpolatedColors = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [currentColors[0], nextColors[0]], // Only for first color
  });

  // For simplicity, we will fade one gradient into another
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={currentColors}
        style={StyleSheet.absoluteFill}
      />
      {children && <View style={styles.content}>{children}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    zIndex: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default BackgroundPanel;
