import style from './gridColumn.module.css'

interface GridColumnProps {
    children: React.ReactNode;
    direction?: "row" | "column";
    
}

export default function GridColumn({ children, direction = "column" }: GridColumnProps) {
    return (
        <div className={`${style.container} ${direction === "row" ? style.row : style.column}`}>
            {children}
        </div>
    )
}