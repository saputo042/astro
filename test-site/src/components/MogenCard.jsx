import React, { useState, useEffect } from 'react';
import '../styles/mogenCard.css';

const MogenCard = ({ text }) => {
    return (
        <div className="mogen-card-container">
            <div className="mogen-card">
                <div className="mogen-text">{text}</div>
            </div>
        </div>
    );
};

export default MogenCard;
