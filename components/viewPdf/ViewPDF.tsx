import styles from './viewPDF.module.css';
import Button from '../button/Button';

interface viewPDFProps {
    viewlModal: boolean;
    closeView: (state: boolean) => void;
    pdf: string | null;
}

export default function ViewPDF({ closeView, pdf, viewlModal }: viewPDFProps) {

    return (
        viewlModal && (
            <div className={styles.view_pdf}>

                <div className={styles.header}>
                    <Button
                        onClick={() => closeView(false)}
                        text="Fechar"
                    />
                </div>

                <div className={styles.iframeContainer}>
                    {pdf ? (
                        <iframe
                            src={pdf}
                            width="100%"
                            height="100%"
                            title="Visualizador de Currículo"
                            style={{ border: 'none' }}
                        />
                    ) : (
                        <div className={styles.loadingMessage}>
                            <p>Carregando documento...</p>
                        </div>
                    )}
                </div>

            </div>
        )
    );
}