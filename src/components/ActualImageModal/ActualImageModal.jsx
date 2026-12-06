import React, { Component } from "react";

import css from "./ActualImageModal.module.css"
export class ActualImageModal extends Component {
    state = {
    }


    render() {
        const{images, nameBrief} = this.props
        return (
            <div className={css.actualImageBox}>
                {images.map((image, index) => (
                    <img
                        // style={{
                        //   maxWidth: "calc((100% - 10px) / 2)",
                        //   borderRadius: 4,
                        // }}
                        className={css.actualImage}
                        key={index}
                        src={image}
                        alt={nameBrief}
                    // width="200"
                    />
                ))}
            </div>)
    }
};

