import styles from './button.module.css'

interface buttonProps {
    text: string;
    disabled?: boolean;
    loading?: boolean;
    onClick: () => void
}

export default function Button({ text, onClick, loading, disabled }: buttonProps) {
    const containerClassName = `${styles.container} ${disabled ? styles.disabled : ''} ${loading ? styles.isLoading : ''}`.trim();

    return (
        <div className={containerClassName}>
            <button disabled={disabled} onClick={() => loading ? {} : onClick()} className={styles.button}>{loading ? 'Carregando...' : text}</button>
        </div>
    )
}