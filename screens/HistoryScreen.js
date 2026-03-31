import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { deleteTransaction, getTransactions } from "../storage/transaction";
import colors from "../themes/Colors";

export default function HistoryScreen() {
  const navigation = useNavigation();
  const [transactions, setTransactions] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, [])
  );

  const loadTransactions = async () => {
    const { incomes, expenses } = await getTransactions();
    const all = [...incomes, ...expenses]
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    setTransactions(all);
  };

  const handleDelete = (transaction) => {
    Alert.alert(
      "Eliminar Transacción",
      `¿Estás seguro de eliminar esta transacción de $${transaction.amount}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            await deleteTransaction(transaction.id, transaction.type);
            loadTransactions();
            Alert.alert("Éxito", "Transacción eliminada correctamente.");
          },
        },
      ]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    });
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        <ScrollView>
          <View style={styles.row}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("Tabs", { screen: "More" })
              }
            >
              <Ionicons
                name="return-down-back"
                size={32}
                color={colors.black}
                style={{ marginTop: 8, backgroundColor: colors.success, borderRadius: 10, padding: 4 }}
              />
            </TouchableOpacity>

            <Text style={styles.title}>Historial</Text>
          </View>

          {transactions.length === 0 ? (
            <Text style={styles.noData}>No hay transacciones registradas</Text>
          ) : (
            transactions.map((transaction) => (
              <View key={transaction.id} style={styles.item}>
                <View style={styles.itemLeft}>
                  <Ionicons 
                    name={transaction.type === 'income' ? 'arrow-down-circle' : 'arrow-up-circle'} 
                    size={28} 
                    color={transaction.type === 'income' ? colors.success : colors.danger} 
                  />
                  <View style={styles.info}>
                    <Text style={styles.category}>{transaction.category}</Text>
                    <Text style={styles.date}>{formatDate(transaction.date)}</Text>
                    {transaction.notes ? (
                      <Text style={styles.notes}>{transaction.notes}</Text>
                    ) : null}
                  </View>
                </View>

                <View style={styles.itemRight}>
                  <Text style={[
                    styles.amount, 
                    { color: transaction.type === 'income' ? colors.success : colors.danger }
                  ]}>
                    {transaction.type === 'income' ? '+' : '-'} ${parseFloat(transaction.amount).toFixed(2)}
                  </Text>
                  <TouchableOpacity 
                    onPress={() => handleDelete(transaction)}
                    style={styles.deleteBtn}
                  >
                    <Ionicons name="trash-outline" size={20} color={colors.danger} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginLeft: 80 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  noData: { 
    textAlign: 'center', 
    color: colors.textLight, 
    fontSize: 16, 
    marginTop: 40 
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.cardBg,
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  info: { 
    marginLeft: 12,
    flex: 1,
  },
  category: { 
    fontSize: 16, 
    fontWeight: "bold", 
    color: colors.primary 
  },
  date: { 
    fontSize: 12, 
    color: colors.textLight,
    marginTop: 2,
  },
  notes: { 
    fontSize: 12, 
    color: colors.textLight,
    fontStyle: 'italic',
    marginTop: 2,
  },
  itemRight: {
    alignItems: "flex-end",
  },
  amount: { 
    fontSize: 18, 
    fontWeight: "600",
    marginBottom: 4,
  },
  deleteBtn: {
    padding: 4,
  },
});
