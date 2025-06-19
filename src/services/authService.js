import { setCurrentUser, getCurrentUser, getToken, removeCurrentUser } from '../utils/tokenService';

const BASE_URL = 'http://157.66.191.31:34530/back';

export async function signUp({ email, password, name }) {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  });
  if (!res.ok) throw new Error('Registration failed');
  const data = await res.json();
  setCurrentUser(JSON.stringify(data));
  return data;
}

export async function signIn({ email, password }) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  const data = await res.json();
  setCurrentUser(JSON.stringify(data));
  return data;
}

export { setCurrentUser, getCurrentUser, getToken, removeCurrentUser };
