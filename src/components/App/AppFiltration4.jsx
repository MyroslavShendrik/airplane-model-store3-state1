import React, { Component } from "react";
import Section from "@/components/Section/Section.jsx"; //! ванільний CSS

import PlanesList from "@/components/PlanesList/PlanesList.jsx"; //! ванільний CSS

// import planes from "@/json/planes.json"; //! --> ✅✅✅Аліаси імпортів з абсолютними шляхами з jsconfig.json
// import helicopters from "@/json/helicopters.json";
import aircrafts from "@/json/aircrafts.json";
import { Filtration } from "@/components/Filtration/Filtration.jsx";
import css from "./App.module.css"; //! CSS-модулі

console.log("airceafts:", aircrafts);
//! Компонент-клас
export class AppFiltration4 extends Component {
  state = {
    aircraftsArr: aircrafts,
    title: "Магазин моделей літальних апаратів",
    bgColor: "green",
    activeFilter: "all"
  };

  allFiltration = () => {
    console.log("Клік в кнопку All");
    this.setState({
      aircraftsArr: aircrafts,
      title: "Магазин моделей літальних апаратів",
      bgColor: "green",
      activeFilter: "all"
    });
  };

  planeFiltration = () => {
    console.log("Клік в кнопку Літаки");
    const types = "plane"
    const planes = aircrafts.filter((item) =>
      item.aircraftType === types)
    this.setState({
      aircraftsArr: planes,
      title: "Магазин моделей літаків",
      bgColor: "yellow",
      activeFilter: "plane"
    });
  };

  biplaneFiltration = () => {
    console.log("Клік в кнопку Біплани");
    const types = "biplane"
    const biplanes = aircrafts.filter((item) =>
      item.aircraftType === types)
    this.setState({
      aircraftsArr: biplanes,
      title: "Магазин моделей біпланів",
      bgColor: "lightpink",
      activeFilter: "biplane"
    });
  }


  helicopterFiltration = () => {
    console.log("Клік в кнопку Вертольоти");
    const types = "helicopter"
    const helicopter = aircrafts.filter((item) =>
      item.aircraftType === types)
    this.setState({
      aircraftsArr: helicopter,
      title: "Магазин моделей гелікоптерів",
      bgColor: "lightblue",
       activeFilter: "helicopter"
    });

  };


  render() {
    const { aircraftsArr, title, bgColor } = this.state
    console.log("-------------------------------------------")
    console.log("aircraftsArr:", aircraftsArr);
    console.log("title:", title);
    console.log("bgColor:", bgColor);
    // console.log("visibleItems:", visibleItems)
    console.log("-------------------------------------------")

    return (
      <>
        {/* //! Filtration */}
        {/* <div className={css.filterBox}>
          <button className={css.button} onClick={this.allFiltration}>
            Всі
          </button>
          <button className={css.button} onClick={this.planeFiltration}>
            Літаки
          </button>
          <button className={css.button} onClick={this.biplaneFiltration}>
            Біблани
          </button>
          <button className={css.button} onClick={this.helicopterFiltration}>
            Вертольоти
          </button> */}

        {/* </div> */}
        <Filtration
          onAllFiltration={this.allFiltration}
          onPlaneFiltration={this.planeFiltration}
          onBiplaneFiltration={this.biplaneFiltration}
          onHelicopterFiltration={this.helicopterFiltration}
          activeFilter = {this.state.activeFilter}
        />
        {/* //! список літальних апаратів */}
        <Section
          isOn={true}
          title={title}
          bgColor={bgColor}
        >
          <PlanesList items={aircraftsArr} />
        </Section>
      </>
    );
  }
}
