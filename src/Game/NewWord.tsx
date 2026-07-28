import { useState } from "react";
import Modal from "../ui/Modal";
import {
  getLetterScore,
  type LetterType,
  type PlayedWordType,
  type TileType,
} from "../types";
import { nanoid } from "nanoid/non-secure";

type NewWordProps = {
  onClose: () => void;
  onConfirm: (word: PlayedWordType) => void;
};

export default function NewWord(props: NewWordProps) {
  const [word, setWord] = useState<PlayedWordType>({
    letters: [],
    multiplier: 1,
    plusFifty: false,
    score: 0,
    id: nanoid(8),
  });

  const handleWordChange = (newWord: string) => {
    setWord((prev) => {
      return {
        ...prev,
        letters: newWord.split("").map((l, i) => ({
          letter: l.toUpperCase() as LetterType,
          multiplier: prev.letters[i]?.multiplier ?? 1,
          isBlank: prev.letters[i]?.isBlank ?? false,
          score: prev.letters[i]?.isBlank
            ? 0
            : getLetterScore(l.toUpperCase() as LetterType) *
              (prev.letters[i]?.multiplier ?? 1),
        })),
      };
    });
  };

  const handleLetterMultiplierChange = (
    index: number,
    multiplier: 1 | 2 | 3,
  ) => {
    setWord((prev) => {
      return {
        ...prev,
        letters: prev.letters.map((letter, i) =>
          i === index
            ? {
                ...letter,
                multiplier,
                isBlank: multiplier > 1 ? false : prev.letters[i].isBlank,
              }
            : letter,
        ),
      };
    });
  };

  const toggleBlank = (index: number) => {
    setWord((prev) => {
      return {
        ...prev,
        letters: prev.letters.map((letter, i) =>
          i === index
            ? { ...letter, multiplier: 1, isBlank: !letter.isBlank }
            : letter,
        ),
      };
    });
  };

  const getWordScore = (word: PlayedWordType) => {
    const letterScores = word.letters.reduce(
      (sum, tile) => sum + (tile.isBlank ? 0 : tile.score * tile.multiplier),
      0,
    );
    return letterScores * word.multiplier + (word.plusFifty ? 50 : 0);
  };

  return (
    <>
      <Modal onClose={props.onClose}>
        <div className={"word-entry"}>
          <h4>Enter Word:</h4>
          <input
            type="text"
            value={word.letters.map((l) => l.letter).join("")}
            onChange={(e) => handleWordChange(e.target.value)}
          ></input>
          <div className="word-score">Score: {getWordScore(word)} points</div>
          <div className="word-options">
            <button
              style={{ aspectRatio: 1 }}
              className={`${word.multiplier === 2 ? "selected" : ""}`}
              onClick={() =>
                setWord((prev) => ({
                  ...prev,
                  multiplier: prev.multiplier === 2 ? 1 : 2,
                }))
              }
            >
              DW
            </button>
            <button
              style={{ aspectRatio: 1 }}
              className={`${word.multiplier === 3 ? "selected" : ""}`}
              onClick={() =>
                setWord((prev) => ({
                  ...prev,
                  multiplier: prev.multiplier === 3 ? 1 : 3,
                }))
              }
            >
              TW
            </button>
            <button
              className={`${word.plusFifty ? "selected" : ""}`}
              onClick={() =>
                setWord((prev) => ({ ...prev, plusFifty: !prev.plusFifty }))
              }
            >
              +50
            </button>
          </div>
          <div className={"letters"}>
            {word.letters.map((l, i) => (
              <LetterRow
                data={l}
                toggleMultiplier={(mult: 1 | 2 | 3) =>
                  handleLetterMultiplierChange(i, mult)
                }
                toggleIsBlank={() => toggleBlank(i)}
                key={`${l}-${i}`}
              />
            ))}
          </div>
          <div className="modal-actions">
          <button
            onClick={() => props.onConfirm({...word,score:getWordScore(word)})}
            className="confirm-button"
          >
            Confirm
          </button>
</div>
        </div>
      </Modal>
    </>
  );
}

type LetterRowProps = {
  data: TileType;
  toggleMultiplier: (n: 1 | 2 | 3) => void;
  toggleIsBlank: () => void;
};
function LetterRow(props: LetterRowProps) {
  const {
    data: { letter, multiplier, isBlank },
    toggleMultiplier,
    toggleIsBlank,
  } = props;
  return (
    <div className={"letter-row"}>
      <div className={"letter-tile"} style={{ aspectRatio: 1 }}>
        {letter.toUpperCase()}
      </div>
      <div className={"letter-options"}>
        <button
          style={{ aspectRatio: 1 }}
          className={`${multiplier === 2 ? "selected" : ""}`}
          onClick={() => toggleMultiplier(multiplier === 2 ? 1 : 2)}
        >
          DL
        </button>
        <button
          style={{ aspectRatio: 1 }}
          className={`${multiplier === 3 ? "selected" : ""}`}
          onClick={() => toggleMultiplier(multiplier === 3 ? 1 : 3)}
        >
          TL
        </button>
        <button
          className={`${isBlank ? "selected" : ""}`}
          onClick={() => toggleIsBlank()}
        >
          blank
        </button>
      </div>
    </div>
  );
}
