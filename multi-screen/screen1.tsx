import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Screen1() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>📄 Screen 1</Text>
      <Button title="Go to Screen 2" onPress={() => router.push("/multi-screen/screen2")} />
      <Button title="Back to Home" onPress={() => router.push("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, marginBottom: 15 },
});
