import * as yup from 'yup';

export const fieldsSchema = yup.object().shape({
    fullName: yup
        .string()
        .required('ФИО обязательно для заполнения')
        .min(3, 'ФИО должно содержать минимум 3 символа'),
    phone: yup
        .string()
        .required('Номер телефона обязателен')
        .matches(/^\+?[0-9\s\-\(\)]{10,20}$/, 'Введите корректный номер телефона'),
    problem: yup
        .string()
        .max(500, 'Описание проблемы не должно превышать 500 символов')
        .notRequired(),
});