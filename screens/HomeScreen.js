import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { getTransactions } from "../storage/transaction";
import colors from "../themes/Colors";

export default function HomeScreen() {
  const nav = useNavigation();
  const screenWidth = Dimensions.get("window").width;
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [previousIncome, setPreviousIncome] = useState(0);
  const [previousExpense, setPreviousExpense] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [availableMonths, setAvailableMonths] = useState([]);

  // Recargar datos cada vez que la pantalla recibe foco
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [selectedMonth])
  );

  useEffect(() => {
    loadData();
  }, [selectedMonth]);

  const loadData = async () => {
    // Si no hay mes seleccionado, usar el mes actual
    const now = new Date();
    const currentMonthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
    const monthToLoad = selectedMonth || currentMonthKey;

    // Obtener todas las transacciones para calcular meses disponibles
    const { incomes: allIncomes, expenses: allExpenses } = await getTransactions();
    
    // Extraer meses únicos
    const months = new Set();
    [...allIncomes, ...allExpenses].forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      months.add(monthKey);
    });
    setAvailableMonths(Array.from(months).sort().reverse());

    // Filtrar transacciones por mes seleccionado
    const filteredIncomes = allIncomes.filter(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      return monthKey === monthToLoad;
    });

    const filteredExpenses = allExpenses.filter(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      return monthKey === monthToLoad;
    });
    
    // Calcular totales anteriores (mes anterior)
    const [year, month] = monthToLoad.split('-').map(Number);
    const prevDate = new Date(year, month - 2); // mes anterior
    const prevMonthKey = `${prevDate.getFullYear()}-${prevDate.getMonth() + 1}`;
    
    const prevIncomes = allIncomes.filter(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      return monthKey === prevMonthKey;
    });

    const prevExpenses = allExpenses.filter(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
      return monthKey === prevMonthKey;
    });

    const prevIncomeTotal = prevIncomes.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
    const prevExpenseTotal = prevExpenses.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
    
    setPreviousIncome(prevIncomeTotal);
    setPreviousExpense(prevExpenseTotal);
    
    setIncomes(filteredIncomes);
    setExpenses(filteredExpenses);
  };

  const getMonthName = (monthKey) => {
    if (!monthKey) return "Mes Actual";
    const [year, month] = monthKey.split('-').map(Number);
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  };

  const totalIncome = incomes.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
  const totalExpense = expenses.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
  const balance = totalIncome - totalExpense;

  // Calcular porcentajes de cambio reales
  const incomeChange = previousIncome > 0 
    ? (((totalIncome - previousIncome) / previousIncome) * 100).toFixed(1)
    : 0;
  const expenseChange = previousExpense > 0
    ? (((totalExpense - previousExpense) / previousExpense) * 100).toFixed(1)
    : 0;

  // Agrupar gastos por categoría
  const categoryTotals = expenses.reduce((acc, expense) => {
    const cat = expense.category || 'Otros';
    acc[cat] = (acc[cat] || 0) + parseFloat(expense.amount || 0);
    return acc;
  }, {});

  // Convertir a formato para PieChart
  const categoryData = Object.entries(categoryTotals).map(([name, amount], index) => ({
    name,
    amount,
    color: colors.categories[name.toLowerCase()] || ['#2DD36F', '#2E86DE', '#FF6B6B', '#F7B731', '#8E44AD'][index % 5],
    legendFontColor: colors.textDark,
    legendFontSize: 14,
  }));

  const lastIncome = incomes.length > 0
    ? incomes[incomes.length - 1]
    : null;

  const lastExpense = expenses.length > 0
    ? expenses[expenses.length - 1]
    : null;


  

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={["top",]}  />
        <ScrollView style={styles.container}>
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.avatar} />
            <Text style={styles.headerTitle}>Resumen</Text>
            <TouchableOpacity>
            <Ionicons name="settings-outline" size={26} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {/* MONTH SELECTOR */}
          <View style={styles.monthSelector}>
            <TouchableOpacity 
              onPress={() => {
                const now = new Date();
                const currentMonthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
                const currentIndex = availableMonths.indexOf(selectedMonth || currentMonthKey);
                if (currentIndex < availableMonths.length - 1) {
                  setSelectedMonth(availableMonths[currentIndex + 1]);
                }
              }}
              disabled={availableMonths.length === 0}
            >
              <Ionicons name="chevron-back" size={24} color={colors.primary} />
            </TouchableOpacity>
            
            <Text style={styles.monthText}>
              {getMonthName(selectedMonth || `${new Date().getFullYear()}-${new Date().getMonth() + 1}`)}
            </Text>
            
            <TouchableOpacity 
              onPress={() => {
                const now = new Date();
                const currentMonthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
                const currentIndex = availableMonths.indexOf(selectedMonth || currentMonthKey);
                if (currentIndex > 0) {
                  setSelectedMonth(availableMonths[currentIndex - 1]);
                } else if (currentIndex === 0) {
                  // Ya estamos en el mes más reciente
                  return;
                }
              }}
              disabled={availableMonths.length === 0}
            >
              <Ionicons name="chevron-forward" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {/* TOTAL BALANCE */}
          <Text style={styles.sectionLabel}>Total Balance</Text>
          <Text style={styles.totalBalance}>${balance.toFixed(2)}</Text>

          {/* CARDS: INCOME - EXPENSES */}
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Ingresos</Text>
              <Text style={styles.cardValue}>${totalIncome.toFixed(2)}</Text>
              <Text style={[styles.percentage, { color: incomeChange >= 0 ? colors.success : colors.danger }]}>
                {incomeChange >= 0 ? '+' : ''}{incomeChange}%
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Gastos</Text>
              <Text style={styles.cardValue}>${totalExpense.toFixed(2)}</Text>
              <Text style={[styles.percentage, { color: expenseChange >= 0 ? colors.danger : colors.success }]}>
                {expenseChange >= 0 ? '+' : ''}{expenseChange}%
              </Text>
            </View>
          </View>

          {/* CATEGORIES CARD */}
          <View style={styles.bigCard}>
            <View style={styles.bigCardHeader}>
              <Text style={styles.bigCardTitle}>Categorias</Text>
              <Text style={styles.bigCardSubtitle}>Este Mes</Text>
            </View>

            {categoryData.length > 0 ? (
              <>
                <PieChart
                  data={categoryData}
                  width={screenWidth - 40}
                  height={220}
                  chartConfig={chartConfig}
                  accessor="amount"
                  backgroundColor="transparent"
                  paddingLeft="15"
                  absolute
                />

                {/* LEGEND - Dinámico basado en categorías reales */}
                <View style={styles.legend}>
                  {categoryData.map((cat, index) => (
                    <View key={index} style={styles.legendItem}>
                      <View style={[styles.legendDot, { backgroundColor: cat.color }]} />
                      <Text style={styles.legendText}>{cat.name}</Text>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <Text style={styles.noDataText}>No hay gastos registrados aún</Text>
            )}
          </View>

          {/* BOTTOM CARDS */}
          <View style={styles.row}>
            {lastIncome && (
              <View style={styles.smallCard}>
                <Ionicons name="wallet-outline" size={36} color={colors.success} />
                <Text style={styles.smallTitle}>Ingreso</Text>
                <Text style={styles.smallValue}>{lastIncome.category}</Text>
                <Text style={styles.amount}>${parseFloat(lastIncome.amount).toFixed(2)}</Text>
              </View>
            )}

            {lastExpense && (
              <View style={styles.smallCard}>
                <Ionicons name="cart-outline" size={36} color={colors.danger} />
                <Text style={styles.smallTitle}>Gasto</Text>
                <Text style={styles.smallValue}>{lastExpense.category}</Text>
                <Text style={styles.amount}>${parseFloat(lastExpense.amount).toFixed(2)}</Text>
              </View>
            )}
          </View>

          {/* {recent.map((item) => (
          <View key={item.id} style={styles.row}>
            <View style={styles.smallCard}>
              <Ionicons name="cart-outline" size={36} color={colors.success} />
              <Text style={styles.smallTitle}>{ item.type === 'income' ? "Ingresos" : null}</Text>
              <Text style={styles.smallValue}>Shopping</Text>
            </View>

            <View style={styles.smallCard}>
              <Ionicons name="wallet-outline" size={36} color={colors.success} />
              <Text style={styles.smallTitle}>{{ item.type === 'expence' ? "Gastos" : null }</Text>
              <Text style={styles.smallValue}>$2,729.25</Text>
            </View>
          </View>
          ))} */}

          
          <TouchableOpacity style={styles.fab} onPress={() => nav.navigate('Add')}>
            <Ionicons name="add" size={32} color={colors.background} />
          </TouchableOpacity>
          <View style={{ height: 100 }} />
        </ScrollView>
      <SafeAreaView />
    </SafeAreaProvider>
  );
}

const chartConfig = {
  backgroundGradientFrom: colors.background,
  backgroundGradientTo: colors.background,
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(20, 121, 230, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, backgroundColor: colors.background },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f8c9a6",
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.primary,
  },

  sectionLabel: { fontSize: 16, fontWeight: "500", color: colors.primary },

  totalBalance: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  card: {
    width: "48%",
    backgroundColor: colors.cardBg,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    elevation: 2,
  },

  cardTitle: { fontSize: 15, color: colors.primary, marginBottom: 5 },

  cardValue: { fontSize: 24, fontWeight: "700", color: colors.primary },

  percentage: { fontSize: 14, marginTop: 5 },

  bigCard: {
    backgroundColor: colors.cardBg,
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
  },

  bigCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  bigCardTitle: { fontSize: 17, fontWeight: "700", color: colors.primary },

  bigCardSubtitle: { color: colors.textLight },

  legend: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-around",
  },

  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },

  legendDot: { width: 12, height: 12, borderRadius: 6 },

  legendText: { fontSize: 12, color: colors.textDark },

  noDataText: { 
    textAlign: 'center', 
    color: colors.textLight, 
    fontSize: 16, 
    marginVertical: 20 
  },

  smallCard: {
    width: "48%",
    backgroundColor: colors.cardBg,
    padding: 14,
    borderRadius: 16,
    shadowColor: "#000",
    elevation: 2,
    alignItems: "center",
  },

  smallTitle: { fontSize: 14, color: colors.primary, marginTop: 8 },

  smallValue: { fontSize: 18, fontWeight: "700", color: colors.primary },

  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
    color: '#333',
  },


  fab: {
    position: "absolute",
    bottom: 20,
    right: 10,
    width: 62,
    height: 62,
    borderRadius: 31,
    bordershadowColor: colors.black,
    shadowOffset: { width: 5, height: 5 },
    shadowRadius: 10,
    shadowOpacity: 0.3,
    elevation: 5,
    backgroundColor: colors.accent,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 30,
    marginBottom: 20,
  },

  monthSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.cardBg,
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    elevation: 2,
  },

  monthText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.primary,
    textTransform: "capitalize",
  },
});
