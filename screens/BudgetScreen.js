import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { getTransactions } from "../storage/transaction";
import colors from "../themes/Colors";

export default function BudgetScreen() {
  const navigation = useNavigation();
  const [categoryBudgets, setCategoryBudgets] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadBudgetData();
    }, [])
  );

  const loadBudgetData = async () => {
    const { expenses } = await getTransactions();
    
    // Agrupar gastos por categoría
    const categoryTotals = expenses.reduce((acc, expense) => {
      const cat = expense.category || 'Otros';
      acc[cat] = (acc[cat] || 0) + parseFloat(expense.amount || 0);
      return acc;
    }, {});

    // Convertir a array y agregar presupuestos estimados (2x el gasto actual)
    const budgets = Object.entries(categoryTotals).map(([category, spent]) => {
      const budget = spent * 2; // Presupuesto estimado: el doble del gasto actual
      const percentage = (spent / budget) * 100;
      
      return {
        category,
        spent,
        budget,
        percentage: Math.min(percentage, 100), // Máximo 100%
      };
    });

    setCategoryBudgets(budgets);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return colors.danger;
    if (percentage >= 70) return colors.warning;
    return colors.success;
  };

  return (
    <SafeAreaProvider> 
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        <ScrollView style={styles.container}>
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

            <Text style={styles.title}>Presupuesto</Text>
          </View>
          
          {categoryBudgets.length === 0 ? (
            <Text style={styles.noData}>No hay gastos registrados para mostrar presupuestos</Text>
          ) : (
            categoryBudgets.map((item, index) => (
              <View key={index} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.catName}>{item.category}</Text>
                  <Text style={[
                    styles.percentage,
                    { color: getProgressColor(item.percentage) }
                  ]}>
                    {item.percentage.toFixed(0)}%
                  </Text>
                </View>

                <View style={styles.progressBg}>
                  <View style={[
                    styles.progressFill, 
                    { 
                      width: `${item.percentage}%`,
                      backgroundColor: getProgressColor(item.percentage)
                    }
                  ]} />
                </View>

                <Text style={styles.subtext}>
                  ${item.spent.toFixed(2)} usado de ${item.budget.toFixed(2)}
                </Text>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 8, backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: "bold", marginLeft: 80 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  noData: { 
    textAlign: 'center', 
    color: colors.textLight, 
    fontSize: 16, 
    marginTop: 40 
  },
  card: {
    backgroundColor: colors.cardBg,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  catName: { 
    fontSize: 18, 
    fontWeight: "600",
    color: colors.primary,
  },
  percentage: {
    fontSize: 16,
    fontWeight: "bold",
  },
  progressBg: {
    height: 10,
    backgroundColor: "#e5e7eb",
    borderRadius: 10,
    marginTop: 10,
  },
  progressFill: {
    height: 10,
    borderRadius: 10,
  },
  subtext: { 
    marginTop: 8, 
    color: colors.textLight,
    fontSize: 14,
  },
});
