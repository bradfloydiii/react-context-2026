import properties from "../../../shared/utils/properties";
import * as restService from "../../../shared/utils/restService";
import * as actions from "./usersActions";
import { sleep } from "../../../shared/utils/sleep.js";

let dispatcher;
export const setDispatcher = (dispatch) => {
  dispatcher = dispatch;
};

export const getUsers = async () => {
  dispatcher(actions.GET_USERS());
  await sleep(500);

  const response = await restService.call("GET", properties.user.api.getUsers);
  if (response?.status === 200) {
    console.log("response.data.users", response.data.users);
    dispatcher(actions.GET_USERS_SUCCESS(response.data));
  }

  if (response.error)
    dispatcher(actions.GET_USERS_FAIL(response.error));
};

export const createUser = async (payload) => {
  dispatcher(actions.CREATE_USER());

  const response = await restService.call("POST", properties.user.api.createUser, payload);

  if (response.data?.id) {
    dispatcher(actions.CREATE_USER_SUCCESS());
    getUsers();
  }

  if (response.error)
    dispatcher(actions.CREATE_USER_FAIL(response.error));
};
