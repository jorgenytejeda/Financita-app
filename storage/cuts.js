import AsyncStorage from "@react-native-async-storage/async-storage";

const TRANSACTIONS_KEY = "@transactions";
const CUTS_KEY = "@monthlyCuts";
const LAST_CUT_DATE_KEY = "@lastCutDate";

// Verificar si hoy es día 1 del mes
const isFirstDayOfMonth = () => {
  const today = new Date();
  return today.getDate() === 1;
};

// Verificar si ya se ejecutó el corte hoy
const wasCutExecutedToday = async () => {
  const lastCutDate = await AsyncStorage.getItem(LAST_CUT_DATE_KEY);
  if (!lastCutDate) return false;
  
  const today = new Date();
  const lastCut = new Date(lastCutDate);
  
  return (
    today.getFullYear() === lastCut.getFullYear() &&
    today.getMonth() === lastCut.getMonth() &&
    today.getDate() === lastCut.getDate()
  );
};

export const generateMonthlyCut = async () => {
  // ✅ SOLO EJECUTAR EL DÍA 1 DEL MES
  if (!isFirstDayOfMonth()) {
    console.log("No es día 1 del mes. Corte no ejecutado.");
    return;
  }

  // ✅ VERIFICAR SI YA SE EJECUTÓ HOY
  if (await wasCutExecutedToday()) {
    console.log("El corte ya fue ejecutado hoy.");
    return;
  }

  const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);
  const transactions = data ? JSON.parse(data) : [];

  if (transactions.length === 0) return;

  const now = new Date();
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1);
  const lastMonthKey = `${lastMonthDate.getFullYear()}-${lastMonthDate.getMonth() + 1}`;

  // 🔥 FILTRAR SOLO EL MES ANTERIOR
  const lastMonthTransactions = transactions.filter(
    (t) => t.monthKey === lastMonthKey
  );

  if (lastMonthTransactions.length === 0) return;

  let totalIncome = 0;
  let totalExpense = 0;

  lastMonthTransactions.forEach((t) => {
    if (t.type === "income") totalIncome += t.amount;
    else totalExpense += t.amount;
  });

  const cut = {
    id: lastMonthKey,
    month: lastMonthDate.toLocaleString("es-ES", {
      month: "long",
      year: "numeric",
    }),
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactions: lastMonthTransactions,
    createdAt: new Date().toISOString(),
  };

  const existing = await AsyncStorage.getItem(CUTS_KEY);
  const cuts = existing ? JSON.parse(existing) : [];

  // evitar duplicados
  const exists = cuts.some((c) => c.id === lastMonthKey);
  if (exists) {
    console.log("El corte para este mes ya existe.");
    return;
  }

  await AsyncStorage.setItem(CUTS_KEY, JSON.stringify([...cuts, cut]));
  
  // ✅ GUARDAR LA FECHA DEL ÚLTIMO CORTE
  await AsyncStorage.setItem(LAST_CUT_DATE_KEY, new Date().toISOString());
  
  console.log(`Corte mensual generado para ${cut.month}`);
};

// Función para obtener todos los cortes
export const getMonthlyCuts = async () => {
  try {
    const data = await AsyncStorage.getItem(CUTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error getting monthly cuts:", e);
    return [];
  }
};

// Función para obtener un corte específico por ID
export const getCutById = async (cutId) => {
  try {
    const cuts = await getMonthlyCuts();
    return cuts.find((c) => c.id === cutId);
  } catch (e) {
    console.error("Error getting cut by ID:", e);
    return null;
  }
};
