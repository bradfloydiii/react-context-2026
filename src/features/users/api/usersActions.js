import properties from "../../../shared/utils/properties";

const Actions = properties.user.actions;

export const GET_USERS = () => {
  return {
    type: Actions.getUsers,
    payload: { isLoading: true },
  };
};

export const GET_USERS_SUCCESS = (data) => {
  return {
    type: Actions.getUsersSuccess,
    payload: { isLoading: false, data },
  };
};

export const GET_USERS_FAIL = (error) => {
  return {
    type: Actions.getUsersFail,
    payload: { isLoading: false, error: error },
  };
};

export const CREATE_USER = () => {
  return {
    type: Actions.createUser,
    payload: { isLoading: true },
  };
};

export const CREATE_USER_SUCCESS = () => {
  return {
    type: Actions.createUserSuccess,
    payload: { isLoading: false },
  };
};

export const CREATE_USER_FAIL = (error) => {
  return {
    type: Actions.createUserFail,
    payload: { isLoading: false, error },
  };
};
