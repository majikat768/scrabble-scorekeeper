import { useState } from "react";
import {
  type PlayedWordType,
  type PlayerType,
} from "../types";
import { ChevronDown, ChevronUp, PencilIcon, Trash2Icon } from "lucide-react";
import NewWord from "./NewWord";

type PlayerProps = {
  playerData: PlayerType;
  isPlaying: boolean;
  handleEditPlayerName: (id: string) => void;
  handleSetCurrentPlayer: (id: string) => void;
  handlePlayWord: (id:string, word:PlayedWordType) => void;
  handleEditWord: (id:string, word:PlayedWordType) => void;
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
        <div>
        <div className="player-data-content">
          <button onClick={()=>{setPlayingWord(true)}}>Play New Word</button>
          <div className="words-list">
            <div className="word-row">
              <b>Word:</b>
              <b>Score:</b>
              {/* <b>Edit:</b> */}
              <b>Delete:</b>
            </div>
            {words.map((w: PlayedWordType, i: number) => (
              <section className="word-row" key={`${w.letters.map(l => l.letter)}-${w.score}-${i}`}>
                <div>{w.letters.map(l => l.letter).join("")}</div>
                <div>{w.score}</div>
                <div><Trash2Icon onClick={() => props.handleEditWord(id,w)}/></div>
                {/* <div><PencilIcon onClick={()=>{}}/></div> */}
              </section>
            ))}
          </div>
          {playingWord && (
            <NewWord onClose={()=>setPlayingWord(false)} onConfirm={(word:PlayedWordType) => { props.handlePlayWord(id, word); setPlayingWord(false);}}/>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}