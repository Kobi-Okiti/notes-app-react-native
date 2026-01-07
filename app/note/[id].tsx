import { View, Text, Alert, ActivityIndicator, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { getNoteById, updateNote } from "@/src/api/notes";

export default function NoteDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchNote = async () => {
    try {
      const note = await getNoteById(id);
      setNote(note.note);
    } catch (error) {
      Alert.alert("Error", "Failed to load note");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNote();
  }, [id]);

  const handleUpdate = async () => {
    if (!note.trim()) {
      Alert.alert("Validation", "Title and content are required");
      return;
    }

    try {
      setSaving(true);
      await updateNote(id, { note });
      router.back();
    } catch (error) {
      Alert.alert("Error", "Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>


      <TextInput
        style={styles.contentInput}
        value={note}
        onChangeText={setNote}
        placeholder="Write your note..."
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={[styles.button, saving && styles.disabled]}
        onPress={handleUpdate}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? "Updating..." : "Update Note"}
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
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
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
