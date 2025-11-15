// components/FeatureBar.tsx
import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { styles } from "../styles";
import { Ionicons } from "@expo/vector-icons";

export default function FeatureBar({ onSelect, onPick, onText, onBackground, onAudioTap, active }: any) {
  const features = [
    { key: "trim", label: "Trim", icon: "cut-outline" },
    { key: "crop", label: "Crop", icon: "crop-outline" },
    { key: "text", label: "Text", icon: "text-outline" },
    { key: "audio", label: "Audio", icon: "musical-notes-outline" },
    { key: "filters", label: "Filters", icon: "color-filter-outline" },
    { key: "brightness", label: "Brightness", icon: "sunny-outline" },
    { key: "rotate", label: "Rotate", icon: "camera-reverse-outline" },
  ];

  return (
    <View style={styles.featureBar}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featureScroll}>
        <TouchableOpacity style={styles.featureButton} onPress={onPick} accessibilityRole="button">
          <Ionicons name="cloud-upload-outline" size={26} color="#cfe6ff" />
          <Text style={styles.featureLabel}>Pick</Text>
        </TouchableOpacity>

        {features.map((f) => {
          const isActive = active === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              style={[styles.featureButton, isActive && { borderWidth: 2, borderColor: "#58a6ff", backgroundColor: "#07263a" }]}
              onPress={() => {
                if (f.key === "text") onText && onText();
                else if (f.key === "audio") onAudioTap ? onAudioTap() : onSelect && onSelect(f.key);
                else onSelect && onSelect(f.key);
              }}
              accessibilityRole="button"
            >
              <Ionicons name={f.icon as any} size={26} color="#cfe6ff" />
              <Text style={styles.featureLabel}>{f.label}</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity style={styles.featureButton} onPress={onBackground} accessibilityRole="button">
          <Ionicons name="color-palette-outline" size={26} color="#cfe6ff" />
          <Text style={styles.featureLabel}>BG</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
