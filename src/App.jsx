import React, { useState, useEffect, useCallback } from "react";
import LoginPage from "./pages/Loginpage";
import TasksPage from "./pages/Taskspage";
import ErrorBoundary from "./components/ErrorBoundary";
import { parseToken, logout, restoreSession } from "./services/auth";

const App = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  
  useEffect(() => {
    const session = restoreSession();
    if (session) {
      setUser(session.user);
      setToken(session.token);
    }
  }, []);

  
  useEffect(() => {
    if (!token) return;
    const userData = parseToken(token);
    if (!userData) return;

    const delay = userData.exp - Date.now();
    if (delay <= 0) { handleLogout(); return; }

    const timer = setTimeout(() => {
      alert("Your session has expired. Please sign in again.");
      handleLogout();
    }, delay);

    return () => clearTimeout(timer);
  }, [token]);

  const handleLogin = useCallback((userData, newToken) => {
    setUser(userData);
    setToken(newToken);
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    setUser(null);
    setToken(null);
  }, []);

  return (
    <ErrorBoundary>
      {!user || !token ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <TasksPage user={user} token={token} onLogout={handleLogout} />
      )}
    </ErrorBoundary>
  );
};

export default App;
