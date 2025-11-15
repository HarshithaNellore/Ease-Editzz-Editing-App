import React from "react";
import { View, Text, TextInput } from "react-native";
import { validateTrimTimes } from "../utils/videoUtils";
import { styles } from "../styles";

type Props = {
  startTime: string;
  endTime: string;
  setStartTime: (v: string) => void;
  setEndTime: (v: string) => void;
};

export default function TrimControls({
  startTime,
  endTime,
  setStartTime,
  setEndTime,
}: Props) {
  return (
    <View style={styles.trimContainer}>
      <Text style={styles.label}>Start Time (s)</Text>
      <TextInput
        style={styles.input}
        value={startTime}
        onChangeText={setStartTime}
        keyboardType="numeric"
      />

      <Text style={styles.label}>End Time (s)</Text>
      <TextInput
        style={styles.input}
        value={endTime}
        onChangeText={setEndTime}
        keyboardType="numeric"
      />
    </View>
  );
}
