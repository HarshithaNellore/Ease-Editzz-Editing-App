// components/panels/TextPanel.tsx
import React, { useEffect, useState } from "react";
import { View, TextInput, TouchableOpacity, Text, Platform } from "react-native";
import { Slider } from "@miblanchard/react-native-slider";
import { styles } from "../../styles";

const COLORS = ["#ffffff", "#000000", "#ffd166", "#ff7a59", "#4f46e5", "#10b981", "#ec4899"];

export default function TextPanel({ setOverlayOptions, setText, initialText = "Tap to edit", initialSize = 20, initialColor = "#ffffff", initialAlign = "center" }: any) {
  const [local, setLocal] = useState<string>(initialText);
  const [size, setSize] = useState<number>(initialSize);
  const [color, setColor] = useState<string>(initialColor);
  const [align, setAlign] = useState<"left" | "center" | "right">(initialAlign);

  useEffect(() => {
    setLocal(initialText);
    setSize(initialSize);
    setColor(initialColor);
    setAlign(initialAlign);
  }, [initialText, initialSize, initialColor, initialAlign]);

  const apply = () => {
    setOverlayOptions && setOverlayOptions({ text: local, size, color, align });
    setText && setText(local);
  };

  return (
    <View style={[styles.panelBase, { paddingBottom: Platform.OS === "ios" ? 28 : 16 }]}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <Text style={{ color: "#cfe6ff", fontWeight: "700", fontSize: 16 }}>Text</Text>
        <Text style={{ color: "#9fb4d9", fontSize: 12 }}>Preview</Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <TextInput value={local} onChangeText={setLocal} placeholder="Enter text" placeholderTextColor="#8ea9c6" style={[styles.textInput, { flex: 1, paddingVertical: 8 }]} />
        <View style={{ minWidth: 84, alignItems: "center" }}>
          <View style={{ backgroundColor: "rgba(0,0,0,0.35)", padding: 6, borderRadius: 6 }}>
            <Text style={{ color, fontSize: Math.max(12, Math.min(28, size)), textAlign: align }}>{local || " "}</Text>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 12 }}>
        <Text style={{ color: "#cfe6ff", marginBottom: 6 }}>Size</Text>
        <Slider value={size} onValueChange={(v: any) => setSize(Number(v))} minimumValue={12} maximumValue={48} step={1} minimumTrackTintColor="#66b0ff" />
        <Text style={{ color: "#9fb4d9", marginTop: 6 }}>{size}px</Text>
      </View>

      <View style={{ marginTop: 12 }}>
        <Text style={{ color: "#cfe6ff", marginBottom: 8 }}>Color</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {COLORS.map((c) => (
            <TouchableOpacity key={c} onPress={() => setColor(c)} accessibilityRole="button" style={[{ width: 36, height: 36, borderRadius: 8, marginRight: 10, backgroundColor: c }, color === c && { borderWidth: 2, borderColor: "#66b0ff" }]} />
          ))}
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity style={[styles.smallButton, align === "left" && { borderColor: "#66b0ff", borderWidth: 2 }]} onPress={() => setAlign("left")}>
            <Text style={styles.smallButtonText}>Left</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.smallButton, { marginLeft: 8 }, align === "center" && { borderColor: "#66b0ff", borderWidth: 2 }]} onPress={() => setAlign("center")}>
            <Text style={styles.smallButtonText}>Center</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.smallButton, { marginLeft: 8 }, align === "right" && { borderColor: "#66b0ff", borderWidth: 2 }]} onPress={() => setAlign("right")}>
            <Text style={styles.smallButtonText}>Right</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity accessibilityRole="button" style={[styles.smallButton, { backgroundColor: "#1b6eff", paddingHorizontal: 18 }]} onPress={apply}>
          <Text style={[styles.smallButtonText, { color: "#fff" }]}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
