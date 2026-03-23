import type { Dispatch } from "react";

export type AppAction = {
  type: string;
  payload?: unknown;
};

export type AsyncSlice<T> = {
  isLoading?: boolean;
  data?: T;
  error?: unknown;
};

export type UserRecord = {
  id: number;
  name: string;
  email: string;
};

export type UserState = {
  users?: AsyncSlice<UserRecord[]>;
};

export type AboutUsState = {
  aboutUs?: AsyncSlice<string[]>;
};

export type AppState = {
  user: UserState;
  aboutUs: AboutUsState;
};

export type UserServiceModule = {
  setDispatcher: (dispatch: Dispatch<AppAction>) => void;
  getUsers: () => Promise<void>;
  createUser: (payload: unknown) => Promise<void>;
};

export type AboutUsServiceModule = {
  setDispatcher: (dispatch: Dispatch<AppAction>) => void;
  getAboutUs: () => Promise<void>;
};

export type StoreContextValue = {
  state: AppState;
  user: UserState;
  aboutUs: AboutUsState;
  UserService: UserServiceModule;
  AboutUsService: AboutUsServiceModule;
};
