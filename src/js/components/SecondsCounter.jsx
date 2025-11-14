import React from "react";
import PropTypes from "prop-types";

const Panel = ({value, isIcon = false}) => (
    <div className={`digit-panel ${isIcon ? 'icon-panel' : ''}`}>
        {value}
    </div>
);

export const SecondsCounter = (props) => {
    let seconds = props.seconds;

    const d6 = Math.floor(seconds / 1) % 10;
    const d5 = Math.floor(seconds / 10) % 10;
    const d4 = Math.floor(seconds / 100) % 10;
    const d3 = Math.floor(seconds / 1000) % 10;
    const d2 = Math.floor(seconds / 10000) % 10;
    const d1 = Math.floor(seconds / 100000) % 10;

    return (
        <div className="SecondsCounter">
            <Panel value={<i className="fa-regular fa-clock"></i>} isIcon={true} />

            <Panel value={d1} />
            <Panel value={d2} />
            <Panel value={d3} />
            <Panel value={d4} />
            <Panel value={d5} />
            <Panel value={d6} />
        </div>
    );
};

SecondsCounter.propTypes = {
    seconds: PropTypes.number
};