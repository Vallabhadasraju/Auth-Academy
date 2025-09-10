import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  course?: string;
  enrollmentDate?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  course?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@studenthub.com',
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: '2',
    email: 'vbraju1904@gmail.com',
    name: 'Raju V',
    role: 'student',
    course: 'Full Stack Development',
    enrollmentDate: '2023-09-10'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check for stored auth
    const storedUser = localStorage.getItem('studenthub_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser && password === 'password123') {
      setUser(foundUser);
      localStorage.setItem('studenthub_user', JSON.stringify(foundUser));
      toast({
        title: "Welcome back!",
        description: `Logged in as ${foundUser.role}`,
      });
      setLoading(false);
      return true;
    } else {
      toast({
        title: "Login failed",
        description: "Invalid credentials. Try: password123",
        variant: "destructive",
      });
      setLoading(false);
      return false;
    }
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      role: 'student',
      course: data.course,
      enrollmentDate: new Date().toISOString().split('T')[0]
    };
    
    mockUsers.push(newUser);
    setUser(newUser);
    localStorage.setItem('studenthub_user', JSON.stringify(newUser));
    
    toast({
      title: "Account created!",
      description: "Welcome to StudentHub",
    });
    
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('studenthub_user');
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};