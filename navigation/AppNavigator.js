import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AboutScreen from "../screens/AboutScreen";
import BudgetScreen from "../screens/BudgetScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import HistoryScreen from "../screens/HistoryScreen";
import TabNavigator from "./TabNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade_from_bottom", }}>


      <Stack.Screen name="Tabs" component={TabNavigator}/>

     <Stack.Screen name="Categories" component={CategoriesScreen}/>
     <Stack.Screen name="History" component={HistoryScreen}/>
     <Stack.Screen name="Budget" component={BudgetScreen}/>
     <Stack.Screen name="About" component={AboutScreen}/>

    </Stack.Navigator>
  );
}
