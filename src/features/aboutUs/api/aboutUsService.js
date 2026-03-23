import properties from "../../../shared/utils/properties";
import * as restService from "../../../shared/utils/restService";
import * as actions from "./aboutUsActions.js";
import { sleep } from "../../../shared/utils/sleep.js";

let dispatcher;
export const setDispatcher = (dispatch) => {
  dispatcher = dispatch;
};

export const getAboutUs = async () => {
  dispatcher(actions.GET_ABOUT_US());
  await sleep(500);

  const response = await restService.call("GET", properties.aboutUs.api.getAboutUs);
  if (response?.status === 200) {
    console.log("response -- aboutUs", response.data);
    dispatcher(actions.GET_ABOUT_US_SUCCESS(response.data));
  }

  if (response.error)
    dispatcher(actions.GET_ABOUT_US_FAIL(response.error));
};
