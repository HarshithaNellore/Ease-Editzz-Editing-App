// App.tsx
import React, { useEffect, useRef, useState } from "react";
import { View, Text, ActivityIndicator, Alert, TouchableOpacity, Platform, Share } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Video, Audio } from "expo-av";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { styles } from "./styles";
import FeatureBar from "./components/FeatureBar";
import FeaturePanel from "./components/FeaturePanel";
import VideoPlayer from "./components/VideoPlayer";
import TextOverlay from "./components/TextOverlay";
import SaveModal from "./components/SaveModal";

type Tool = "" | "trim" | "crop" | "text" | "audio" | "filters" | "brightness" | "rotate";

const FILTERS = [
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
  // extra creative ones
  { id: "sepia", name: "Sepia", tint: "rgba(112, 66, 20, 0.20)", opacity: 0.20 },
  { id: "ember", name: "Ember", tint: "rgba(255,64,0,0.18)", opacity: 0.18 },
  { id: "ocean", name: "Ocean", tint: "rgba(0,120,180,0.16)", opacity: 0.16 },
  { id: "forest", name: "Forest", tint: "rgba(8,120,60,0.14)", opacity: 0.14 },
];

export default function App() {
  // VIDEO
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const videoRef = useRef<Video | null>(null);

  // TRIM / DURATION
  const [start, setStart] = useState<number>(0);
  const [end, setEnd] = useState<number>(5);
  const [duration, setDuration] = useState<number>(0);

  // UI state
  const [activeTool, setActiveTool] = useState<Tool>("");
  const [loading, setLoading] = useState(false);

  // OVERLAY & EDIT
  const [overlayText, setOverlayTextState] = useState<string>("Tap to edit");
  const [showOverlay, setShowOverlay] = useState<boolean>(false);
  // new overlay style state
  const [overlaySize, setOverlaySize] = useState<number>(18);
  const [overlayColor, setOverlayColor] = useState<string>("#ffffff");
  const [overlayAlign, setOverlayAlign] = useState<"left" | "center" | "right">("center");

  const [rotation, setRotation] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [cropMode, setCropMode] = useState<"fit" | "center" | "fill">("fit");
  const [filterTint, setFilterTint] = useState<string>("transparent");
  const [filterOpacity, setFilterOpacity] = useState<number>(0.25);

  // brightness / contrast / cutout
  const [brightness, setBrightness] = useState<number>(1);
  const [contrast, setContrast] = useState<number>(1);
  const [cutout, setCutout] = useState<boolean>(false);

  // AUDIO
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const musicSoundRef = useRef<Audio.Sound | null>(null);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  // BACKGROUND
  const [backgroundColor, setBackgroundColor] = useState<string>("transparent");

  // SAVE modal
  const [saveVisible, setSaveVisible] = useState(false);

  // timeout ref for auto-stop
  const stopTimeoutRef = useRef<any>(null);

  // EDIT UNDO stack
  const [editHistory, setEditHistory] = useState<any[]>([]);

  // playback handler
  const onPlaybackStatusUpdate = (status: any) => {
    if (!status || !status.isLoaded) return;
    if (typeof status.durationMillis === "number") {
      const sec = Math.floor(status.durationMillis / 1000);
      setDuration(sec);
      if (end > sec) setEnd(sec);
    }
  };

  // edit snapshots
  const pushEditSnapshot = () => {
    const snap = {
      rotation,
      scale,
      cropMode,
      filterTint,
      filterOpacity,
      brightness,
      contrast,
      cutout,
      overlayText,
      overlaySize,
      overlayColor,
      overlayAlign,
    };
    setEditHistory((h) => {
      const newH = [...h, snap];
      if (newH.length > 20) newH.shift();
      return newH;
    });
  };

  const undoEdit = () => {
    setEditHistory((h) => {
      if (!h || h.length === 0) {
        Alert.alert("Nothing to undo");
        return h;
      }
      const last = h[h.length - 1];
      setRotation(last.rotation ?? 0);
      setScale(last.scale ?? 1);
      setCropMode(last.cropMode ?? "fit");
      setFilterTint(last.filterTint ?? "transparent");
      setFilterOpacity(last.filterOpacity ?? 0.25);
      setBrightness(last.brightness ?? 1);
      setContrast(last.contrast ?? 1);
      setCutout(last.cutout ?? false);
      setOverlayTextState(last.overlayText ?? "Tap to edit");
      setOverlaySize(last.overlaySize ?? 18);
      setOverlayColor(last.overlayColor ?? "#fff");
      setOverlayAlign(last.overlayAlign ?? "center");
      return h.slice(0, -1);
    });
  };

  // PICK VIDEO
  const pickVideo = async () => {
    try {
      const p = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!p.granted) {
        Alert.alert("Permission needed", "Please allow access to your gallery.");
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        allowsEditing: false,
        quality: 1,
      });

      if ("canceled" in res && (res as any).canceled === true) return;
      const uri = (res as any).assets?.[0]?.uri ?? (res as any).uri;
      if (!uri) return;
      setVideoUri(uri);
      setStart(0);
      setEnd(5);
      setActiveTool("");
    } catch (err) {
      console.warn("pickVideo error:", err);
      Alert.alert("Video pick failed");
    }
  };

  // AUDIO functions (unchanged)
  const pickAudio = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: Platform.OS === "android" ? "audio/*" : "public.audio",
      });
      if (res.type === "success" && res.uri) {
        setAudioUri(res.uri);
        await loadAudio(res.uri);
        Alert.alert("Audio picked", `Selected: ${res.name ?? "audio file"}`);
      }
    } catch (err) {
      console.warn("pickAudio error:", err);
      Alert.alert("Audio pick failed");
    }
  };

  const loadAudio = async (uri: string) => {
    try {
      await unloadMusic();
      const snd = new Audio.Sound();
      await snd.loadAsync({ uri }, { shouldPlay: false, staysActiveInBackground: false });
      snd.setOnPlaybackStatusUpdate((status) => {
        if (!status) return;
        if (status.isLoaded && !status.isPlaying && audioPlaying) setAudioPlaying(false);
      });
      musicSoundRef.current = snd;
      setAudioPlaying(false);
    } catch (err) {
      console.warn("loadAudio error:", err);
    }
  };

  const unloadMusic = async () => {
    const s = musicSoundRef.current;
    if (s) {
      try { await s.stopAsync(); } catch {}
      try { await s.unloadAsync(); } catch {}
      musicSoundRef.current = null;
      setAudioPlaying(false);
    }
  };

  const toggleAudioPlayback = async () => {
    try {
      if (!musicSoundRef.current) {
        if (!audioUri) return Alert.alert("No audio", "Pick an audio file first.");
        await loadAudio(audioUri);
      }
      const s = musicSoundRef.current!;
      const status = await s.getStatusAsync();
      if (status.isLoaded && status.isPlaying) {
        await s.pauseAsync();
        setAudioPlaying(false);
      } else {
        await s.playAsync();
        setAudioPlaying(true);
      }
    } catch (err) {
      console.warn("toggleAudioPlayback error:", err);
      Alert.alert("Audio error");
    }
  };

  const stopAudio = async () => {
    try {
      if (musicSoundRef.current) {
        await musicSoundRef.current.stopAsync();
        await musicSoundRef.current.setStatusAsync({ positionMillis: 0 });
        setAudioPlaying(false);
      }
    } catch (err) {
      console.warn("stopAudio error:", err);
    }
  };

  // PLAY TRIMMED
  const playTrimmed = async () => {
    if (!videoUri || !videoRef.current) {
      Alert.alert("No video", "Pick a video first.");
      return;
    }
    const s = Number(start) || 0;
    const e = Number(end) || 0;
    if (isNaN(s) || isNaN(e)) {
      Alert.alert("Invalid", "Start / End must be numbers.");
      return;
    }
    if (s >= e) {
      Alert.alert("Invalid", "Start must be less than End.");
      return;
    }
    if (duration && e > duration) {
      Alert.alert("Invalid", `End cannot be greater than video duration (${duration}s).`);
      return;
    }
    if (stopTimeoutRef.current) {
      clearTimeout(stopTimeoutRef.current);
      stopTimeoutRef.current = null;
    }
    setLoading(true);
    try {
      await videoRef.current.setPositionAsync(s * 1000);
      await videoRef.current.playAsync();
      if (musicSoundRef.current) {
        try {
          await musicSoundRef.current.setPositionAsync(0);
          await musicSoundRef.current.playAsync();
          setAudioPlaying(true);
        } catch (err) {
          console.warn("AUDIO PLAYBACK FAILED:", err);
        }
      }
      const ms = Math.max(0, (e - s) * 1000);
      stopTimeoutRef.current = setTimeout(async () => {
        try { await videoRef.current?.pauseAsync(); } catch {}
        if (musicSoundRef.current) {
          try { await musicSoundRef.current.pauseAsync(); setAudioPlaying(false); } catch {}
        }
        stopTimeoutRef.current = null;
      }, ms);
    } catch (err) {
      console.warn("playTrimmed error:", err);
      Alert.alert("Playback failed");
      await unloadMusic();
    } finally {
      setLoading(false);
    }
  };

  // EDIT helpers
  const rotate90 = () => { pushEditSnapshot(); setRotation((r) => (r + 90) % 360); };
  const setScaleValue = (s: number) => { pushEditSnapshot(); setScale(Math.max(0.2, Math.min(3, s))); };
  const applyCrop = (m: "fit" | "center" | "fill") => { pushEditSnapshot(); setCropMode(m); };
  const applyFilter = (idOrTint: string) => {
    pushEditSnapshot();
    const f = FILTERS.find((x) => x.id === idOrTint);
    if (f) { setFilterTint(f.tint); setFilterOpacity(f.opacity); return; }
    setFilterTint(idOrTint); setFilterOpacity(0.25);
  };

  // overlay style setter (used by TextPanel)
  const setOverlayOptions = (opts: { text?: string; size?: number; color?: string; align?: "left" | "center" | "right" }) => {
    if (opts.text !== undefined) setOverlayTextState(opts.text);
    if (opts.size !== undefined) setOverlaySize(opts.size);
    if (opts.color !== undefined) setOverlayColor(opts.color);
    if (opts.align !== undefined) setOverlayAlign(opts.align);
    // when applying text, show overlay and center it (TextOverlay handles centering on mount)
    setShowOverlay(true);
  };

  const pickBackground = async () => {
    const presets = ["transparent", "#000000", "#4f46e5", "#ec4899"];
    const currentIndex = presets.indexOf(backgroundColor);
    const nextIndex = (currentIndex + 1) % presets.length;
    setBackgroundColor(presets[nextIndex]);
    Alert.alert("Background changed", `New background applied`);
  };

  // SAVE / EXPORT (kept as-is)
  const saveProjectLocally = async () => {
    try {
      const project = { videoUri, start, end, overlayText, overlaySize, overlayColor, overlayAlign, rotation, scale, cropMode, filterTint, filterOpacity, brightness, contrast, cutout, audioUri, savedAt: Date.now() };
      const key = `project_${Date.now()}`;
      await AsyncStorage.setItem(key, JSON.stringify(project));
      Alert.alert("Saved", `Project saved locally (key: ${key})`);
      setSaveVisible(false);
    } catch (err) {
      console.warn(err);
      Alert.alert("Save failed");
    }
  };

  // exportViaServer unchanged (keeps server flow for later use)
  const exportViaServer = async (serverUrl: string, options?: { trim?: boolean }) => {
    if (!videoUri) return Alert.alert("No video", "Pick a video to export.");
    setLoading(true);
    try {
      const fileInfo = await FileSystem.getInfoAsync(videoUri);
      if (!fileInfo.exists) {
        Alert.alert("File not found", "Cannot access the selected file.");
        setLoading(false);
        return;
      }

      const uriParts = videoUri.split("/");
      const name = uriParts[uriParts.length - 1] || "upload.mp4";
      const form = new FormData();
      // @ts-ignore
      form.append("file", { uri: videoUri, name, type: "video/mp4" });
      form.append("start", String(start));
      form.append("end", String(end));
      form.append("overlayText", overlayText || "");
      form.append("rotation", String(rotation));
      form.append("scale", String(scale));
      form.append("cropMode", cropMode);
      form.append("filterTint", filterTint || "");
      form.append("filterOpacity", String(filterOpacity ?? 0.25));
      form.append("brightness", String(brightness ?? 1));
      form.append("contrast", String(contrast ?? 1));
      form.append("cutout", options?.trim ? String(1) : cutout ? String(1) : String(0));
      if (options?.trim) form.append("trim", "1");

      const resp = await fetch(serverUrl, { method: "POST", body: form as any });
      const json = await resp.json();
      if (resp.ok) {
        Alert.alert("Exported", `Server returned: ${json.url ?? "done"}`);
      } else {
        Alert.alert("Export failed", json?.message ?? "server error");
      }
    } catch (err) {
      console.warn(err);
      Alert.alert("Export failed", String(err));
    } finally {
      setLoading(false);
      setSaveVisible(false);
    }
  };

  // share
  const shareVideo = async () => {
    if (!videoUri) {
      Alert.alert("No video", "Pick a video first");
      return;
    }
    try {
      await Share.share({ url: videoUri, message: "Check out this video" });
    } catch (err) {
      console.warn("share error", err);
      Alert.alert("Share failed");
    }
  };

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (stopTimeoutRef.current) {
        clearTimeout(stopTimeoutRef.current);
        stopTimeoutRef.current = null;
      }
      (async () => {
        if (musicSoundRef.current) {
          try {
            await musicSoundRef.current.stopAsync();
            await musicSoundRef.current.unloadAsync();
          } catch {}
          musicSoundRef.current = null;
        }
      })();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* top */}
      <View style={styles.topBar}>
        <Text style={styles.title}>🎬 Ease-Editzz</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity style={[styles.saveBtn, { marginRight: 8 }]} onPress={shareVideo}>
            <Text style={styles.saveBtnText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={() => setSaveVisible(true)}>
            <Text style={styles.saveBtnText}>Save To</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* video area — pointerEvents box-none so feature bar receives touches */}
      <View style={[styles.videoAreaCentered, { backgroundColor }]} pointerEvents="box-none">
        <VideoPlayer uri={videoUri} videoRef={videoRef} rotation={rotation} scale={scale} cropMode={cropMode} onPlaybackStatusUpdate={onPlaybackStatusUpdate} playOnLoad={true} cutout={cutout} />

        <View style={[styles.filterLayer, { backgroundColor: filterTint, opacity: filterOpacity }]} pointerEvents="none" />

        {brightness !== 1 && (
          <View pointerEvents="none" style={{ position: "absolute", top: 56, width: "94%", height: 300, left: "3%", borderRadius: 12, backgroundColor: brightness > 1 ? "#ffffff" : "#000000", opacity: Math.abs(brightness - 1) * 0.6 }} />
        )}

        <TextOverlay text={overlayText} setText={setOverlayTextState} visible={showOverlay} size={overlaySize} color={overlayColor} align={overlayAlign} />
      </View>

      {loading && <ActivityIndicator style={{ marginTop: 8 }} color="#fff" />}

      <FeaturePanel
        selected={activeTool}
        duration={duration}
        start={start}
        end={end}
        setStart={setStart}
        setEnd={setEnd}
        playTrimmed={playTrimmed}
        saveTrimmedAndLoad={() => Alert.alert("Trim", "On-device trim requires ffmpeg-kit and a native build.")}
        rotate90={rotate90}
        setScaleValue={setScaleValue}
        applyCrop={applyCrop}
        applyFilter={applyFilter}
        pickAudio={pickAudio}
        setAudioUri={(u: string | null) => setAudioUri(u)}
        toggleTextOverlay={() => { setShowOverlay(true); setActiveTool("text"); }}
        setOverlayText={setOverlayTextState}
        setOverlayOptions={setOverlayOptions}
        audioPlaying={audioPlaying}
        toggleAudioPlayback={toggleAudioPlayback}
        stopAudio={stopAudio}
        FILTERS={FILTERS}
        undoEdit={undoEdit}
        brightness={brightness}
        contrast={contrast}
        setBrightnessValue={(b:number)=>{ pushEditSnapshot(); setBrightness(Math.max(0, Math.min(2,b))); }}
        setContrastValue={(c:number)=>{ pushEditSnapshot(); setContrast(Math.max(0, Math.min(2,c))); }}
        cutout={cutout}
        toggleCutout={() => { pushEditSnapshot(); setCutout((c)=>!c); }}
      />

      <FeatureBar onSelect={(tool: Tool) => setActiveTool((prev) => (prev === tool ? "" : tool))} onPick={pickVideo} onText={() => { setShowOverlay(true); setActiveTool("text"); }} onBackground={pickBackground} onAudioTap={() => setActiveTool((prev) => (prev === "audio" ? "" : "audio"))} active={activeTool} />

      <SaveModal visible={saveVisible} onClose={() => setSaveVisible(false)} onSaveLocal={saveProjectLocally} onExportServer={(url: string, options?: any) => exportViaServer(url, options)} start={start} end={end} />
    </SafeAreaView>
  );
}
