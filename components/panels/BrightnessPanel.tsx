// components/panels/BrightnessPanel.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Slider } from "@miblanchard/react-native-slider";
import { styles } from "../../styles";

export default function BrightnessPanel({ brightness, contrast, setBrightness, setContrast }: any) {
  return (
    <View style={{ paddingHorizontal: 14 }}>
      <Text style={{ color: "#cfe6ff", marginBottom: 8 }}>Brightness</Text>
      <Slider
        value={brightness}
        onValueChange={(v: any) => setBrightness(Number(v))}
        minimumValue={0}
        maximumValue={2}
        step={0.01}
        minimumTrackTintColor="#ffd166"
      />
      <Text style={{ color: "#9fb4d9", marginTop: 6 }}>{brightness.toFixed(2)}</Text>

      <Text style={{ color: "#cfe6ff", marginTop: 12, marginBottom: 8 }}>Contrast</Text>
      <Slider
        value={contrast}
        onValueChange={(v: any) => setContrast(Number(v))}
        minimumValue={0}
        maximumValue={2}
        step={0.01}
        minimumTrackTintColor="#7dd3fc"
      />
      <Text style={{ color: "#9fb4d9", marginTop: 6 }}>{contrast.toFixed(2)}</Text>

      <TouchableOpacity style={[styles.smallButton, { marginTop: 12 }]} onPress={() => { setBrightness(1); setContrast(1); }}>
        <Text style={styles.smallButtonText}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}
