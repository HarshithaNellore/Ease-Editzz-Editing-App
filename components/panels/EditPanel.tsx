// components/panels/EditPanel.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../../styles";

const ratios = [
  { id: "1:1", label: "1:1" },
  { id: "4:3", label: "4:3" },
  { id: "16:9", label: "16:9" },
  { id: "9:16", label: "9:16" },
];

export default function EditPanel({ rotate90, setScaleValue, applyCrop, undoEdit, showRotateOnly }: any) {
  if (showRotateOnly) {
    return (
      <View style={{ paddingHorizontal: 14 }}>
        <TouchableOpacity style={styles.smallButton} onPress={() => rotate90 && rotate90()}>
          <Text style={styles.smallButtonText}>Rotate 90°</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ paddingHorizontal: 14 }}>
      <Text style={{ color: "#cfe6ff", marginBottom: 8 }}>Crop & Aspect</Text>

      <View style={{ flexDirection: "row", marginBottom: 12, flexWrap: "wrap" }}>
        <TouchableOpacity style={styles.smallButton} onPress={() => applyCrop("fit")}>
          <Text style={styles.smallButtonText}>Fit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.smallButton, { marginLeft: 8 }]} onPress={() => applyCrop("center")}>
          <Text style={styles.smallButtonText}>Center</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.smallButton, { marginLeft: 8 }]} onPress={() => applyCrop("fill")}>
          <Text style={styles.smallButtonText}>Fill</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.smallButton, { marginLeft: 8 }]} onPress={() => undoEdit && undoEdit()}>
          <Text style={styles.smallButtonText}>Undo</Text>
        </TouchableOpacity>
      </View>

      <Text style={{ color: "#cfe6ff", marginBottom: 8 }}>Aspect Ratios</Text>
      <View style={{ flexDirection: "row", marginBottom: 12 }}>
        {ratios.map((r) => (
          <TouchableOpacity key={r.id} style={[styles.smallButton, { marginRight: 8 }]} onPress={() => applyCrop("center")}>
            <Text style={styles.smallButtonText}>{r.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
