import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveUserData = async (data) => {
  try {
    await AsyncStorage.setItem('userData', JSON.stringify(data));
  } catch (e) {
    console.error('Save error:', e);
  }
};

export const loadUserData = async () => {
  try {
    const json = await AsyncStorage.getItem('userData');
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.error('Load error:', e);
    return null;
  }
};

export const clearUserData = async () => {
  try {
    await AsyncStorage.removeItem('userData');
  } catch (e) {
    console.error('Clear error:', e);
  }
};
