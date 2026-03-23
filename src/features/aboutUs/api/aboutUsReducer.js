import Properties from "../../../shared/utils/properties";

const Actions = Properties.aboutUs.actions;

const AboutUsReducer = (state = {}, action) => {
  switch (action.type) {
    case Actions.getAboutUs:
      console.log("action.type", action.type);
      return {
        ...state,
        aboutUs: { ...action.payload },
      };
    case Actions.getAboutUsSuccess:
      console.log("action.type", action.type); 
      return {
        ...state,
        aboutUs: { ...action.payload },
      };
    case Actions.getAboutUsFail:
      return {
        ...state,
        aboutUs: { ...action.payload },
      };
    default:
      return state;
  }
};

export default AboutUsReducer;
