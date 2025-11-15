// components/panels/EffectsPanel.tsx
import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";

export default function EffectsPanel() {
  const effects = ["Glow", "Shake", "Blur", "Zoom"];
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 12 }}>
      {effects.map((e) => (
        <TouchableOpacity key={e} style={{ marginRight: 12, alignItems: "center" }} onPress={() => alert(`${e} applied (simulated)` )}>
          <View style={{ width: 70, height: 70, backgroundColor: "#222", borderRadius: 10, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: "#fff" }}>{e[0]}</Text>
          </View>
          <Text style={{ color: "#ddd", marginTop: 6 }}>{e}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
