// src/screens/HomeScreen.tsx
import React, { useState, useMemo, useCallback } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { FAB, Dialog, Portal, Button, Text, Snackbar } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { useContacts } from '../hooks/useContacts';
import { ContactCard } from '../components/ContactCard';
import { CustomSearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';
import { Contact } from '../context/types';

export const HomeScreen = ({ navigation }: any) => {
  const { state, deleteContact, refreshContacts } = useContacts();
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);
  const [snackbar, setSnackbar] = useState('');

  useFocusEffect(
    useCallback(() => {
      refreshContacts();
    }, [refreshContacts])
  );

  const sortedAndFiltered = useMemo(() => {
    return [...state.contacts]
      .filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [state.contacts, search]);

  const handleDelete = async () => {
    if (deleteTarget) {
      await deleteContact(deleteTarget.id);
      setSnackbar(`${deleteTarget.name} deleted`);
      setDeleteTarget(null);
    }
  };

  const renderItem = ({ item }: { item: Contact }) => (
    <ContactCard
      contact={item}
      onPress={() => navigation.navigate('ContactDetail', { contactId: item.id })}
      onDelete={() => setDeleteTarget(item)}
    />
  );

  return (
    <View style={styles.container}>
      {state.contacts.length === 0 && !search ? (
        <EmptyState onAdd={() => navigation.navigate('AddContact')} />
      ) : (
        <>
          <CustomSearchBar value={search} onChangeText={setSearch} />
          <FlatList
            data={sortedAndFiltered}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 80 }}
            ListEmptyComponent={
              <View style={styles.emptySearch}>
                <Text variant="bodyLarge">No contacts match your search.</Text>
              </View>
            }
          />
        </>
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddContact')}
      />

      <Portal>
        <Dialog visible={!!deleteTarget} onDismiss={() => setDeleteTarget(null)}>
          <Dialog.Title>Delete Contact</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to delete {deleteTarget?.name}?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteTarget(null)}>Cancel</Button>
            <Button textColor="#B00020" onPress={handleDelete}>Delete</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Snackbar
        visible={!!snackbar}
        onDismiss={() => setSnackbar('')}
        duration={3000}
        action={{ label: 'OK', onPress: () => setSnackbar('') }}>
        {snackbar}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F6F6' },
  fab: { position: 'absolute', right: 16, bottom: 16 },
  emptySearch: { alignItems: 'center', marginTop: 48 },
});