import { ChangeEvent, useState, useId } from 'react';
import styles from './inputFile.module.css';

interface InputProps {
    label: string;
    file: File | null;
    setFile: (file: File | null) => void
}

export default function InputFile({ label, setFile, file }: InputProps) {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const uniqueId = useId();
    const fileInputId = `file-input-${uniqueId}`;

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];

        if (selected) {
            setFile(selected);
            setPreviewUrl(URL.createObjectURL(selected));
        } else {
            setFile(null);
            setPreviewUrl(null);
        }
    };
    const clearFile = (e: React.MouseEvent) => {
        e.preventDefault();
        setFile(null);
        setPreviewUrl(null);
    };

    return (
        <div className={`${styles.container} ${file ? styles.hasPreview : ''}`}>

            {file && (
                <button onClick={clearFile} className={styles.clearButton} title="Remover arquivo">
                    ✕
                </button>
            )}

            {file && file.type.startsWith('image/') && previewUrl ? (
                <img src={previewUrl} alt="Preview" className={styles.previewImage} />
            ) : file && file.type === 'application/pdf' && previewUrl ? (
                <iframe
                    src={`${previewUrl}#toolbar=0&navpanes=0`}
                    className={styles.previewPdf}
                    title="PDF Preview"
                />
            ) : file ? (
                <div className={styles.fileInfo}>
                    <span style={{ fontSize: '24px' }}>📄</span>
                    <span className={styles.fileName}>{file.name}</span>
                </div>
            ) : (
                <label htmlFor={fileInputId} className={styles.fileLabel}>
                    {label}
                </label>
            )}

            {!file && (
                <input
                    type="file"
                    id={fileInputId}
                    onChange={handleFileChange}
                    className={styles.input}
                    accept="application/pdf"
                />
            )}
        </div>
    )
}