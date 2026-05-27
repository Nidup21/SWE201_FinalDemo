// src/screens/ContactDetailScreen.tsx
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar, Card, Text, Button, Divider } from 'react-native-paper';
import { useContacts } from '../hooks/useContacts';
import { AvatarInitials } from '../components/AvatarInitials';

export const ContactDetailScreen = ({ route, navigation }: any) => {
  const { state } = useContacts();
  const contact = state.contacts.find(c => c.id === route.params.contactId);

  if (!contact) {
    return (
      <View style={styles.container}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title="Contact Not Found" />
        </Appbar.Header>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Details" />
        <Appbar.Action
          icon="pencil"
          onPress={() => navigation.navigate('EditContact', { contactId: contact.id })}
        />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <AvatarInitials
            name={contact.name}
            size={96}
            backgroundColor={contact.avatarColor}
          />
          <Text variant="headlineSmall" style={styles.name}>
            {contact.name}
          </Text>
        </View>

        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.row}>
              <Text variant="labelLarge">Phone</Text>
              <Text variant="bodyLarge">{contact.phone}</Text>
            </View>
            <Divider style={styles.divider} />
            <View style={styles.row}>
              <Text variant="labelLarge">Email</Text>
              <Text variant="bodyLarge">{contact.email || '—'}</Text>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F6F6' },
  content: { padding: 16, alignItems: 'center' },
  avatarSection: { alignItems: 'center', marginVertical: 24 },
  name: { marginTop: 16, fontWeight: '600' },
  card: { width: '100%', borderRadius: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  divider: { marginVertical: 4 },
});