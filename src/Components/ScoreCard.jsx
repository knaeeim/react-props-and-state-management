import React, { useState } from 'react';

const ScoreCard = () => {
    let [score, setScore] = useState(0);

    const handleScoreUpdate = (run) => {
        setScore(prev => prev + run);
    }

    return (
        <div className='py-10'>
            <h1 className='text-4xl font-bold text-center'>Score : {score}</h1>
            <div className='flex justify-center gap-10 mt-10'>
                <button onClick={() => handleScoreUpdate(6)}  className='py-3 px-5 bg-green-400 text-2xl rounded-xl'>6</button>
                <button onClick={() => handleScoreUpdate(4)} className='py-3 px-5 bg-green-400 text-2xl rounded-xl'>4</button>
                <button onClick={() => handleScoreUpdate(1)} className='py-3 px-5 bg-green-400 text-2xl rounded-xl'>1</button>
                <button onClick={() => handleScoreUpdate(2)} className='py-3 px-5 bg-green-400 text-2xl rounded-xl'>2</button>
            </div>
        </div>
    );
};

export default ScoreCard;