import AsyncStorage from "@react-native-async-storage/async-storage";

const EXPENSES_KEY = "transactions_expense";
const INCOME_KEY = "transactions_income";
const MONTHLY_KEY = "@transactions"; // Para guardar todo junto con monthKey

// Utilidad para obtener la clave por tipo
const getKey = (type) => (type === "income" ? INCOME_KEY : EXPENSES_KEY);

// 🔄 Guardar nueva transacción
export const saveTransaction = async (transaction) => {
  try {
    // El tipo viene dentro del objeto transaction
    const type = transaction.type || "expense";
    const key = getKey(type);
    const stored = await AsyncStorage.getItem(key);
    const parsed = stored ? JSON.parse(stored) : [];
    
    // Crear fecha desde la transacción
    const date = new Date(transaction.date);
    const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;

    const newTransaction = {
      ...transaction,
      id: Date.now(),
      type,
      monthKey,
    };

    // Obtener transacciones mensuales existentes
    const monthlyData = await AsyncStorage.getItem(MONTHLY_KEY);
    const monthlyTransactions = monthlyData ? JSON.parse(monthlyData) : [];
    
    // Agregar nueva transacción
    await AsyncStorage.setItem(MONTHLY_KEY, JSON.stringify([...monthlyTransactions, newTransaction]));

    parsed.push(newTransaction);
    await AsyncStorage.setItem(key, JSON.stringify(parsed));
  } catch (e) {
    console.error("Error saving transaction:", e);
  }
};



export const getCurrentMonthTransactions = async () => {
  const data = await AsyncStorage.getItem("@transactions");
  const transactions = data ? JSON.parse(data) : [];

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${now.getMonth() + 1}`;

  return transactions.filter((t) => t.monthKey === currentMonth);
};

// 📥 Obtener todas
export const getTransactions = async () => {
  try {
    const [expenses, incomes] = await Promise.all([
      AsyncStorage.getItem(EXPENSES_KEY),
      AsyncStorage.getItem(INCOME_KEY),
    ]);
    return {
      expenses: expenses ? JSON.parse(expenses) : [],
      incomes: incomes ? JSON.parse(incomes) : [],
    };
  } catch (e) {
    console.error("Error getting transactions:", e);
    return { expenses: [], incomes: [] };
  }
};

// 📤 Obtener solo gastos
export const getExpenses = async () => {
  try {
    const stored = await AsyncStorage.getItem(EXPENSES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Error getting expenses:", e);
    return [];
  }
};

// 💰 Obtener solo ingresos
export const getIncomes = async () => {
  try {
    const stored = await AsyncStorage.getItem(INCOME_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Error getting incomes:", e);
    return [];
  }
};

// 📅 Filtrar por mes
export const getTransactionsByMonth = async (type, year, month) => {
  const list = type === "income" ? await getIncomes() : await getExpenses();
  return list.filter((t) => {
    const d = new Date(t.date);
    return d.getFullYear() === year && d.getMonth() + 1 === month;
  });
};

// 🏷️ Filtrar por categoría
export const getTransactionsByCategory = async (type, category) => {
  const list = type === "income" ? await getIncomes() : await getExpenses();
  return list.filter((t) => t.category === category);
};

// 🧼 Limpiar todo
export const clearAllTransactions = async () => {
  try {
    await AsyncStorage.multiRemove([EXPENSES_KEY, INCOME_KEY]);
  } catch (e) {
    console.error("Error clearing transactions:", e);
  }
};

// ✏️ Editar por ID
export const updateTransaction = async (id, updatedData, type = "expense") => {
  try {
    const key = getKey(type);
    const stored = await AsyncStorage.getItem(key);
    const list = stored ? JSON.parse(stored) : [];

    const updatedList = list.map((t) =>
      t.id === id ? { ...t, ...updatedData } : t
    );

    await AsyncStorage.setItem(key, JSON.stringify(updatedList));
  } catch (e) {
    console.error("Error updating transaction:", e);
  }
};

// ❌ Eliminar por ID
export const deleteTransaction = async (id, type = "expense") => {
  try {
    const key = getKey(type);
    const stored = await AsyncStorage.getItem(key);
    const list = stored ? JSON.parse(stored) : [];

    const filteredList = list.filter((t) => t.id !== id);

    await AsyncStorage.setItem(key, JSON.stringify(filteredList));
  } catch (e) {
    console.error("Error deleting transaction:", e);
  }
};
