import Header from "./components/Header";

import { languages } from "./languages";
import { getFarewellText, getRandomWord } from "../utils";

import { useState } from "react";
import ReactConfetti from "react-confetti";

export default function App() {
  const [word, setWord] = useState(getRandomWord);
  const [guessedLetters, setGuessedLetters] = useState([]);

  const letters = word.toUpperCase().split("");

  const wrongGuessedCount = guessedLetters.filter(
    (g) => !letters.includes(g),
  ).length;

  const isGameWon = letters.every((e) => guessedLetters.includes(e));
  const isGameLost = wrongGuessedCount >= languages.length;
  const isGameOver = isGameLost || isGameWon;

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const lastGuessedIncorrect =
    lastGuessedLetter && !letters.includes(lastGuessedLetter);

  const chipElements = languages.map((chip, index) => {
    const styles = {
      backgroundColor: chip.backgroundColor,
      color: chip.color,
    };

    return (
      <div
        key={index}
        style={styles}
        className={`chip ${index < wrongGuessedCount ? "lost" : ""}`}
      >
        {chip.name}
      </div>
    );
  });

  const letterElements = letters.map((letter, index) => {
    if (!isGameOver) {
      return (
        <div key={index} className="letter">
          {guessedLetters.includes(letter) ? letter : ""}
        </div>
      );
    } else {
      return (
        <div key={index} className="letter">
          {letter}
        </div>
      );
    }
  });

  const alphabets = "abcdefghijklmnopqrstuvwxyz";
  const keys = alphabets.toUpperCase().split("");

  const keyElements = keys.map((key, index) => {
    const isGuessed = guessedLetters.includes(key);
    const isCorrect = isGuessed && letters.includes(key);
    const isWrong = isGuessed && !letters.includes(key);

    const styles = {
      backgroundColor: isCorrect ? "#10A95B" : isWrong ? "#EC5D49" : "#FCBA29",
    };

    return (
      <button
        style={styles}
        onClick={() => addGuessedLetter(key)}
        key={index}
        className={`key ${isGameOver ? "locked" : ""}`}
        disabled={isGameOver}
      >
        {key}
      </button>
    );
  });

  function addGuessedLetter(letter) {
    setGuessedLetters((prev) =>
      prev.includes(letter) ? prev : [...prev, letter],
    );
  }

  function renderGameStatus() {
    if (!isGameOver && lastGuessedIncorrect) {
      return <p>{getFarewellText(languages[wrongGuessedCount - 1].name)}</p>;
    }

    if (isGameWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      );
    }
    if (isGameLost) {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      );
    }
    return null;
  }

  function startNewGame() {
    setWord(getRandomWord());
    setGuessedLetters([]);
  }

  return (
    <main className="main">
      {isGameWon && <ReactConfetti />}
      <Header />
      <div
        style={{
          backgroundColor: isGameWon
            ? "#10A95B"
            : isGameLost
              ? "#BA2A2A"
              : "#7A5EA7",
        }}
        className="status"
      >
        {renderGameStatus()}
      </div>
      <div className="chip-container">{chipElements}</div>

      <div className="word">{letterElements}</div>
      <div className="keyboard">{keyElements}</div>
      {isGameOver && (
        <button className="newgame" onClick={startNewGame}>
          New Game
        </button>
      )}
    </main>
  );
}
