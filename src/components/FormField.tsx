// src/components/FormField.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  placeholder?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  value,
  onChangeText,
  error,
  keyboardType = 'default',
  placeholder,
}) => (
  <View style={styles.container}>
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      mode="outlined"
      error={!!error}
      keyboardType={keyboardType}
      placeholder={placeholder}
      style={styles.input}
    />
    {error ? <HelperText type="error" visible={!!error}>{error}</HelperText> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
  },
});