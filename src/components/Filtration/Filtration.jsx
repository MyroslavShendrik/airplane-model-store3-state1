import css from "./Filtration.module.css";

export function Filtration({
    onAllFiltration,
    onBiplaneFiltration,
    onPlaneFiltration,
    onHelicopterFiltration,
    activeFilter
}) {
    return (
        <div className={css.filterBox}>
            <button className={`${css.buttonAllFiltration} ${activeFilter === "all" ? css.active : ""}`} onClick={onAllFiltration}>
                Всі
            </button>
            <button className={`${css.buttonPlaneFiltration} ${activeFilter === "plane" ? css.active : ""}`} onClick={onPlaneFiltration}>
                Літаки
            </button>
            <button className={`${css.buttonBiplaneFiltration} ${activeFilter === "biplane" ? css.active : ""}`} onClick={onBiplaneFiltration}>
                Біблани
            </button>
            <button className={`${css.buttonHelicopterFiltration} ${activeFilter === "helicopter" ? css.active : ""}`} onClick={onHelicopterFiltration}>
                Вертольоти
            </button>
        </div>
    );
}