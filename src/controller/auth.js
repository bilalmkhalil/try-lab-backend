import { FieldsValidation } from "../utils.js";

export const register = (req, res) => {
  const { email, password, name } = req.body;

  const missingFields = [];

  if (!email) missingFields.push("email");
  if (!password) missingFields.push("password");
  if (!name) missingFields.push("name");
  if (!FieldsValidation(missingFields, res)) return;

  return res.status(201).json({
    status: "User have been registered successfuly.",
  });
};

export const signIn = (req, res) => {
  const { email, password } = req.body;

  const missingFields = [];

  if (!email) missingFields.push("email");
  if (!password) missingFields.push("password");
  if (!FieldsValidation(missingFields, res)) return;

  return res.status(200).json({
    status: "User have logged succesfuly",
  });
};
