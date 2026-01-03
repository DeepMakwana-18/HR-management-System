import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, EmployeeProfile } from '@/types';

// Mock users for demo
const mockUsers: { user: User; profile: EmployeeProfile; password: string }[] = [
  {
    user: {
      id: '1',
      email: 'admin@dayflow.com',
      role: 'admin',
      employeeId: 'EMP001',
      createdAt: new Date('2024-01-01'),
      emailVerified: true,
    },
    profile: {
      id: '1',
      userId: '1',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'admin@dayflow.com',
      phone: '+1 (555) 123-4567',
      address: '123 Corporate Drive, San Francisco, CA 94105',
      avatar: '',
      department: 'Human Resources',
      position: 'HR Director',
      joiningDate: new Date('2022-03-15'),
      salary: 95000,
      employeeId: 'EMP001',
    },
    password: 'admin123',
  },
  {
    user: {
      id: '2',
      email: 'john@dayflow.com',
      role: 'employee',
      employeeId: 'EMP002',
      createdAt: new Date('2024-01-15'),
      emailVerified: true,
    },
    profile: {
      id: '2',
      userId: '2',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john@dayflow.com',
      phone: '+1 (555) 234-5678',
      address: '456 Tech Lane, San Francisco, CA 94102',
      avatar: '',
      department: 'Engineering',
      position: 'Senior Developer',
      joiningDate: new Date('2023-06-01'),
      salary: 85000,
      employeeId: 'EMP002',
    },
    password: 'employee123',
  },
  {
    user: {
      id: '3',
      email: 'emily@dayflow.com',
      role: 'employee',
      employeeId: 'EMP003',
      createdAt: new Date('2024-02-01'),
      emailVerified: true,
    },
    profile: {
      id: '3',
      userId: '3',
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily@dayflow.com',
      phone: '+1 (555) 345-6789',
      address: '789 Market St, San Francisco, CA 94103',
      avatar: '',
      department: 'Marketing',
      position: 'Marketing Manager',
      joiningDate: new Date('2023-09-15'),
      salary: 75000,
      employeeId: 'EMP003',
    },
    password: 'employee123',
  },
];

interface AuthContextType {
  user: User | null;
  profile: EmployeeProfile | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (data: SignUpData) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

interface SignUpData {
  email: string;
  password: string;
  employeeId: string;
  role: UserRole;
  firstName: string;
  lastName: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<EmployeeProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved session
    const savedUser = localStorage.getItem('dayflow_user');
    const savedProfile = localStorage.getItem('dayflow_profile');
    
    if (savedUser && savedProfile) {
      setUser(JSON.parse(savedUser));
      setProfile(JSON.parse(savedProfile));
    }
    setIsLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const found = mockUsers.find(
      u => u.user.email === email && u.password === password
    );

    if (found) {
      setUser(found.user);
      setProfile(found.profile);
      localStorage.setItem('dayflow_user', JSON.stringify(found.user));
      localStorage.setItem('dayflow_profile', JSON.stringify(found.profile));
      return { success: true };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  const signUp = async (data: SignUpData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check if email already exists
    if (mockUsers.find(u => u.user.email === data.email)) {
      return { success: false, error: 'Email already registered' };
    }

    // Check if employee ID already exists
    if (mockUsers.find(u => u.user.employeeId === data.employeeId)) {
      return { success: false, error: 'Employee ID already exists' };
    }

    // Create new user
    const newUser: User = {
      id: String(mockUsers.length + 1),
      email: data.email,
      role: data.role,
      employeeId: data.employeeId,
      createdAt: new Date(),
      emailVerified: false,
    };

    const newProfile: EmployeeProfile = {
      id: String(mockUsers.length + 1),
      userId: newUser.id,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: '',
      address: '',
      department: 'Unassigned',
      position: 'New Employee',
      joiningDate: new Date(),
      salary: 0,
      employeeId: data.employeeId,
    };

    mockUsers.push({ user: newUser, profile: newProfile, password: data.password });
    
    setUser(newUser);
    setProfile(newProfile);
    localStorage.setItem('dayflow_user', JSON.stringify(newUser));
    localStorage.setItem('dayflow_profile', JSON.stringify(newProfile));

    return { success: true };
  };

  const signOut = () => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem('dayflow_user');
    localStorage.removeItem('dayflow_profile');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        signIn,
        signUp,
        signOut,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
