import properties from "../../../shared/utils/properties";

const Actions = properties.aboutUs.actions;

export const GET_ABOUT_US = () => {
  return {
    type: Actions.getAboutUs,
    payload: { isLoading: true },
  };
};

export const GET_ABOUT_US_SUCCESS = (data) => {
  return {
    type: Actions.getAboutUsSuccess,
    payload: { isLoading: false, data },
  };
};

export const GET_ABOUT_US_FAIL = (error) => {
  return {
    type: Actions.getAboutUsFail,
    payload: { isLoading: false, error: error },
  };
};
