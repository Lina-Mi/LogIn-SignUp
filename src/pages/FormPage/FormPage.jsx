import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { requestSchema } from '../utils';
import { sendRequest } from '../../api/requestsApi';
import { Button, FormContainer, Header, InputField  } from '../../components';
import styles from './FormPage.module.css';

export const FormPage = () => {
  const [success, setSuccess] = useState(false);

	const {
        register,
        handleSubmit,
        formState: { errors, isValid, isDirty },
        reset,
    } = useForm({
        defaultValues: {
            fullName: '',
            phone: '',
            problem: '',
        },
		resolver: yupResolver(requestSchema),
		mode: 'onChange',
    });

    const fullNameError = errors.fullName?.message;
    const phoneError = errors.phone?.message;
    const problemError = errors.problem?.message;

     const sendFormData = async (formData) => {
        try {
            await sendRequest(formData);
            setSuccess(true);
            reset();
        } 
            catch (error) {
            alert(error);
        }
    };

	return (
		<div>
            <Header title="Запись к врачу" />
            <FormContainer>
			<form onSubmit={handleSubmit(sendFormData)}>
				<InputField
				    label="ФИО" 
					type="text"
					required
					{...register('fullName')}
                    />
				{fullNameError && (
                    <span className={styles.error}>
                        {fullNameError}
                    </span>
                )}

				<InputField
				    label="Номер телефона"
                    type="tel"
                    required
					{...register('phone')}
                    />
				{phoneError && (
                    <span className={styles.error}>
                        {phoneError}
                    </span>
                )}

                <div>
                    <label className={styles.label}>Опишите вашу проблему</label>
                    <textarea
                        className={styles.textarea}
                        rows={4}
                       {...register('problem')}
                    />
                {problemError && 
                    <span className={styles.error}>
                        {problemError}
                    </span>}
                </div>

                
				<Button
	                disabled={!isDirty || !isValid}
                    >
	                Отправить
                </Button>
			</form>

            {success && (
                <div className={styles.overlay} onClick={() => setSuccess(false)}>
                    <div
                        className={styles.successMessage}
                        onClick={(e) => e.stopPropagation()}
                    >
                        Заявка успешно отправлена.
                    <br />
                        Скоро с вами свяжется наш менеджер.
                    </div>
                </div>
            )}
            </FormContainer>
		</div>
	);
}; 