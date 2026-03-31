// components/SegmentedSwitch.js
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../themes/Colors';

export default function SegmentedSwitch({ value, onChange }) {
  const translateX = useRef(new Animated.Value(value === 'expense' ? 0 : 1)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: value === 'expense' ? 0 : 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const sliderPosition = translateX.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '50%'],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.slider, { left: sliderPosition }]} />
      <TouchableOpacity
        style={styles.option}
        onPress={() => onChange('expense')}
      >
        <Text style={value === 'expense' ? styles.selectedText : styles.unselectedText}>
          Gasto
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.option}
        onPress={() => onChange('income')}
      >
        <Text style={value === 'income' ? styles.selectedText : styles.unselectedText}>
          Ingreso
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    width: '100%',
    backgroundColor: colors.background,
    borderRadius: 25,
    flexDirection: 'row',
    position: 'relative',
    marginVertical: 20,
  },
  option: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  unselectedText: {
    color: '#333',
  },
  slider: {
   position: 'absolute',
    height: '100%',
    width: '50%',
    backgroundColor: colors.income, // verde
    borderRadius: 25,
    zIndex: 0,
  },
});
