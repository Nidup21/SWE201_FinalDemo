// src/context/ContactContext.tsx
import React, { createContext, useReducer, useEffect, useCallback, ReactNode } from 'react';
import { Contact, ContactAction, ContactState } from './types';
import { loadContacts, saveContacts } from '../storage/asyncStorage';

const initialState: ContactState = {
  contacts: [],
  loading: true,
  error: null,
};

function contactReducer(state: ContactState, action: ContactAction): ContactState {
  switch (action.type) {
    case 'LOAD_CONTACTS':
      return { ...state, contacts: action.payload, loading: false };
    case 'ADD_CONTACT':
      return { ...state, contacts: [...state.contacts, action.payload] };
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map(c =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case 'DELETE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.filter(c => c.id !== action.payload),
      };
    default:
      return state;
  }
}

export const ContactContext = createContext<{
  state: ContactState;
  addContact: (contact: Contact) => Promise<void>;
  updateContact: (contact: Contact) => Promise<void>;
  deleteContact: (id: string) => Promise<void>;
  refreshContacts: () => Promise<void>;
}>({
  state: initialState,
  addContact: async () => {},
  updateContact: async () => {},
  deleteContact: async () => {},
  refreshContacts: async () => {},
});

export const ContactProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  const refreshContacts = useCallback(async () => {
    try {
      dispatch({ type: 'LOAD_CONTACTS', payload: [] });
      const data = await loadContacts();
      dispatch({ type: 'LOAD_CONTACTS', payload: data });
    } catch (error) {
      console.error('Failed to load contacts:', error);
    }
  }, []);

  useEffect(() => {
    refreshContacts();
  }, [refreshContacts]);

  const addContact = useCallback(async (contact: Contact) => {
    dispatch({ type: 'ADD_CONTACT', payload: contact });
    const updated = [...state.contacts, contact];
    await saveContacts(updated);
  }, [state.contacts]);

  const updateContact = useCallback(async (contact: Contact) => {
    dispatch({ type: 'UPDATE_CONTACT', payload: contact });
    const updated = state.contacts.map(c =>
      c.id === contact.id ? contact : c
    );
    await saveContacts(updated);
  }, [state.contacts]);

  const deleteContact = useCallback(async (id: string) => {
    dispatch({ type: 'DELETE_CONTACT', payload: id });
    const updated = state.contacts.filter(c => c.id !== id);
    await saveContacts(updated);
  }, [state.contacts]);

  return (
    <ContactContext.Provider
      value={{ state, addContact, updateContact, deleteContact, refreshContacts }}>
      {children}
    </ContactContext.Provider>
  );
};