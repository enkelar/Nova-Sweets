import { useCallback, useEffect, useState } from 'react';

const TOKEN_KEY = 'nova-auth-token';
const USER_KEY = 'nova-auth-user';

const loadStoredUser = () => {
    try {
        const stored = localStorage.getItem(USER_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

export default function useAuth() {
    const [user, setUser] = useState(() => loadStoredUser());

    useEffect(() => {
        const stored = loadStoredUser();
        if (!user && stored) {
            setUser(stored);
        }
    }, [user]);

    const login = useCallback(({ token, user: userData }) => {
        const payload = { token, ...userData };
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(payload));
        setUser(payload);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
    }, []);

    return {
        isAuthenticated: Boolean(user?.token),
        user,
        login,
        logout,
    };
}
