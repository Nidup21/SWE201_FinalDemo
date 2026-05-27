// src/screens/EditContactScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { useContacts } from '../hooks/useContacts';
import { FormField } from '../components/FormField';
import { validateContact } from '../utils/validation';
import { Contact } from '../context/types';

export const EditContactScreen = ({ route, navigation }: any) => {
  const { state, updateContact } = useContacts();
  const contactId = route.params.contactId;
  const contact = state.contacts.find(c => c.id === contactId);

  const [name, setName] = useState(contact?.name || '');
  const [phone, setPhone] = useState(contact?.phone || '');
  const [email, setEmail] = useState(contact?.email || '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!contact) navigation.goBack();
  }, [contact, navigation]);

  const handleSave = async () => {
    const { valid, errors } = validateContact(
      { id: contactId, name, phone },
      state.contacts
    );
    setErrors(errors);
    if (!valid || !contact) return;

    setSaving(true);
    const updated: Contact = {
      ...contact,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
    };
    await updateContact(updated);
    setSaving(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Edit Contact" />
      </Appbar.Header>
      <View style={styles.form}>
        <FormField label="Name *" value={name} onChangeText={setName} error={errors.name} />
        <FormField label="Phone *" value={phone} onChangeText={setPhone} error={errors.phone} keyboardType="phone-pad" />
        <FormField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Button
          mode="contained"
          onPress={handleSave}
          loading={saving}
          disabled={saving}
          style={styles.saveButton}>
          Update Contact
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F6F6' },
  form: { padding: 16 },
  saveButton: { marginTop: 24 },
});