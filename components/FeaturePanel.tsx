// components/FeaturePanel.tsx
import React from "react";
import { View } from "react-native";
import { styles } from "../styles";
import TrimPanel from "./panels/TrimPanel";
import EditPanel from "./panels/EditPanel";
import TextPanel from "./panels/TextPanel";
import AudioPanel from "./panels/AudioPanel";
import FiltersPanel from "./panels/FiltersPanel";
import BrightnessPanel from "./panels/BrightnessPanel";

export default function FeaturePanel(props: any) {
  const {
    selected,
    duration,
    start,
    end,
    setStart,
    setEnd,
    playTrimmed,
    saveTrimmedAndLoad,
    rotate90,
    setScaleValue,
    applyCrop,
    applyFilter,
    pickAudio,
    setAudioUri,
    toggleTextOverlay,
    setOverlayText,
    audioPlaying,
    toggleAudioPlayback,
    stopAudio,
    FILTERS,
    undoEdit,
    brightness,
    contrast,
    setBrightnessValue,
    setContrastValue,
    cutout,
    toggleCutout,
  } = props;

  if (!selected) return null;

  return (
    <View style={styles.panelBase}>
      {selected === "trim" && (
        <TrimPanel duration={duration} start={start} end={end} setStart={setStart} setEnd={setEnd} playTrimmed={playTrimmed} saveTrimmedAndLoad={saveTrimmedAndLoad} />
      )}

      {selected === "crop" && <EditPanel rotate90={rotate90} setScaleValue={setScaleValue} applyCrop={applyCrop} undoEdit={undoEdit} />}

      {selected === "text" && <TextPanel setText={setOverlayText} toggleTextOverlay={toggleTextOverlay} initialTextPositionCenter />}

      {selected === "audio" && <AudioPanel pickAudio={pickAudio} audioPlaying={audioPlaying} toggleAudioPlayback={toggleAudioPlayback} stopAudio={stopAudio} />}

      {selected === "filters" && <FiltersPanel apply={applyFilter} FILTERS={FILTERS} />}

      {selected === "brightness" && (
        <BrightnessPanel brightness={brightness} contrast={contrast} setBrightness={setBrightnessValue} setContrast={setContrastValue} />
      )}

      {selected === "rotate" && (
        <EditPanel rotate90={rotate90} setScaleValue={() => {}} applyCrop={() => {}} undoEdit={undoEdit} showRotateOnly />
      )}
    </View>
  );
}
