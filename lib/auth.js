import { apiRequest } from './api';
import { decodeJWT } from './jwt';

export async function login(email, password) {
  const res = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem('token', res.access_token);
  const decoded = decodeJWT(res.access_token);
  localStorage.setItem('user', JSON.stringify(decoded));  // Cache decoded user
  return decoded;
}

export function getUser() {
  if (typeof window === 'undefined') return null;

  try {
    const raw = localStorage.getItem('user');

    if (!raw || raw === 'undefined') {
      return null;
    }

    return JSON.parse(raw);
  } catch (err) {
    console.error('Invalid user JSON in storage');
    localStorage.removeItem('user');
    return null;
  }
}

export function isLoggedIn() {
  return !!getUser();
}

export function logout() {
  if (typeof window === 'undefined') return;

  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  window.location.href = '/login';
}
