import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import colors from "../themes/Colors";

export default function MoreOption() {

const Nav= useNavigation();
  return (
    <SafeAreaProvider>
        <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
            <View style={styles.container}>
                <Text style={styles.title}>More Options</Text>
                <View style={styles.divisor}></View>
                <TouchableOpacity style={styles.bottoms} onPress={()=> Nav.navigate('Categories')}>
                    <Text style={styles.textBottom}>Añadir Categoria</Text>
                </TouchableOpacity>
                <View style={styles.divisor}></View>
                <TouchableOpacity style={styles.bottoms} onPress={()=> Nav.navigate('Budget')}>
                    <Text style={styles.textBottom}>Presupuesto</Text>   
                </TouchableOpacity>
                <View style={styles.divisor}></View>
                <TouchableOpacity style={styles.bottoms} onPress={()=> Nav.navigate('History')}>
                    <Text style={styles.textBottom}>Historial</Text>   
                </TouchableOpacity>
                <View style={styles.divisor}></View>
                <TouchableOpacity style={styles.bottoms} onPress={()=> Nav.navigate('About')}>
                    <Text style={styles.textBottom}>Acerca de</Text>   
                </TouchableOpacity>
            </View>
        </SafeAreaView>   
    </SafeAreaProvider> 
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 10 },
    bottoms: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.background,
    },
    divisor: {
        height: 1,
        backgroundColor: colors.income,
        marginVertical: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: colors.primary,
    },
    textBottom: {
        fontSize: 18,
        color: colors.primary,
    },
});