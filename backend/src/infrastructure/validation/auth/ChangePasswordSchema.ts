import Joi from "joi";

export const ChangePasswordSchema = Joi.object({
  currentPassword: Joi.string().required().messages({
    "string.empty": "Current password is required",
  }),
  newPassword: Joi.string().min(8).required().messages({
    "string.empty": "New password is required",
    "string.min": "New password must be at least 8 characters long",
  }),
  confirmPassword: Joi.any().valid(Joi.ref('newPassword')).required().messages({
    "any.only": "Passwords do not match",
  }),
});
