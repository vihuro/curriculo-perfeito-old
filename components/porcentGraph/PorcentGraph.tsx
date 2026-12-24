import styles from "./PorcentGraph.module.css";

export default function PorcentGraph({ porcentagem }: { porcentagem: number }) {
    return (
        <div className={styles.container}>
            <div
                className={`${styles.graphPorcent}
                ${porcentagem >= 75 ? styles.green : porcentagem >= 50 ? styles.yellow : styles.red}`}
                style={{ "--porcentagem": `${porcentagem}%` } as React.CSSProperties}
            >
                <span className={styles.graphText}>{porcentagem}%</span>
            </div>
            <label className={styles.graphLabel}>Match com a vaga</label>
        </div>
    );
}