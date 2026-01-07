import { createNote } from "@/src/api/notes";
import { router } from "expo-router";
import { useState } from "react";
import { View, Text, Alert, TouchableOpacity, TextInput, StyleSheet } from "react-native";

export default function CreateNote() {
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const handleCreate = async () => {
    if (!note.trim()) {
      Alert.alert("Validation", "Note content is required");
      return;
    }

    try {
      setSaving(true);
      await createNote({ note });
      router.back();
    } catch (error) {
      Alert.alert("Error", "Failed to create note");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.contentInput}
        placeholder="Write your note..."
        value={note}
        onChangeText={setNote}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={[styles.button, saving && styles.disabled]}
        onPress={handleCreate}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? "Creating..." : "Create Note"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titleInput: {
    fontSize: 18,
    fontWeight: "600",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    marginBottom: 16,
  },
  contentInput: {
    flex: 1,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  disabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

