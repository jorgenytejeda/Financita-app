import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View } from "react-native";
import AddTransactionScreen from "../screens/AddTransactionScreen";
import HomeScreen from "../screens/HomeScreen";
import MoreOption from "../screens/MoreOption";
import colors from "../themes/Colors";


const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <View style={{ flex: 1 }}>
      
    <Tab.Navigator  screenOptions={{ animation: "fade",
      headerShown: false,
      tabBarStyle: { backgroundColor: colors.background, height: 85, position: "absolute", borderTopWidth: 0, elevation: 5,
         bottom: 5, justifyContent: 'center', },
      tabBarActiveTintColor: colors.accent,

    }}>

      <Tab.Screen name="Home" component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen name="Add" component={AddTransactionScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen name="More" component={MoreOption}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
     
    </View>
  );
}
