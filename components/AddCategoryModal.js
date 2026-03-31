// components/AddCategoryModal.js
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { saveCategory } from '../storage/category';
import colors from '../themes/Colors';
import Toast from './Toast';


const icons = ['home', 'car', 'cart', 'fast-food', 'gift', 'wallet', 'briefcase'];
const colores = ['#14b408', '#1479e6', '#f3d112ff', '#e74c3c', '#8e44ad',
   '#16a085', '#db6f27ff', '#2c3e50', '#7f8c8d', '#020202ff', '#d35400ff'];

export default function AddCategoryModal({ visible, onClose, onSaved }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [icon, setIcon] = useState('home');
  const [selectedColor, setSelectedColor] = useState('#14b408');
  const [showToast, setShowToast] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      alert('Por favor ingresa un nombre para la categoría');
      return;
    }

    try {
        await saveCategory({
            label: name,
            type: type,
            icon: icon,
            color: selectedColor,
        });
        
        // Mostrar toast de éxito
        setShowToast(true);
        
        // Limpiar campos después de guardar
        setName('');
        setType('expense');
        setIcon('home');
        setSelectedColor('#14b408');
        
        // Esperar a que el toast desaparezca antes de cerrar
        setTimeout(() => {
          onSaved?.();
          onClose();
        }, 2000);
    } catch (err) {
        alert(err.message); // Muestra si es duplicada
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Toast 
          visible={showToast} 
          message="¡Categoría creada con éxito!" 
          onHide={() => setShowToast(false)}
        />
        <View style={styles.container}>
          <Text style={styles.title}>Nueva Categoría</Text>
          <TextInput
            placeholder="Nombre"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <View style={styles.typeRow}>
            <TouchableOpacity onPress={() => setType('expense')} style={[styles.typeBtn, type === 'expense' && styles.selected]}>
              <Text style={styles.typeText}>Gasto</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setType('income')} style={[styles.typeBtn, type === 'income' && styles.selected]}>
              <Text style={styles.typeText}>Ingreso</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divisor}></View>

          <Text style={styles.label}>Selecciona un ícono:</Text>
          <FlatList
            data={icons}
            horizontal
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => setIcon(item)} style={styles.iconBox}>
                <Ionicons
                  name={item}
                  size={28}
                  color={item === icon ? colors.success : colors.grisLight}
                />
              </TouchableOpacity>
            )}
          />

          <View style={styles.divisor}></View>
          <Text style={styles.label}>Selecciona un color:</Text>

          <View style={styles.colorRow}>
            {colores.map((clr) => (
                <TouchableOpacity
                    key={clr}
                    onPress={() => setSelectedColor(clr)}
                    style={[  styles.colorCircle, { backgroundColor: clr, width: 32, height: 32, borderRadius: 16 }]}
                />
            ))}
            </View>

          <View style={styles.divisor}></View>

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>Guardar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancel}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  container: { backgroundColor: colors.cardBg, padding: 20, width: '90%', borderRadius: 12 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 10, padding: 6 },
  typeRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 12 },
  typeBtn: { padding: 10, borderRadius: 8, backgroundColor: colors.grisLight },
  selected: { backgroundColor: colors.success },
  typeText: { fontWeight: 'bold', color: colors.textDark },
  label: { marginVertical: 10 },
  iconBox: { marginHorizontal: 6, flexDirection: "row", flexWrap: "wrap" },
  saveBtn: { backgroundColor: colors.success, padding: 12, borderRadius: 10, marginTop: 10 },
  saveText: { color: colors.cardBg, textAlign: 'center', fontWeight: 'bold' },
  cancel: { marginTop: 10, textAlign: 'center', color: colors.danger },
  colorRow: {
  flexDirection: "row", marginVertical: 10, gap: 10, flexWrap: "wrap"
  },
  colorCircle: { width: 32, height: 32, borderRadius: 16,
  },
  divisor: { height: 1, backgroundColor: colors.black, marginVertical: 10},

});
