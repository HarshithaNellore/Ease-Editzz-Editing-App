// components/VideoPlayer.tsx
import React from "react";
import { View } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { styles } from "../styles";

export default function VideoPlayer({ uri, videoRef, rotation = 0, scale = 1, cropMode = "contain", onPlaybackStatusUpdate, playOnLoad = false, cutout = false }: any) {
  if (!uri) return <View style={styles.placeholder} />;

  return (
    <View style={styles.videoInner}>
      <Video
        ref={(r: Video | null) => {
          if (videoRef) videoRef.current = r;
        }}
        source={{ uri }}
        style={[
          {
            width: "100%",
            height: "100%",
            alignSelf: "center",
            justifyContent: "center",
          },
          {
            transform: [{ rotate: `${rotation}deg` }, { scale: scale }],
          },
        ]}
        useNativeControls={true}
        shouldPlay={playOnLoad}
        isLooping={false}
        resizeMode={cropMode === "fill" ? ResizeMode.COVER : ResizeMode.CONTAIN}
        onPlaybackStatusUpdate={onPlaybackStatusUpdate}
      />
    </View>
  );
}
