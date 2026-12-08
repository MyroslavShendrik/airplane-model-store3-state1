import React, { Component } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import css from "./ActualImageModal.module.css"
export class ActualImageModal extends Component {
    state = {
        open: false, //! керування відкриттям та закриттям галереї
        index: 0 //! індекс зображення, з якого відкриваємо галерею
    };

    //! Обробник кліка по зображенню
    openLightbox = (i) => {
        this.setState({
            open: true,
            index: i
        });
    };

    //! Обробник закриття галереї
    closeLightbox = () => {
        this.setState({
            open: false
        });
    };



    render() {
        const { images, nameBrief, imagesFull } = this.props;
        const {open, index} = this.state;
        //! Масив об'єктів зображень для Lightbox
          console.log("imagesFull:",imagesFull);
        // const slides = images.map((src) => ({ src }));
        const slides = imagesFull.map((src) => ({ src }))
        return (
            <div className={css.actualImageBox}>
                {images.map((image, index) => (
                    <img
                        className={css.actualImage}
                        key={index}
                        src={image}
                        alt={nameBrief}
                        //! Обробник onClick запам'ятовує індекс фотографії на яку натиснув користувач
                        onClick={() => this.openLightbox(index)}
                    />
                ))}
                {/*//! Lightbox */}
                <Lightbox
                    open={open}
                    close={this.closeLightbox}
                    slides={slides}
                    index={index}
                />
            </div>)
    }
};

