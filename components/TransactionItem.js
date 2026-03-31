import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import colors from "../themes/Colors";

export default function TransactionItem({ title, category, amount, amountColor }) {
  return (
    <View style={styles.item}>
      <Ionicons name="card-outline" size={28} color={colors.success} />

      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.category}>{category}</Text>
      </View>

      <Text style={[styles.amount, { color: amountColor || "red" }]}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.cardBg,
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 16, fontWeight: "bold", color: "#0f172a" },
  category: { fontSize: 12, color: "#6b7280" },
  amount: { fontSize: 18, fontWeight: "600" },
});
