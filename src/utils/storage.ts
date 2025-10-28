import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV();

// Basic set function
export const set = (key: string, value: any) => {
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    storage.set(key, value);
  } else if (typeof value === 'object' && value !== null) {
    storage.set(key, JSON.stringify(value));
  } else {
    storage.set(key, String(value));
  }
};

// Basic get function
export const get = (key: string): string | number | boolean | null => {
  // Try to get string, if possible parse as number or boolean
  const stringValue = storage.getString(key);
  if (stringValue !== undefined && stringValue !== null) {
    // Try boolean
    if (stringValue === 'true' || stringValue === 'false') {
      return stringValue === 'true';
    }
    // Try number
    const numValue = Number(stringValue);
    if (!isNaN(numValue) && stringValue.trim() !== '') {
      return numValue;
    }
    // Return as string
    return stringValue;
  }
  // Try get as number
  const numberValue = storage.getNumber(key);
  if (numberValue !== undefined && numberValue !== null) {
    return numberValue;
  }
  // Try boolean
  const boolValue = storage.getBoolean(key);
  if (boolValue !== undefined && boolValue !== null) {
    return boolValue;
  }
  return null;
};

// Remove function
export const remove = (key: string) => {
  storage.remove(key);
};

// Clear all function
export const clearAll = () => {
  storage.clearAll();
};

// Legacy function names for backward compatibility
export const saveData = set;
export const getData = get;
export const removeData = remove;
export const clearAllData = clearAll;
