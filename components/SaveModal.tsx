// components/SaveModal.tsx
import React, { useState } from "react";
import { Modal, View, Text, TouchableOpacity, TextInput, Alert } from "react-native";
import { styles } from "../styles";

export default function SaveModal({ visible, onClose, onSaveLocal, onExportServer, start, end }: any) {
  const [serverUrl, setServerUrl] = useState<string>("");

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <View style={[styles.panelBase, { borderTopLeftRadius: 14, borderTopRightRadius: 14 }]}>
          <Text style={{ color: "#cfe6ff", fontWeight: "700", marginBottom: 8 }}>Save / Export</Text>

          <TouchableOpacity style={styles.smallButton} onPress={onSaveLocal}>
            <Text style={styles.smallButtonText}>Save Project Locally</Text>
          </TouchableOpacity>

          <Text style={{ color: "#9fb4d9", marginTop: 12 }}>Export via server (paste endpoint)</Text>
          <TextInput value={serverUrl} onChangeText={setServerUrl} placeholder="https://your-server/upload" placeholderTextColor="#7fa0c6" style={[styles.numericInput, { marginTop: 8 }]} />

          <TouchableOpacity style={[styles.smallButton, { marginTop: 8 }]} onPress={() => {
            if (!serverUrl) return Alert.alert("Provide server URL");
            onExportServer && onExportServer(serverUrl, { trim: false });
          }}>
            <Text style={styles.smallButtonText}>Export to Server</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.smallButton, { marginTop: 8 }]} onPress={() => {
            if (!serverUrl) return Alert.alert("Provide server URL for trim");
            onExportServer && onExportServer(serverUrl, { trim: true });
          }}>
            <Text style={styles.smallButtonText}>Export & Trim on Server</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.smallButton, { marginTop: 12, backgroundColor: "#232a33" }]} onPress={onClose}>
            <Text style={styles.smallButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
