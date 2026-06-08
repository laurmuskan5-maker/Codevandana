import axios from "axios";

export const getValidationRules = async (
  accessToken,
  instanceUrl
) => {
  const response = await axios.post(
    "http://localhost:5000/validation-rules",
    {
      accessToken,
      instanceUrl
    }
  );

  return response.data;
};

export const toggleValidationRule = async (
  accessToken,
  instanceUrl,
  ruleName,
  active
) => {
  const response = await axios.post(
    "http://localhost:5000/toggle-validation-rule",
    {
      accessToken,
      instanceUrl,
      ruleName,
      active
    }
  );

  return response.data;
};