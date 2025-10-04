import validator from 'validator';
import { PropertyInput, LoginInput, RegisterInput } from '../types';

export const validateEmail = (email: string): boolean => {
  return validator.isEmail(email);
};

export const validatePassword = (password: string): boolean => {
  // Password must be at least 8 characters long
  return password.length >= 8;
};

export const validatePhone = (phone: string): boolean => {
  return validator.isMobilePhone(phone);
};

export const validatePropertyInput = (input: PropertyInput): string[] => {
  const errors: string[] = [];

  if (!input.title || input.title.trim().length < 5) {
    errors.push('Название должно содержать минимум 5 символов');
  }

  if (!input.description || input.description.trim().length < 20) {
    errors.push('Описание должно содержать минимум 20 символов');
  }

  if (!input.price || input.price <= 0) {
    errors.push('Цена должна быть больше 0');
  }

  if (!input.address || input.address.trim().length < 10) {
    errors.push('Адрес должен содержать минимум 10 символов');
  }

  if (!input.city || input.city.trim().length < 2) {
    errors.push('Город обязателен');
  }

  if (!input.state || input.state.trim().length < 2) {
    errors.push('Регион обязателен');
  }

  if (!input.zipCode || !validator.isPostalCode(input.zipCode, 'US')) {
    errors.push('Требуется действительный почтовый индекс');
  }

  if (input.bedrooms && input.bedrooms < 0) {
    errors.push('Bedrooms cannot be negative');
  }

  if (input.bathrooms && input.bathrooms < 0) {
    errors.push('Bathrooms cannot be negative');
  }

  if (input.area && input.area <= 0) {
    errors.push('Area must be greater than 0');
  }

  if (input.latitude && (input.latitude < -90 || input.latitude > 90)) {
    errors.push('Invalid latitude value');
  }

  if (input.longitude && (input.longitude < -180 || input.longitude > 180)) {
    errors.push('Invalid longitude value');
  }

  return errors;
};

export const validateLoginInput = (input: LoginInput): string[] => {
  const errors: string[] = [];

  if (!validateEmail(input.email)) {
    errors.push('Valid email is required');
  }

  if (!validatePassword(input.password)) {
    errors.push('Password must be at least 8 characters long');
  }

  return errors;
};

export const validateRegisterInput = (input: RegisterInput): string[] => {
  const errors: string[] = [];

  if (!validateEmail(input.email)) {
    errors.push('Valid email is required');
  }

  if (!validatePassword(input.password)) {
    errors.push('Password must be at least 8 characters long');
  }

  if (!input.firstName || input.firstName.trim().length < 2) {
    errors.push('First name must be at least 2 characters long');
  }

  if (!input.lastName || input.lastName.trim().length < 2) {
    errors.push('Last name must be at least 2 characters long');
  }

  if (input.phone && !validatePhone(input.phone)) {
    errors.push('Valid phone number is required');
  }

  return errors;
};

export const sanitizeInput = (input: string): string => {
  return validator.escape(input.trim());
};