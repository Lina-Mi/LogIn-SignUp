import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../utils';
import { sendLogin } from '../../api/userApi';
import { Button, FormContainer, Header, InputField  } from '../../components';
import styles from './LoginPage.module.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

	const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty, isSubmitted  },
  } = useForm({
    defaultValues: { email: '', password: '' },
    resolver: yupResolver(loginSchema),
    mode: 'onChange',
  });

    const emailError = errors.email?.message;
    const passwordError = errors.password?.message;

    const sendFormData = async (formData) => {
        try {
            setServerError('');
            const data = await sendLogin(formData.email, formData.password);
            localStorage.setItem('token', data.token);
            navigate('/requests');
        } catch (error) {
           setServerError(error.message || 'Неверная почта или пароль');
        }
    };

	return (
		<div >
            <Header title="Вход" />
            <FormContainer>
			<form onSubmit={handleSubmit(sendFormData)}>
				<InputField
                    label="Почта"
                    type="email"
                    required
                    {...register('email')}
                />
                {isSubmitted && emailError && <span className={styles.error}>{emailError}</span>}

				<InputField
				    label="Пароль"
                    type="password"
                    required
                   {...register('password')}
                />

                {isSubmitted && passwordError && <span className={styles.error}>{passwordError}</span>}

                {isSubmitted && serverError && <span className={styles.error}>{serverError}</span>}

				<Button
	                disabled={!isDirty || !isValid}
                    >
	                Войти
                </Button>
			</form>
            </FormContainer>
		</div>
	);
}; 