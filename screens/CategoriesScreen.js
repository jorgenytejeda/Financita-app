import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AddCategoryModal from "../components/AddCategoryModal";
import { getAllCategories } from "../storage/category";
import colors from "../themes/Colors";

export default function CategoriesScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [categories, setCategories] = useState([]);

  const navigation = useNavigation();

  const loadCategories = async () => {
    const allCategories = await getAllCategories();
    setCategories(allCategories);
  };

  useFocusEffect(
    useCallback(() => {
      loadCategories();
    }, [])
  );
  return (
    <SafeAreaProvider> 
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}> 
    <View style={styles.container}>

      <View style={styles.row}>
        <TouchableOpacity
          onPress={() =>
          navigation.navigate("Tabs", { screen: "More" })}
        >
        <Ionicons
          name="return-down-back"
          size={32}
          color={colors.black}
          style={{ marginTop: 8, backgroundColor: colors.success, borderRadius: 10, padding: 4 }}
        />
        </TouchableOpacity>

        <Text style={styles.title}>Categorías</Text>
      </View>
      

      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addText}>Agregar Categoría</Text>
      </TouchableOpacity>

      <AddCategoryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSaved={() => {
          loadCategories();
        }}
      />
      <View style={styles.divisor}></View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Ionicons name={item.icon} size={24} color={item.color} />
            <Text style={styles.cat}> {item.label}</Text>
            <Text style={[styles.badge, item.type === 'income' ? styles.incomeBadge : styles.expenseBadge]}>
              {item.type === 'income' ? 'Ingreso' : 'Gasto'}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay categorías creadas</Text>
        }
      />
    </View>
    </SafeAreaView> 
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 8 },
  title: { fontSize: 24, fontWeight: "bold", marginLeft: 80, color: colors.primary },
  addButton: {
    backgroundColor: "#16a34a",
    padding: 14,
    borderRadius: 10,
  },
  addText: { color: colors.background, textAlign: "center", fontSize: 16, fontWeight: "bold" },
  item: { 
    backgroundColor: colors.cardBg, 
    padding: 16, 
    marginTop: 0,  
    borderRadius: 12,
    marginBottom: 16, 
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  cat: { fontSize: 16, fontWeight: "600", flex: 1, marginLeft: 8 },
  divisor: { height: 1, backgroundColor: colors.black, marginVertical: 10},
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: "bold",
  },
  incomeBadge: {
    backgroundColor: colors.income,
    color: colors.background,
  },
  expenseBadge: {
    backgroundColor: colors.expense,
    color: colors.background,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: colors.textLight,
    marginTop: 20,
  },
});
