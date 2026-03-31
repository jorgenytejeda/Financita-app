import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../themes/Colors";

export default function CategoryCard({ label, icon, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.card,
        selected ? styles.selectedCard : null,
      ]}
    >
      <Ionicons
        name={icon}
        size={26}
        color={selected ? colors.accent : colors.black}
      />

      <Text
        style={[
          styles.label,
          selected ? styles.selectedText : null,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    height: 110,
    backgroundColor: colors.background,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    margin: 2,
    borderWidth: 2,
    borderColor: "transparent",
    elevation: 2,
  },

  selectedCard: {
    borderColor: colors.accent,
    backgroundColor: colors.background,
  },

  label: {
    marginTop: 6,
    fontSize: 14,
    color: colors.black,
    fontWeight: "600",
  },

  selectedText: {
    color: colors.accent,
  },
});
