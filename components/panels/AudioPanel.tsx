// components/panels/AudioPanel.tsx
import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { styles } from "../../styles";

export default function AudioPanel({ pickAudio, audioPlaying, toggleAudioPlayback, stopAudio }: any) {
  return (
    <View style={{ paddingHorizontal: 14 }}>
      <TouchableOpacity style={styles.smallButton} onPress={() => pickAudio && pickAudio()} accessible accessibilityRole="button">
        <Text style={styles.smallButtonText}>Pick Audio File</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: "row", marginTop: 8 }}>
        <TouchableOpacity style={[styles.smallButton, { marginRight: 8 }]} onPress={() => toggleAudioPlayback && toggleAudioPlayback()} accessible accessibilityRole="button">
          <Text style={styles.smallButtonText}>{audioPlaying ? "Pause" : "Play"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallButton} onPress={() => stopAudio && stopAudio()} accessible accessibilityRole="button">
          <Text style={styles.smallButtonText}>Stop</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.audioText}>Add background audio (picked audio will be used during preview/export)</Text>
    </View>
  );
}
