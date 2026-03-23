const properties = {
  server: {
    host: "http://localhost",
    port: "3001",
  },
  user: {
    name: "User",
    serviceName: "UserService",
    api: {
      createUser: "user/create",
      getUsers: `https://jsonplaceholder.typicode.com/users`,
      // getUsers: `user/users`,
    },
    actions: {
      createUser: "CREATE_USER",
      createUserSuccess: "CREATE_USER_SUCCESS",
      createUserFail: "CREATE_USER_FAIL",
      getUsers: "GET_USERS",
      getUsersSuccess: "GET_USERS_SUCCESS",
      getUsersFail: "GET_USERS_FAIL",
    },
    loading: {
      message: "Retrieving user data...",
    },
    buttons: {
      addUsersButton: {
        label: "Add User",
      },
      getUserButton: {
        label: "Add User",
      },
    },
    validation: {
      initialState: {
        name: {
          id: "name",
          valid: false,
          message: "",
        },
        group: {
          id: "group",
          valid: false,
          message: "",
        },
      },
      name: {
        pattern: /^[a-zA-Z]+$/,
        error: "Names must not contain numbers or special characters",
      },
      group: {
        pattern: /^[a-zA-Z]+$/,
        error: "Group names must not contain numbers or special characters",
      },
    },
    errorMessages: {
      noDispatchMethodProvided: "No dispatch method provided.",
    },
  },
  aboutUs: {
    name: "About Us",
    serviceName: "AboutUsService",
    api: {
      getAboutUs: `https://baconipsum.com/api/?type=all-meat&paras=2&start-with-lorem=1`,
    },
    actions: {
      getAboutUs: "GET_ABOUT_US",
      getAboutUsSuccess: "GET_ABOUT_US_SUCCESS",
      getAboutUsFail: "GET_ABOUT_US_FAIL",
    },
  },
  default: {
    name: "Default",
    serviceName: "DefaultService",
    errorMessages: {
      noDispatchMethodProvided: "No dispatch method provided",
    },
  },
};

export default properties;