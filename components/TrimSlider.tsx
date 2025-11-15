import React from "react";
import { View } from "react-native";
import Slider from "@react-native-community/slider";
//import { Slider } from "expo-slider";
//import { View, Slider } from "react-native";

type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function TrimSlider({ value, onChange }: Props) {
  return (
    <View style={{ paddingHorizontal: 20, width: "100%" }}>
      <Slider
        value={value}
        minimumValue={0}
        maximumValue={1}
        step={0.01}
        onValueChange={onChange}
        minimumTrackTintColor="#fff"
        maximumTrackTintColor="#555"
        thumbTintColor="#fff"
      />
    </View>
  );
}
