// src/utils/validation.ts
import { Contact } from '../context/types';

export interface ValidationResult {
  valid: boolean;
  errors: { [field: string]: string };
}

export const validateContact = (contact: Partial<Contact>, existing: Contact[] = []): ValidationResult => {
  const errors: { [field: string]: string } = {};

  if (!contact.name || contact.name.trim().length === 0) {
    errors.name = 'Name is required';
  }

  if (!contact.phone || contact.phone.trim().length === 0) {
    errors.phone = 'Phone number is required';
  } else if (!/^[+\d][\d\s\-()]{4,}$/.test(contact.phone)) {
    errors.phone = 'Invalid phone number format';
  }

  // Prevent duplicate phone numbers (skip current contact if editing)
  const duplicate = existing.some(
    c => c.phone === contact.phone && c.id !== contact.id
  );
  if (duplicate) {
    errors.phone = 'A contact with this phone number already exists';
  }

  return { valid: Object.keys(errors).length === 0, errors };
};