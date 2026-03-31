import { NavigationContainer } from "@react-navigation/native";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./navigation/AppNavigator";
import { initializeDefaultCategories } from "./storage/category";

export default function App() {
  useEffect(() => {
    // Inicializar categorías por defecto al cargar la app
    initializeDefaultCategories();
    
    // Importar y ejecutar corte mensual
    import("./storage/cuts").then(({ generateMonthlyCut }) => {
      generateMonthlyCut();
    });
  }, []);



  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <AppNavigator/>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}


