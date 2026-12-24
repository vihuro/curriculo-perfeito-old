import { useEffect, useState, useId } from "react";
import styles from "./input.module.css";

interface InputProps {
    text?: string;
    label: string;
    setText?: (value: string) => void;
    obrigatory?: boolean;
    multiRow?: boolean;
    readonly?: boolean;
    textList?: string[];
    warning?: boolean
}


export default function Input({
    label,
    text,
    setText,
    obrigatory,
    multiRow,
    readonly = false,
    textList,
    warning

}: InputProps) {

    const [isTouched, setIsTouched] = useState(false);
    const uniqueId = useId();
    const inputId = `input-${uniqueId}`;
    console.log(text, warning)

    const isValidShow = obrigatory && isTouched && text?.length === 0;

    return (
        <div className={`${styles.container} ${readonly ? styles.readonly : ''}`}>
            {readonly ?
                <div className={styles.readonlyContainer}>
                    {textList?.map((item, index) => (
                        <li key={index}>
                            <span className={styles.span}>{item}</span>
                        </li>
                    ))}
                </ div> : !multiRow ? (<input
                    className={`${styles.input}`}
                    required
                    id={inputId}
                    value={text}
                    onBlur={() => {
                        setIsTouched(true)
                    }}
                    onChange={(e) => setText && setText(e.target.value)}
                />) :
                    <textarea
                        onBlur={() => {
                            setIsTouched(true)
                        }}
                        className={`${styles.input}`}
                        value={text}
                        required
                        onChange={(e) => setText && setText(e.target.value)}
                    />
            }

            <label htmlFor={inputId} className={`${readonly ? styles.labelReadonly : multiRow ? styles.labelMultiRow : styles.label} ${warning ? styles.warning : styles.primary}`}>
                {label}
            </label >
            {isValidShow && (
                <div className={`${styles.required} ${multiRow ? styles.requiredMultiRow : ''}`}>
                    Campo obrigatório
                </div>
            )}
        </div >
    )
}