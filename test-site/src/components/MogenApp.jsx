import React, { useState, useEffect } from 'react';
import MogenCard from './MogenCard';
import { mogenData } from '../data/mogenData';
import '../styles/mogenApp.css';

const MogenApp = () => {
    const [currentMogen, setCurrentMogen] = useState("");
    const [favorites, setFavorites] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        // Load favorites from local storage
        const savedFavs = localStorage.getItem('mogen_favorites');
        if (savedFavs) {
            setFavorites(JSON.parse(savedFavs));
        }
        // Initial random mogen
        generateNewMogen();
    }, []);

    const generateNewMogen = () => {
        setIsAnimating(true);
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * mogenData.length);
            setCurrentMogen(mogenData[randomIndex]);
            setIsAnimating(false);
        }, 300); // Wait for exit animation
    };

    const toggleFavorite = () => {
        let newFavs;
        if (favorites.includes(currentMogen)) {
            newFavs = favorites.filter(m => m !== currentMogen);
        } else {
            newFavs = [...favorites, currentMogen];
        }
        setFavorites(newFavs);
        localStorage.setItem('mogen_favorites', JSON.stringify(newFavs));
    };

    const shareMogen = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'ポケットに妄言を',
                    text: currentMogen,
                    url: window.location.href, // Or app URL
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            // Fallback: Copy to clipboard
            navigator.clipboard.writeText(currentMogen);
            alert('妄言をコピーしました！');
        }
    };

    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    // Minimum swipe distance
    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null); // Reset
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe || isRightSwipe) {
            // Swipe detected, generate new mogen
            // Maybe add direction specific animation later, but for now just next
            generateNewMogen();
        }
    };

    const isFav = favorites.includes(currentMogen);

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>ポケットに妄言を</h1>
            </header>

            <main className="main-content">
                <div
                    className={`card-wrapper ${isAnimating ? 'fade-out' : 'fade-in'}`}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                >
                    <MogenCard text={currentMogen} />
                </div>

                <div className="action-buttons">
                    <button
                        className={`btn-icon ${isFav ? 'active' : ''}`}
                        onClick={toggleFavorite}
                        aria-label="Favorite"
                    >
                        {isFav ? '❤️' : '🤍'}
                    </button>

                    <button
                        className="btn-primary"
                        onClick={generateNewMogen}
                    >
                        次の妄言
                    </button>

                    <button
                        className="btn-icon"
                        onClick={shareMogen}
                        aria-label="Share"
                    >
                        📤
                    </button>
                </div>
            </main>

            {favorites.length > 0 && (
                <section className="favorites-preview">
                    <h2>お気に入り ({favorites.length})</h2>
                    <div className="fav-scroll">
                        {favorites.slice().reverse().map((fav, i) => (
                            <div key={i} className="fav-item">{fav}</div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default MogenApp;
