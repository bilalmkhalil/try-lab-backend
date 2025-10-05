export const FieldsValidation = (missingFields, res) => {
  if (missingFields.length > 0) {
    res.status(400).json({
      error: `${missingFields.join(", ")} ${
        missingFields.length > 1 ? "are" : "is"
      } required field${missingFields.length > 1 ? "s" : ""}`,
      required: missingFields,
    });

    return false;
  }

  return true;
};
