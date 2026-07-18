export const validUser = {
  username: "standard_user",
  password: "secret_sauce",
};

export const invalidLogins = [
  {
    case: "wrong password",
    username: "standard_user",
    password: "nope",
    error: "Invalid username or password.",
  },
  {
    case: "unknown user",
    username: "ghost",
    password: "secret_sauce",
    error: "Invalid username or password.",
  },
  {
    case: "empty fields",
    username: "",
    password: "",
    error: "Username and password are required.",
  },
];
