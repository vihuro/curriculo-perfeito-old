import styles from './form.module.css'

export default function Form({ children }: { children: React.ReactNode }) {

    return (
        <div className={styles.container}>
            {children}
        </div>
    )
}