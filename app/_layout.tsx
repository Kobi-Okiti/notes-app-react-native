import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Notes App" }} />
      <Stack.Screen name="create" options={{ title: "New Note" }} />
      <Stack.Screen name="note/[id]" options={{ title: "Edit Note" }} />
    </Stack>
  );
}
