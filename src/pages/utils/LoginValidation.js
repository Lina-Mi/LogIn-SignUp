import * as yup from "yup";

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .required("Почта обязательна для заполнения")
    .matches(/@/, "Почта должена содержать символ @"),

  password: yup
    .string()
    .required("Пароль обязателен")
    .min(5, "Пароль должен содержать не менее 5 символов.")
    .max(15, "Пароль должен содержать максимум 15 символов."),

  confirmPassword: yup
    .string()
    .required("Пожалуйста, подтвердите свой пароль")
    .oneOf([yup.ref("password")], "Пароли не совпадают"),
});
