// src/components/ContactCard.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { Contact } from '../context/types';
import { AvatarInitials } from './AvatarInitials';

interface ContactCardProps {
  contact: Contact;
  onPress: () => void;
  onDelete: () => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({ contact, onPress, onDelete }) => (
  <Card style={styles.card} onPress={onPress}>
    <Card.Content style={styles.content}>
      <AvatarInitials name={contact.name} size={48} backgroundColor={contact.avatarColor} />
      <View style={styles.info}>
        <Text variant="titleMedium" style={styles.name}>
          {contact.name}
        </Text>
        <Text variant="bodyMedium" style={styles.phone}>
          {contact.phone}
        </Text>
      </View>
      <IconButton
        icon="delete-outline"
        iconColor="#B00020"
        size={24}
        onPress={onDelete}
        style={styles.deleteButton}
      />
    </Card.Content>
  </Card>
);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  info: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontWeight: '600',
  },
  phone: {
    opacity: 0.7,
    marginTop: 2,
  },
  deleteButton: {
    margin: 0,
  },
});