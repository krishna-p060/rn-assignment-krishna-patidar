# Unit Converter - React Native App

A simple unit converter for length and temperature.

## Features
- Meters ↔ Feet conversion
- Celsius ↔ Fahrenheit conversion
- Live conversion as you type
- Input validation

## How to Run

### Prerequisites
- Node.js installed
- Expo Go app on your phone

### Installation
```bash
npm install
```

### Start the App
```bash
npx expo start
```

Then scan the QR code with Expo Go app.

## Dependencies
- expo: ~52.0.0
- react-native: 0.76.5
- @react-native-picker/picker: 2.9.0

## Folder Structure
```
/src
  /components
    ConverterForm.js
  /screens
    Home.js
  /utils
    conversions.js
```

## Conversion Formulas
- Meters to Feet: `feet = meters × 3.28084`
- Feet to Meters: `meters = feet ÷ 3.28084`
- Celsius to Fahrenheit: `°F = (°C × 9/5) + 32`
- Fahrenheit to Celsius: `°C = (°F - 32) × 5/9`
