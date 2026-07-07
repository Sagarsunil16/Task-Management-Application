import Joi from "joi";

export const ChangePasswordSchema = Joi.object({
  currentPassword: Joi.string()
    .required()
    .custom((value, helpers) => {
      if (!value.trim()) {
        return helpers.error("string.empty");
      }
      return value;
    })
    .messages({
      "string.empty": "Current password is required",
    }),
  newPassword: Joi.string()
    .min(8)
    .required()
    .custom((value, helpers) => {
      if (!value.trim()) {
        return helpers.error("string.empty");
      }
      return value;
    })
    .invalid(Joi.ref("currentPassword"))
    .messages({
      "string.empty": "New password is required",
      "string.min": "New password must be at least 8 characters long",
      "any.invalid": "New password must be different from current password",
    }),
  confirmPassword: Joi.any().valid(Joi.ref('newPassword')).required().messages({
    "any.only": "Passwords do not match",
  }),
});
