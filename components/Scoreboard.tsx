"use client"
import React, { useEffect, useState } from 'react'

const Scoreboard = () => {
    console.log("Player 1 Score Rendering");

    let playerOne = 0;
    const [statePlayerOne, setStatePlayerOne] = useState(0);

    const handleClickPlayerOne = () => {
        playerOne++;
        setStatePlayerOne(statePlayerOne + 1)
        // console.log("Player One stateCount is now: ", statePlayerOne);
    }
    useEffect(() => {
        console.log("player one scored")
    }, [statePlayerOne]);


    console.log("Player 2 Score Rendering");

    let playerTwo = 0;
    const [statePlayerTwo, setStatePlayerTwo] = useState(0);

    const handleClickPlayerTwo = () => {
        playerTwo++;
        setStatePlayerTwo(statePlayerTwo + 1)
        // console.log("Player Two stateCount is now: ", statePlayerTwo);
    }

    useEffect(() => {
        console.log("player two scored")
    }, [statePlayerTwo]);


    const handleClickReset = () => {
        setStatePlayerOne(0);
        setStatePlayerTwo(0);
        console.log("Score is reset. ");
    }

    useEffect(() => {
        console.log("scoreboard mounted")
    }, []);


    return (
        <div className="text-center">
            <p className="text-4xl underline mb-10">Scoreboard</p>

            <div className="grid grid-cols-4 gap-8">
                <p className="text-2xl pt-6">Player 1 Score: {statePlayerOne}</p>
                <button onClick={handleClickPlayerOne} className="text-green-400 border-2 p-2 m-5 rounded-md">Add A Point for Player 1</button>

                <p className="text-2xl pt-6">Player 2 Score: {statePlayerTwo}</p>
                <button onClick={handleClickPlayerTwo} className="text-green-400 border-2 p-2 m-5 rounded-md">Add A Point for Player 2</button>

            </div>

            <button onClick={handleClickReset} className="text-red-600 border-2 p-2 rounded-md mt-10">Reset Scores</button>
        </div>
    )
}

export default Scoreboard