// components/panels/TrimPanel.tsx
import React from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { Slider } from "@miblanchard/react-native-slider";
import { styles } from "../../styles";

export default function TrimPanel({ duration = 0, start, end, setStart, setEnd, playTrimmed, saveTrimmedAndLoad }: any) {
  const clamp = (v: number) => {
    if (!duration) return Math.max(0, v);
    return Math.max(0, Math.min(duration, v));
  };

  return (
    <View style={{ paddingHorizontal: 14 }}>
      <View style={styles.trimRow}>
        <TextInput keyboardType="numeric" value={String(start)} onChangeText={(v) => setStart(clamp(Number(v) || 0))} style={styles.numericInput} />
        <Text style={{ color: "#cfe6ff", alignSelf: "center" }}>to</Text>
        <TextInput keyboardType="numeric" value={String(end)} onChangeText={(v) => setEnd(clamp(Number(v) || 0))} style={styles.numericInput} />
      </View>

      <View style={{ paddingHorizontal: 14, marginBottom: 10 }}>
        <Text style={{ color: "#9fb4d9", marginBottom: 8 }}>Duration: {duration}s</Text>

        <Slider
          value={[start, end]}
          onValueChange={(vals: any) => {
            const s = Number(vals[0]) || 0;
            const e = Number(vals[1]) || 0;
            if (e <= s) {
              setStart(clamp(s));
              setEnd(clamp(s + 0.1));
            } else {
              setStart(clamp(s));
              setEnd(clamp(e));
            }
          }}
          minimumValue={0}
          maximumValue={Math.max(1, duration)}
          step={0.1}
          minimumTrackTintColor="#66b0ff"
        />

        <TouchableOpacity style={styles.smallButton} onPress={playTrimmed}>
          <Text style={styles.smallButtonText}>Play Trimmed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.smallButton, { marginTop: 12 }]}
          onPress={() => {
            if (!saveTrimmedAndLoad) return Alert.alert("Unavailable", "Trimming not configured. See Save/Export or install ffmpeg-kit for on-device trimming.");
            saveTrimmedAndLoad();
          }}
        >
          <Text style={styles.smallButtonText}>Save Trimmed (on-device)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
