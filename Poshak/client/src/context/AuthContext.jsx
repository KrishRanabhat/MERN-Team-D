import { useState, createContext, useEffect } from "react";

// Create Authentication Context
export const AuthContext = createContext();

// Authentication Provider
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

// Check for existing login
    useEffect (() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    try{
        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
    } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    } finally {
        setIsLoading(false);
    }

}, []);

// Login Function
const login = (userData, userToken) => {
    localStorage.setItem('token', userToken);
    localStorage.setItem('user', JSON.stringify(userData));

    setUser(userData);
    setToken(userToken);
};

// Logout Function
const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setUser(null);
    setToken(null);
};

return (
    <AuthContext.Provider value = {{ user, token, login, logout, isLoading }}>
        {children}
    </AuthContext.Provider>
);

};