// src/storage/asyncStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Contact } from '../context/types';

const CONTACTS_KEY = '@phone_contact_manager_contacts';

export const loadContacts = async (): Promise<Contact[]> => {
  try {
    const json = await AsyncStorage.getItem(CONTACTS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error loading contacts:', error);
    return [];
  }
};

export const saveContacts = async (contacts: Contact[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
  } catch (error) {
    console.error('Error saving contacts:', error);
  }
};