import { WarningIcon, XCircleIcon, CheckCircleIcon } from '@phosphor-icons/react'
import styles from './message.module.css'
import Button from '../button/Button'

interface messageProps {
    text: string
    setShowMessage: (state: boolean) => void;
    typeMessage?: 'warning' | 'success' | 'error';
    actions?: [
        {
            text: string,
            action: () => void
        },
        {
            text: string,
            action: (state: boolean) => void
        }
    ]
}

export default function Message({ text, setShowMessage, typeMessage = 'warning', actions }: messageProps) {

    return (
        <div className={styles.container}>
            <div className={styles.container_panel}>
                <div className={styles.body}>
                    <span className={styles.span}>{text} </span>
                </div>
                <div className={styles.icon}>
                    {typeMessage === 'error' ? <XCircleIcon size={52} color="#FF0000" weight="duotone" /> :
                        typeMessage === 'success' ? <CheckCircleIcon size={42} color="#00F3BE" weight="duotone" /> :
                            <WarningIcon size={72} color="#FFD700" weight="duotone" />
                    }
                    {/* <WarningIcon size={72} color="#fed06c" weight="duotone" /> */}
                </div>
                <div className={styles.button}>
                    {actions ? actions.map((item) => (
                        <Button key={item.text} onClick={item.action} text={item.text} />
                    )) : <Button text='Fechar' onClick={() => setShowMessage(false)} />}

                </div>

            </div>
        </div>
    )
}