import styles from './Button.module.css';

export const Button = ({ disabled, children, onClick}) => {
	return (
		<button
			type="submit"
			className={styles.Button}
			disabled={disabled}
            onClick={onClick}
		>
			{children}
		</button>
	);
};