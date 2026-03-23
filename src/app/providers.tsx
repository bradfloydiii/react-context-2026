import {
  createContext,
  useReducer,
  type PropsWithChildren,
  type Reducer,
} from "react";

import UserReducer from "../features/users/api/usersReducer.js";
import * as UserService from "../features/users/api/usersService.js";

import AboutUsReducer from "../features/aboutUs/api/aboutUsReducer.js";
import * as AboutUsService from "../features/aboutUs/api/aboutUsService.js";
import type { AppAction, AppState, StoreContextValue } from "./storeTypes";

type ReducerMap = {
  [K in keyof AppState]: Reducer<AppState[K], AppAction>;
};

const combineReducers = (
  reducers: ReducerMap,
): Reducer<AppState, AppAction> => {
  return (state, action) => {
    const nextState = {} as AppState;

    for (const key of Object.keys(reducers) as Array<keyof ReducerMap>) {
      nextState[key] = reducers[key](state[key], action);
    }

    return nextState;
  };
};

const initialState: AppState = {
  user: {},
  aboutUs: {},
};

export const StoreContext = createContext<StoreContextValue>({
  state: initialState,
  user: initialState.user,
  aboutUs: initialState.aboutUs,
  UserService,
  AboutUsService,
});

export const StoreProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(
    combineReducers({
      user: UserReducer,
      aboutUs: AboutUsReducer,
    }),
    initialState,
  );

  UserService.setDispatcher(dispatch);
  AboutUsService.setDispatcher(dispatch);

  return (
    <StoreContext.Provider
      value={{
        state,
        user: state.user,
        UserService,
        aboutUs: state.aboutUs,
        AboutUsService,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
