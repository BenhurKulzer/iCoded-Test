import React, {
  createContext,
  useCallback,
  useState,
  useContext,
  useEffect,
} from 'react';
import AsyncStorage from '@react-native-community/async-storage';

import api from '../services/api';

interface User {
  token: string;
}

interface AuthState {
  user: User;
}

interface SignInCredentials {
  usr: string;
  pwd: string;
}

interface AuthContextData {
  user: User;
  loading: boolean;
  signIn(credentials: SignInCredentials): Promise<void>;
  signOut(): void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

const AuthProvider: React.FC = ({ children }) => {
  const [data, setData] = useState<AuthState>({} as AuthState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStorageData(): Promise<void> {
      const user = await AsyncStorage.getItem('@Shopfy:user');

      if (user) {
        api.defaults.params = { token: user };

        setData({ user: JSON.parse(user[1]) });
      }

      setLoading(false);
    }
    loadStorageData();
  }, []);

  const signIn = useCallback(async ({ usr, pwd }: SignInCredentials) => {
    const response = await api.post('/login.php', null, { params: { usr, pwd } });

    const user = response.data.data.token;

    await AsyncStorage.setItem( '@Shopfy:user', user );

    api.defaults.params = { token: user };

    setData({ user });
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem( '@Shopfy:user' );

    setData({} as AuthState);
  }, []);

  return (
    <AuthContext.Provider value={{ user: data.user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

function useAuth(): AuthContextData {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an authProvider');
  }

  return context;
}

export { AuthProvider, useAuth };
