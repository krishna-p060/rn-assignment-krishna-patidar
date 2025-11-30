export const metersToFeet = (meters) => {
  return meters * 3.28084;
};

export const feetToMeters = (feet) => {
  return feet / 3.28084;
};

export const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9/5) + 32;
};

export const fahrenheitToCelsius = (fahrenheit) => {
  return (fahrenheit - 32) * 5/9;
};

export const isValidNumber = (value) => {
  if (value === '' || value === '-' || value === '.') return true;
  const regex = /^-?\d*\.?\d*$/;
  return regex.test(value);
};

export const formatResult = (num) => {
  if (isNaN(num)) return '0.00';
  return num.toFixed(2);
};
