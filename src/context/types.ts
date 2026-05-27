// src/context/types.ts
export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatarColor?: string;
}

export type ContactAction =
  | { type: 'LOAD_CONTACTS'; payload: Contact[] }
  | { type: 'ADD_CONTACT'; payload: Contact }
  | { type: 'UPDATE_CONTACT'; payload: Contact }
  | { type: 'DELETE_CONTACT'; payload: string };

export interface ContactState {
  contacts: Contact[];
  loading: boolean;
  error: string | null;
}