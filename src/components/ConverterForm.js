import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import {
  metersToFeet,
  feetToMeters,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  isValidNumber,
  formatResult,
} from '../utils/conversions';

const ConverterForm = () => {
  const [inputValue, setInputValue] = useState('');
  const [conversionType, setConversionType] = useState('metersToFeet');
  const [result, setResult] = useState('0.00');

  const conversionOptions = [
    { label: 'Meters → Feet', value: 'metersToFeet' },
    { label: 'Feet → Meters', value: 'feetToMeters' },
    { label: 'Celsius → Fahrenheit', value: 'celsiusToFahrenheit' },
    { label: 'Fahrenheit → Celsius', value: 'fahrenheitToCelsius' },
  ];

  const handleInputChange = (text) => {
    if (isValidNumber(text)) {
      setInputValue(text);
      calculateConversion(text, conversionType);
    }
  };

  const calculateConversion = (value, type) => {
    const numValue = parseFloat(value);
    
    if (isNaN(numValue) || value === '' || value === '-' || value === '.') {
      setResult('0.00');
      return;
    }

    let convertedValue;
    
    switch (type) {
      case 'metersToFeet':
        convertedValue = metersToFeet(numValue);
        break;
      case 'feetToMeters':
        convertedValue = feetToMeters(numValue);
        break;
      case 'celsiusToFahrenheit':
        convertedValue = celsiusToFahrenheit(numValue);
        break;
      case 'fahrenheitToCelsius':
        convertedValue = fahrenheitToCelsius(numValue);
        break;
      default:
        convertedValue = 0;
    }

    setResult(formatResult(convertedValue));
  };

  const handleConversionTypeChange = (type) => {
    setConversionType(type);
    calculateConversion(inputValue, type);
  };

  const handleClear = () => {
    setInputValue('');
    setResult('0.00');
  };

  const getUnitLabels = () => {
    switch (conversionType) {
      case 'metersToFeet':
        return { from: 'Meters', to: 'Feet' };
      case 'feetToMeters':
        return { from: 'Feet', to: 'Meters' };
      case 'celsiusToFahrenheit':
        return { from: '°C', to: '°F' };
      case 'fahrenheitToCelsius':
        return { from: '°F', to: '°C' };
      default:
        return { from: '', to: '' };
    }
  };

  const units = getUnitLabels();

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.label}>Select Conversion Type</Text>
        <View style={styles.buttonGroup}>
          {conversionOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.conversionButton,
                conversionType === option.value && styles.conversionButtonActive
              ]}
              onPress={() => handleConversionTypeChange(option.value)}
            >
              <Text style={[
                styles.conversionButtonText,
                conversionType === option.value && styles.conversionButtonTextActive
              ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Enter Value ({units.from})</Text>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={handleInputChange}
          keyboardType="numeric"
          placeholder={`Enter ${units.from.toLowerCase()}`}
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Result</Text>
        <View style={styles.resultBox}>
          <Text style={styles.resultValue}>{result}</Text>
          <Text style={styles.resultUnit}>{units.to}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearButtonText}>Clear</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 10,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  buttonGroup: {
    gap: 10,
  },
  conversionButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  conversionButtonActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  conversionButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  conversionButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: '#fff',
  },
  resultBox: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
  },
  resultValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  resultUnit: {
    fontSize: 18,
    color: '#fff',
    marginTop: 5,
  },
  clearButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ConverterForm;
