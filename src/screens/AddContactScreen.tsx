// src/screens/AddContactScreen.tsx
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { useContacts } from '../hooks/useContacts';
import { FormField } from '../components/FormField';
import { validateContact } from '../utils/validation';
import { Contact } from '../context/types';

export const AddContactScreen = ({ navigation }: any) => {
  const { state, addContact } = useContacts();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const { valid, errors } = validateContact({ name, phone }, state.contacts);
    setErrors(errors);
    if (!valid) return;

    setSaving(true);
    const newContact: Contact = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
    };
    await addContact(newContact);
    setSaving(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Add Contact" />
      </Appbar.Header>
      <View style={styles.form}>
        <FormField
          label="Name *"
          value={name}
          onChangeText={setName}
          error={errors.name}
          placeholder="John Doe"
        />
        <FormField
          label="Phone *"
          value={phone}
          onChangeText={setPhone}
          error={errors.phone}
          keyboardType="phone-pad"
          placeholder="+1 234 567 890"
        />
        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="john@example.com"
        />
        <Button
          mode="contained"
          onPress={handleSave}
          loading={saving}
          disabled={saving}
          style={styles.saveButton}>
          Save Contact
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