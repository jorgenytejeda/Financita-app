import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import colors from '../themes/Colors';

export default function LaFecha() {
  const [date, setDate] = useState(new Date()); // fecha actual por defecto
  const [show, setShow] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios'); // en Android se cierra solo
    setDate(currentDate);
  };

  return (
    <View>
      <Text style={styles.text}>Fecha</Text>

      {/* Input falso (botón) */}
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShow(true)}
      >
        <Text>
          {date.toLocaleDateString()}
        </Text>
      </TouchableOpacity>

      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
    </View>
  );
}

const styles = {
  input: {
    borderWidth: 1,
    borderColor: colors.gray,
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
    backgroundColor: colors.cardBg,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
  },

};