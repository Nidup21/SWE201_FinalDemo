// src/components/EmptyState.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';

interface EmptyStateProps {
  onAdd: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onAdd }) => (
  <View style={styles.container}>
    <Text variant="headlineSmall" style={styles.title}>
      No Contacts Yet
    </Text>
    <Text variant="bodyMedium" style={styles.subtitle}>
      Tap the button below to add your first contact.
    </Text>
    <Button mode="contained" onPress={onAdd} style={styles.button}>
      Add Contact
    </Button>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 24,
    textAlign: 'center',
    opacity: 0.7,
  },
  button: {
    marginTop: 16,
  },
});