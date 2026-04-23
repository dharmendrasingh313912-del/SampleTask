"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import type { User } from "@/models/users/user";
import { createUnimplementedProxy } from "@/utils/unimplemented-proxy/create-unimplemented-proxy";

type UserContextValue =
  | { logged: true; user: User; logout: () => void }
  | { logged: false; login: (user: User) => void };

const UserContext = createContext<UserContextValue>(
  createUnimplementedProxy("UserContext must be used within UserProvider")
);

type UserProviderProps = {
  children: ReactNode;
  user: User | null;
};

function UserProvider(props: UserProviderProps) {
  const { children, user: initialUser } = props;
  const [user, setUser] = useState<User | null>(initialUser);

  const login = (newUser: User) => {
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const value: UserContextValue = user ? { logged: true, user, logout } : { logged: false, login };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

function useUser(): UserContextValue {
  return useContext(UserContext);
}

export { UserProvider, useUser };
