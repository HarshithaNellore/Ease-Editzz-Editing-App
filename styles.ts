// styles.ts
import { StyleSheet, Platform } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071018",
    paddingTop: Platform.OS === "android" ? 24 : 0,
  },
  topBar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "transparent",
  },
  title: { color: "#e6eef8", fontSize: 18, fontWeight: "700" },
  saveBtn: {
    backgroundColor: "#0f1724",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1e2b38",
  },
  saveBtnText: { color: "#cfe6ff", fontWeight: "600" },

  videoAreaCentered: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 8,
  },

  videoInner: {
    width: "100%",
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  videoPlayer: {
    width: "100%",
    height: "100%",
    backgroundColor: "#000",
  },

  placeholder: {
    width: "100%",
    height: 300,
    backgroundColor: "#111",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#333",
  },

  filterLayer: {
    position: "absolute",
    top: 56,
    width: "94%",
    height: 300,
    left: "3%",
    borderRadius: 12,
    opacity: 0.45,
  },

  panelBase: {
  width: "100%",
  backgroundColor: "#071622",
  paddingVertical: 12,
  borderTopWidth: 1,
  borderTopColor: "#12202a",
  paddingHorizontal: 14,
  borderTopLeftRadius: 12,
  borderTopRightRadius: 12,
  zIndex: 50,
},

  featureBar: {
  position: "absolute",
  bottom: 10,
  width: "100%",
  paddingHorizontal: 10,
  backgroundColor: "transparent",
  zIndex: 60,
},

featureScroll: { flexDirection: "row", alignItems: "center", paddingHorizontal: 6 },

 featureButton: {
  width: 70,
  height: 68,
  marginHorizontal: 6,
  borderRadius: 14,
  backgroundColor: "#07141b",
  alignItems: "center",
  justifyContent: "center",
  paddingTop: 6,
  paddingBottom: 6,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 6,
  elevation: 3,
},

featureLabel: { color: "#cfe6ff", fontSize: 12, marginTop: 6, textAlign: "center" },

  trimRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  numericInput: {
    backgroundColor: "#0b1016",
    color: "#e6eef8",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    width: 120,
    textAlign: "center",
  },

  smallButton: {
  backgroundColor: "#0b1220",
  paddingHorizontal: 12,
  paddingVertical: 10,
  borderRadius: 10,
  marginRight: 8,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.03)",
  },
  smallButtonText: { color: "#e6eef8", fontSize: 14 },

  textInput: {
  backgroundColor: "#071018",
  color: "#e6eef8",
  padding: 10,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.03)",
   },

  audioText: { color: "#9fb4d9", marginTop: 8, textAlign: "center" },

  trimContainer: { padding: 10 },

  label: { fontSize: 16, marginBottom: 6, color: "#fff" },

  input: { borderWidth: 1, borderColor: "#aaa", padding: 8, marginBottom: 12, borderRadius: 6, color: "#fff" },

  backgroundWrapper: { position: "absolute", width: 320, height: 320, borderRadius: 12, zIndex: -1 },
});
