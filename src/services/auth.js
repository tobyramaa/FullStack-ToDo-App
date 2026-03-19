// services/auth.js — Mock authentication service

const MOCK_USERS = [
  { email: "user@example.com", password: "password123", name: "Alex Johnson" },
  { email: "demo@test.com", password: "demo123", name: "Sam Demo" },
];

const TOKEN_KEY = "todo_token";
const SESSION_DURATION = 3600000; // 1 hour

export const generateToken = (user) => {
  const payload = {
    email: user.email,
    name: user.name,
    exp: Date.now() + SESSION_DURATION,
  };
  return btoa(JSON.stringify(payload));
};

export const parseToken = (token) => {
  try {
    const payload = JSON.parse(atob(token));
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
};

export const login = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        const token = generateToken(user);
        localStorage.setItem(TOKEN_KEY, token);
        resolve({ user, token });
      } else {
        reject(new Error("Invalid email or password. Please try again."));
      }
    }, 800);
  });
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const restoreSession = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  const user = parseToken(token);
  if (!user) {
    localStorage.removeItem(TOKEN_KEY);
    return null;
  }
  return { user, token };
};
