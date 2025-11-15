// components/panels/FiltersPanel.tsx
import React from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { styles } from "../../styles";

const ALL_FILTERS = [
  { id: "none", name: "None", tint: "transparent", opacity: 0 },
  { id: "cinema", name: "Cinema", tint: "#0f172a", opacity: 0.28 },
  { id: "warm", name: "Warm", tint: "#FF7A59", opacity: 0.22 },
  { id: "cool", name: "Cool", tint: "#4F46E5", opacity: 0.18 },
  { id: "pink", name: "Pink", tint: "#EC4899", opacity: 0.18 },
  { id: "green", name: "Green", tint: "#10B981", opacity: 0.16 },
  { id: "vintage", name: "Vintage", tint: "#FFD1A9", opacity: 0.20 },
  { id: "mono", name: "Mono", tint: "rgba(0,0,0,0.45)", opacity: 0.45 },
  { id: "bright", name: "Bright", tint: "rgba(255,255,255,0.18)", opacity: 0.18 },
  { id: "teal", name: "Teal", tint: "#0ea5a1", opacity: 0.16 },
  { id: "moody", name: "Moody", tint: "#0b1220", opacity: 0.36 },
  { id: "sepia", name: "Sepia", tint: "rgba(112,66,20,0.20)", opacity: 0.20 },
  { id: "ember", name: "Ember", tint: "rgba(255,64,0,0.18)", opacity: 0.18 },
  { id: "ocean", name: "Ocean", tint: "rgba(0,120,180,0.16)", opacity: 0.16 },
  { id: "forest", name: "Forest", tint: "rgba(8,120,60,0.14)", opacity: 0.14 },
  { id: "dream", name: "Dream", tint: "rgba(160,100,255,0.14)", opacity: 0.14 },
  { id: "neon", name: "Neon", tint: "rgba(0,255,200,0.14)", opacity: 0.14 },
];

export default function FiltersPanel({ apply, FILTERS }: any) {
  const filters = FILTERS ?? ALL_FILTERS;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 12 }}>
      {filters.map((f: any) => (
        <TouchableOpacity key={f.id} style={{ marginRight: 14, alignItems: "center", width: 72 }} onPress={() => apply && apply(f.id)} accessibilityRole="button">
          <View style={{ width: 56, height: 40, borderRadius: 6, backgroundColor: f.tint === "transparent" ? "#111827" : f.tint, opacity: f.opacity ?? 0.24, borderWidth: 1, borderColor: "#1f2a36" }} />
          <Text style={{ color: "#cfe6ff", marginTop: 6, fontSize: 12, textAlign: "center" }}>{f.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
