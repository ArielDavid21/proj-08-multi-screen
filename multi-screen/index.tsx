import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function MultiScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📑 Multi-Screen Navigation</Text>
      <Link href="/multi-screen/screen1" asChild>
        <Button title="Go to Screen 1" />
      </Link>
      <Link href="/multi-screen/screen2" asChild>
        <Button title="Go to Screen 2" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
});
