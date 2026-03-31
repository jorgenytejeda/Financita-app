import { StyleSheet, Text, View } from "react-native";

export default function StatCard({ title, amount, color }) {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.amount}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    marginRight: 10,
  },
  title: { color: "#fff", fontSize: 16, fontWeight: "600" },
  amount: { color: "#fff", fontSize: 22, fontWeight: "bold", marginTop: 4 },
});

