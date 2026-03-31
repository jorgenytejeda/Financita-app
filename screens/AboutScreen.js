import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import colors from "../themes/Colors";

    

export default function AboutScreen() {
  const navigation = useNavigation();
  return (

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
    <Text style={styles.title}>Acerca de</Text>
    </View>
  <Text style={styles.title}>Financita</Text>
  <Text style={styles.version}>Versión 1.0.0</Text>

  <Text style={styles.section}>Sobre la app</Text>
  <Text style={styles.text}>
    Financita te ayuda a gestionar tus ingresos y gastos de forma sencilla.
  </Text>

  <Text style={styles.section}>Funcionalidades</Text>
  <Text style={styles.text}>• Registro de ingresos y gastos</Text>
  <Text style={styles.text}>• Categorías personalizadas</Text>
  <Text style={styles.text}>• Cortes mensuales</Text>

  <Text style={styles.section}>Desarrollador</Text>
  <Text style={styles.text}>Edwin Tejeda</Text>

  <Text style={styles.section}>Privacidad</Text>
  <Text style={styles.text}>
    Tus datos se almacenan solo en tu dispositivo.
  </Text>

  <Text style={styles.section}>Contacto</Text>
  <Text style={styles.text}>soporte@financita.app</Text>
</ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 20, marginTop: 30 },
  title: { fontSize: 28, fontWeight: "bold", color: colors.primary, marginBottom: 10 },
  version: { fontSize: 16, color: colors.textSecondary, marginBottom: 20 },
  section: { fontSize: 20, fontWeight: "bold", color: colors.primary, marginTop: 20, marginBottom: 10 },
  text: { fontSize: 16, color: colors.textPrimary, marginBottom: 10 },
    row: { flexDirection: "row", alignItems: "center" },
    title: { fontSize: 24, fontWeight: "bold", marginLeft: 20, color: colors.primary, marginTop: 20 },


});