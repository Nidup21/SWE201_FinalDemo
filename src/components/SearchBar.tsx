// src/components/SearchBar.tsx
import React from 'react';
import { Searchbar } from 'react-native-paper';
import { StyleSheet } from 'react-native';

interface CustomSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const CustomSearchBar: React.FC<CustomSearchBarProps> = ({ value, onChangeText }) => (
  <Searchbar
    placeholder="Search contacts..."
    onChangeText={onChangeText}
    value={value}
    style={styles.searchbar}
    inputStyle={styles.input}
  />
);

const styles = StyleSheet.create({
  searchbar: {
    margin: 16,
    marginBottom: 8,
    elevation: 2,
    borderRadius: 28,
  },
  input: {
    fontSize: 16,
  },
});