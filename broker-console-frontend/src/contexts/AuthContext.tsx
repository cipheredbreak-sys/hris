import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  socialLogin: (provider: 'google' | 'microsoft') => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing authentication on app load
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        
        if (token && storedUser) {
          // Restore user from localStorage
          try {
            const userData = JSON.parse(storedUser);
            setUser(userData);
            console.log('Restored user from localStorage:', userData);
          } catch (parseError) {
            console.error('Failed to parse stored user data:', parseError);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Test users with realistic personas and account details
      const testUsers = {
        'sarah.chen@ukgbenefits.com': {
          id: '1',
          email: 'sarah.chen@ukgbenefits.com',
          firstName: 'Sarah',
          lastName: 'Chen',
          role: 'super_admin'
        },
        'michael.rodriguez@prudentialbrokers.com': {
          id: '2',
          email: 'michael.rodriguez@prudentialbrokers.com',
          firstName: 'Michael',
          lastName: 'Rodriguez',
          role: 'broker_admin'
        },
        'jennifer.kim@prudentialbrokers.com': {
          id: '3',
          email: 'jennifer.kim@prudentialbrokers.com',
          firstName: 'Jennifer',
          lastName: 'Kim',
          role: 'broker_user'
        },
        'david.thompson@techstartup.io': {
          id: '4',
          email: 'david.thompson@techstartup.io',
          firstName: 'David',
          lastName: 'Thompson',
          role: 'employer_admin'
        },
        'lisa.martinez@techstartup.io': {
          id: '5',
          email: 'lisa.martinez@techstartup.io',
          firstName: 'Lisa',
          lastName: 'Martinez',
          role: 'employer_hr'
        },
        'alex.johnson@techstartup.io': {
          id: '6',
          email: 'alex.johnson@techstartup.io',
          firstName: 'Alex',
          lastName: 'Johnson',
          role: 'employee'
        },
        'emma.davis@techstartup.io': {
          id: '7',
          email: 'emma.davis@techstartup.io',
          firstName: 'Emma',
          lastName: 'Davis',
          role: 'employee'
        },
        'mike.wilson@techstartup.io': {
          id: '8',
          email: 'mike.wilson@techstartup.io',
          firstName: 'Mike',
          lastName: 'Wilson',
          role: 'employee'
        },
        // Additional Employer Accounts for Testing
        'robert.garcia@greentechsolutions.com': {
          id: '9',
          email: 'robert.garcia@greentechsolutions.com',
          firstName: 'Robert',
          lastName: 'Garcia',
          role: 'employer_admin'
        },
        'maria.rodriguez@healthcareplus.org': {
          id: '10',
          email: 'maria.rodriguez@healthcareplus.org',
          firstName: 'Maria',
          lastName: 'Rodriguez',
          role: 'employer_admin'
        },
        'james.williams@innovativellc.com': {
          id: '11',
          email: 'james.williams@innovativellc.com',
          firstName: 'James',
          lastName: 'Williams',
          role: 'employer_hr'
        }
      };

      // Check for test user credentials (password is always "demo123")
      if (testUsers[email as keyof typeof testUsers] && password === 'demo123') {
        const mockToken = 'demo-token-' + Date.now();
        const mockUser = testUsers[email as keyof typeof testUsers];
        
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
        console.log('Login successful for user:', mockUser);
        return true;
      }

      // Try backend authentication as fallback
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8089/api'}/auth/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.access_token);
        setUser(data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    try {
      // Demo signup - create mock user
      const mockToken = 'demo-signup-token-' + Date.now();
      const mockUser = {
        id: Date.now().toString(),
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: 'broker_admin' // Use proper RBAC role
      };
      
      localStorage.setItem('token', mockToken);
      setUser(mockUser);
      return true;

      // Uncomment below for real backend integration:
      /*
      const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8089/api'}/auth/signup/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const responseData = await response.json();
        localStorage.setItem('token', responseData.access_token);
        setUser(responseData.user);
        return true;
      }
      return false;
      */
    } catch (error) {
      console.error('Signup failed:', error);
      return false;
    }
  };

  const socialLogin = async (provider: 'google' | 'microsoft'): Promise<boolean> => {
    try {
      // Demo social login
      const mockToken = `demo-${provider}-token-` + Date.now();
      const mockUser = {
        id: Date.now().toString(),
        email: `demo@${provider}.com`,
        firstName: provider === 'google' ? 'Google' : 'Microsoft',
        lastName: 'User',
        role: 'broker_admin' // Use proper RBAC role
      };
      
      localStorage.setItem('token', mockToken);
      setUser(mockUser);
      return true;

      // Uncomment below for real social login integration:
      /*
      window.location.href = `${process.env.REACT_APP_API_URL || 'http://localhost:8089/api'}/auth/${provider}/`;
      return true; // The redirect will handle the rest
      */
    } catch (error) {
      console.error(`${provider} login failed:`, error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    signup,
    socialLogin,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};