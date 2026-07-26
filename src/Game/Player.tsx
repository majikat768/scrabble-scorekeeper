import { useState } from "react";
import {
  type PlayerType,
  type WordType,
} from "../types";
import { ChevronDown, ChevronUp, PencilIcon } from "lucide-react";
import NewWord from "./NewWord";

type PlayerProps = {
  playerData: PlayerType;
  isPlaying: boolean;
  handleEditPlayerName: (id: string) => void;
  handleSetCurrentPlayer: (id: string) => void;
};

export default function Player(props: PlayerProps) {
  const {
    playerData: { id, name, score, words },
    isPlaying,
    handleEditPlayerName,
    handleSetCurrentPlayer,
  } = props;
  const Icon = isPlaying ? ChevronUp : ChevronDown;
  const [playingWord, setPlayingWord] = useState(false);

  return (
    <div className="player-section" key={id}>
      <div className="player-button">
        <div className="player-name">
          <PencilIcon
            className="edit-icon"
            onClick={() => handleEditPlayerName(id)}
          />
          {name}
        </div>
        <span>Score: {score}</span>
        <button
          className={"player-button-icon"}
          onClick={() => {
            handleSetCurrentPlayer(id);
          }}
        >
          <Icon size={32} />
        </button>
      </div>
      <div className={`player-data ${isPlaying ? "open" : "closed"}`}>
        <div className="player-data-content">
          <div className="words-list">
            <div className="word-row">
              <b>Word:</b>
              <b>Score:</b>
            </div>
            {words.map((w: WordType, i: number) => (
              <section className="word-row" key={`${w.word}-${w.score}-${i}`}>
                <div>{w.word}</div>
                <div>{w.score}</div>
              </section>
            ))}
          </div>
          <button onClick={()=>{setPlayingWord(true); console.log(playingWord)}}>Play New Word</button>
          {playingWord && (
            <NewWord onClose={()=>setPlayingWord(false)}/>
          )}
        </div>
      </div>
    </div>
  );
}