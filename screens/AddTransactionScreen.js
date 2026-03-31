import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "../components/CategoryCard";
import LaFecha from "../components/FechaM";
import SegmentedSwitch from "../components/SegmentedSwitch";
import { getCategoriesByType } from "../storage/category";
import { saveTransaction } from "../storage/transaction";
import colors from "../themes/Colors";


export default function AddTransactionScreen({ route, navigation }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [mode, setMode] = useState("expense");
  const [categories, setCategories] = useState([]);
  const [categoriesI, setCategoriesI] = useState([]);

  
  useEffect(() => {
    loadCategories();
  }, [mode]); // 👈 se ejecuta cuando cambias el slider

  const loadCategories = async () => {
    const data = await getCategoriesByType(
      mode === "income" ? "income" : "expense"
    );
    setCategories(data);
  };



  const validateDate = (dateString) => {
    if (!dateString) return true; // Fecha opcional
    
    // Validar formato DD/MM/YYYY
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = dateString.match(regex);
    
    if (!match) return false;
    
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);
    
    // Validar rangos
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    if (year < 1900 || year > 2100) return false;
    
    // Validar fecha real
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && 
           date.getMonth() === month - 1 && 
           date.getDate() === day;
  };

  const handleSave = async () => {

    if (!amount || !category) {
      Alert.alert("Error", "Debes llenar los campos obligatorios (Monto y Categoría).");
      return;
    }

    // Validar que el monto sea un número válido
    if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert("Error", "El monto debe ser un número válido mayor a 0.");
      return;
    }

    // Validar fecha si se ingresó
    if (date && !validateDate(date)) {
      Alert.alert("Error", "Formato de fecha inválido. Use DD/MM/YYYY (ej: 25/03/2026).");
      return;
    }

    try {
      // Convertir fecha DD/MM/YYYY a ISO si existe, sino usar fecha actual
      let isoDate;
      if (date) {
        const [day, month, year] = date.split('/');
        isoDate = new Date(year, month - 1, day).toISOString();
      } else {
        isoDate = new Date().toISOString();
      }

      await saveTransaction({
        amount: parseFloat(amount),
        category,
        notes,
        type: mode,
        date: isoDate,
      });
      
      // Mostrar mensaje de éxito
      Alert.alert("Éxito", "Transacción guardada correctamente.");
      
      // Limpiar campos del formulario
      setAmount("");
      setCategory("");
      setNotes("");
      setDate("");
      setSelectedCategory(null);
      
    } catch (e) {
      Alert.alert("Error", "Ocurrió un error al guardar la transacción.");
      console.error(e);
      return;
    }

  };
  
  useEffect(() => {
    const fetchCategories = async () => {
      const gastos = await getCategoriesByType("expense");
      const ingresos = await getCategoriesByType("income");

      setCategories(gastos);
      setCategoriesI(ingresos);
    };

    fetchCategories();
  }, []);
  
  return (
   
    <SafeAreaProvider>
      <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}>

      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.container}>
    
        <SegmentedSwitch value={mode} onChange={setMode} />
          

        <Text style={styles.title}>{mode === 'expense' ? 'Agregar Gasto' : 'Agregar Ingreso'}</Text>
     
        <Text style={styles.text}>Monto</Text>
        <TextInput
          style={styles.input}
          placeholder="0.00"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.text}> Categorias</Text>
        
    {mode === 'expense' ? (
    <View>
      <View style={styles.grid}>
        {categories.map((cat) => (
          <CategoryCard
            key={cat.label}
            label={cat.label}
            icon={cat.icon}
            selected={selectedCategory === cat.label}
            onPress={() => {setSelectedCategory(cat.label);
              setCategory(cat.label);}
            }
          />
        ))}
      </View>
      {selectedCategory && (
        <Text style={styles.selected}>
          Categoría seleccionada: {selectedCategory}
        </Text>
      )}
    </View>
      ) : (
      <View>
        <View style={styles.grid}>
          {categoriesI.map((cat) => (
            <CategoryCard
              key={cat.label}
              label={cat.label}
              icon={cat.icon}
              selected={selectedCategory === cat.label}
              onPress={() => {
                setSelectedCategory(cat.label);
                setCategory(cat.label);
              }}
            />
          ))}
          </View>
          {selectedCategory && (
          <Text style={styles.selected}>
            Categoría seleccionada: {selectedCategory}
          </Text>
          )}
        </View>
        )}

      

        <Text style={styles.text}>Fecha</Text>
        <LaFecha/>
       {/*  <TextInput
          style={styles.input}
          placeholder="01/01/2020"
          value={date}
          onChangeText={setDate}
        /> */}

        <Text style={styles.text}>Notas</Text>
        <TextInput
          style={styles.input}
          placeholder="Notas"
          value={notes}
          onChangeText={setNotes}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Guardar</Text>
        </TouchableOpacity>
  
        


      </ScrollView>
    </SafeAreaView>
    </KeyboardAvoidingView>
    </SafeAreaProvider>
    
    
    
  );
}

const styles = StyleSheet.create({
  container: { padding:10, flex: 1, edges: ['top'], backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, marginTop: 25, textAlign: "center", color: colors.primary },
  input: {
    backgroundColor: colors.cardBg,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    height: 60,
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.textLight,
    borderWidth: 1,
    borderColor: colors.gray,
    padding: 10,
    borderRadius: 5,
  },
  
  saveButton: {
    backgroundColor: colors.success,
    padding: 16,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 70, 
  },
  saveText: { color: colors.background, textAlign: "center", fontSize: 18 },

  text: {
    fontSize: 18,
    color: colors.primary,
    marginBottom: 8,
  },
  grid: { flexDirection: "row", flexWrap: "wrap" },
    selected: { marginTop: 20, fontSize: 18, color: colors.success, fontWeight: "600" },
});
