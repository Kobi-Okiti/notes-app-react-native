import { router, useFocusEffect } from "expo-router";
import { getNotes, Note, deleteNote } from "@/src/api/notes";
import { useEffect, useState } from "react";
import { useCallback } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from "react-native";

export default function NotesScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      console.error("Failed to fetch notes:", error);
    } finally {
      setLoading(false);
    }
  };


  // Refetch on Focus, using this instead of useEffect to ensure fresh data
  useFocusEffect(
    useCallback(() => {
      fetchNotes();
    }, [])
  );

  const handleDelete = (id: string) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteNote(id);
            fetchNotes(); // refresh list
          } catch (error) {
            Alert.alert("Error", "Failed to delete note");
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Note }) => (
    <Pressable
      onPress={() => router.push(`/note/${item._id}`)}
      style={({ pressed }) => [styles.noteCard, pressed && { opacity: 0.4 }]}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.title}>Note</Text>

        <Pressable
          onPress={() => handleDelete(item._id)}
          hitSlop={10}
          style={({ pressed }) => [pressed && { opacity: 0.4 }]}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
      <Text style={styles.preview} numberOfLines={2}>
        {item.note}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Your Notes</Text>
      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.4 }]}
        onPress={() => router.push("/create")}
      >
        <Text style={styles.fabText}>＋</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  noteCard: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  preview: {
    fontSize: 14,
    color: "#555",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  fabText: {
    color: "#fff",
    fontSize: 28,
    lineHeight: 32,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteText: {
    color: "red",
    fontSize: 14,
    fontWeight: "500",
  },
});
