import css from "./Filtration.module.css";

export function Filtration({
    onAllFiltration,
    onBiplaneFiltration,
    onPlaneFiltration,
    onHelicopterFiltration
}) {
    return (
        <div className={css.filterBox}>
            <button className={css.button} onClick={onAllFiltration}>
                Всі
            </button>
            <button className={css.button} onClick={onPlaneFiltration}>
                Літаки
            </button>
            <button className={css.button} onClick={onBiplaneFiltration}>
                Біблани
            </button>
            <button className={css.button} onClick={onHelicopterFiltration}>
                Вертольоти
            </button>
        </div>
    );
}