// components/TextOverlay.tsx
import React, { useRef, useEffect, useState } from "react";
import { Animated, PanResponder, Text, View, Dimensions } from "react-native";

/**
 * Clean draggable text overlay (display-only).
 *
 * Props:
 *  - text: string (display text)
 *  - visible: boolean (show/hide overlay)
 *  - size: number (font size)
 *  - color: string (text color)
 *  - align: 'left'|'center'|'right'
 *
 * IMPORTANT: editing of the text must be done in the TextPanel (Apply button).
 * This component does NOT render any input boxes over the video.
 */
export default function TextOverlay({
  text,
  visible,
  size = 20,
  color = "#fff",
  align = "center",
}: any) {
  const screen = Dimensions.get("window");
  // start overlay near top-left of video area
  const pan = useRef(new Animated.ValueXY({ x: screen.width * 0.05, y: 64 })).current;
  const [value, setValue] = useState<string>(text ?? "");

  useEffect(() => {
    // keep local value in sync when parent changes text (Apply from panel)
    setValue(text ?? "");
  }, [text]);

  // center horizontally when first shown
  useEffect(() => {
    if (visible) {
      const centerX = Math.max(12, (screen.width - screen.width * 0.9) / 2);
      Animated.timing(pan, { toValue: { x: centerX, y: 64 }, duration: 200, useNativeDriver: false }).start();
    }
  }, [visible]);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      pan.setOffset({ x: (pan as any).x._value || 0, y: (pan as any).y._value || 0 });
    },
    onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
    onPanResponderRelease: () => pan.flattenOffset(),
  });

  if (!visible) return null;

  // small pill style — unobtrusive and neat
  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        { position: "absolute", zIndex: 40 },
        pan.getLayout(),
        {
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.22,
          shadowRadius: 10,
          elevation: 6,
        },
      ]}
    >
      <View
        style={{
          backgroundColor: "rgba(8,10,14,0.7)",
          paddingVertical: 6,
          paddingHorizontal: 12,
          borderRadius: 12,
          maxWidth: Math.min(screen.width - 32, 420),
        }}
        pointerEvents="box-none"
      >
        <Text
          style={{
            color: color || "#fff",
            fontSize: size || 20,
            textAlign: align as any,
            includeFontPadding: false,
            // prevent long text from overflowing the pill
            flexShrink: 1,
          }}
          numberOfLines={10}
        >
          {value || ""}
        </Text>
      </View>
    </Animated.View>
  );
}
