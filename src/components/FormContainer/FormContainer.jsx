import styles from './FormContainer.module.css';

export const FormContainer = ({ children }) => {
  return (
    <div className={styles.formContainer}>
      {children}
    </div>
  );
};