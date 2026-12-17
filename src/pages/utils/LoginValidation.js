import * as yup from "yup";

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .required("Почта обязательна для заполнения")
    .email("Почта не верна"),
  password: yup.string().required("Пароль не верен"),
});
