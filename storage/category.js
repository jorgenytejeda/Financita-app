import AsyncStorage from '@react-native-async-storage/async-storage';

const CATEGORY_KEY = '@categories';
const INITIALIZED_KEY = '@categories_initialized';

// Categorías por defecto
const DEFAULT_CATEGORIES = [
  // Gastos
  { label: 'Comida', type: 'expense', icon: 'fast-food', color: '#e74c3c' },
  { label: 'Transporte', type: 'expense', icon: 'car', color: '#3498db' },
  { label: 'Entretenimiento', type: 'expense', icon: 'game-controller', color: '#9b59b6' },
  { label: 'Compras', type: 'expense', icon: 'cart', color: '#f39c12' },
  { label: 'Salud', type: 'expense', icon: 'medical', color: '#e67e22' },
  { label: 'Educación', type: 'expense', icon: 'school', color: '#16a085' },
  { label: 'Hogar', type: 'expense', icon: 'home', color: '#27ae60' },
  
  // Ingresos
  { label: 'Sueldo', type: 'income', icon: 'wallet', color: '#14b408' },
  { label: 'Freelance', type: 'income', icon: 'briefcase', color: '#1479e6' },
  { label: 'Inversiones', type: 'income', icon: 'trending-up', color: '#2ecc71' },
  { label: 'Bonos', type: 'income', icon: 'gift', color: '#f1c40f' },
];

// Inicializar categorías por defecto
export const initializeDefaultCategories = async () => {
  try {
    const initialized = await AsyncStorage.getItem(INITIALIZED_KEY);
    
    if (!initialized) {
      const categoriesWithIds = DEFAULT_CATEGORIES.map((cat, index) => ({
        id: `default_${index}_${Date.now()}`,
        ...cat,
      }));
      
      await AsyncStorage.setItem(CATEGORY_KEY, JSON.stringify(categoriesWithIds));
      await AsyncStorage.setItem(INITIALIZED_KEY, 'true');
      console.log('Categorías por defecto inicializadas');
    }
  } catch (error) {
    console.error('Error initializing default categories:', error);
  }
};

export const saveCategory = async (newCategory) => {
  try {
    const data = await AsyncStorage.getItem(CATEGORY_KEY);
    const categories = data ? JSON.parse(data) : [];

    // Validar si ya existe una categoría con el mismo nombre y tipo
    const duplicate = categories.find(
      (cat) => cat.label.toLowerCase() === newCategory.label.toLowerCase() && 
               cat.type === newCategory.type
    );

    if (duplicate) {
      throw new Error(`La categoría "${newCategory.label}" ya existe para ${newCategory.type === 'income' ? 'ingresos' : 'gastos'}.`);
    }

    const updated = [...categories, { id: Date.now().toString(), ...newCategory }];
    await AsyncStorage.setItem(CATEGORY_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving category:', error);
    throw error; // Re-lanzar el error para que el componente lo maneje
  }
};

export const getAllCategories = async () => {
  try {
    const data = await AsyncStorage.getItem(CATEGORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading categories:', error);
    return [];
  }
};

export const getCategoriesByType = async (type) => {
  const all = await getAllCategories();
  return all.filter((cat) => cat.type === type);
};

export const clearCategories = async () => {
  await AsyncStorage.removeItem(CATEGORY_KEY);
};
