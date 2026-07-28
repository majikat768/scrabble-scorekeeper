import { useNavigate, useParams } from "react-router";
import {
  LOCAL_STORAGE_KEY,
  updateCachedGame,
  type GameType,
  type PlayedWordType,
  type PlayerType,
} from "../types";
import { useState } from "react";
import Player from "./Player";

export default function Game() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState<GameType>(() => {
    const games = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
    return games.find((g: GameType) => g.id === id);
  });
  const [currentPlayer, setCurrentPlayer] = useState<string | null>(null);
  if (!game) {
    return <div>game not found</div>;
  }

  const handlePlayWord = (playerId: string, newWord: PlayedWordType) => {
    const player = players.find((p) => p.id === playerId);
    if (!player) return;

    setGame((prev) => {
      if (!prev) return prev;
      const updated: GameType = {
        ...prev,
        players: prev.players.map((player) =>
          player.id === playerId
            ? {
                ...player,
                words: [...player.words, newWord],
                score: player.score + newWord.score,
              }
            : player,
        ),
      };
      updateCachedGame(updated);
      return updated;
    });

    const updatedPlayer = {
      ...player,
      words: [...player.words, newWord],
      score: player.score + newWord.score,
    };

    setGame((prev) => {
      return {
        ...prev,
        players: prev.players.map((p) =>
          p.id === playerId ? updatedPlayer : p,
        ),
      };
    });
  };

  const handleSetCurrentPlayer = (id: string) => {
    setCurrentPlayer((prev) => {
      if (prev === id) {
        return null;
      }
      return id;
    });
  };

  if (!game) {
    return <div>Game Not Found</div>;
  }

  const players = game.players;

  const handleEditPlayerName = (id: string) => {
    const p = players.find((p) => p.id === id);
    if (!p) return;
    const newName = window.prompt("enter new name: ", p.name);
    if (!newName?.trim()) return;
    setGame((prev) => {
      if (!prev) return prev;
      const updated: GameType = {
        ...prev,
        players: prev.players.map((p) =>
          p.id === id ? { ...p, name: newName } : p,
        ),
      };

      updateCachedGame(updated);
      return updated;
    });
  };

  const handleDeleteWord = (playerId: string, word: PlayedWordType) => {
    const confirmation = window.confirm(`Are you sure you want to delete ${word.letters.map(l => l.letter).join('')}?`);
    if(!confirmation) return;
    const player = players.find((p) => p.id === playerId);
    if (!player) return;
    const updatedPlayer = {
      ...player,
      words: player.words.filter((w) => w.id !== word.id
      ),
      score: player.score - word.score,
    };
    setGame((prev) => {
      if (!prev) return prev;
      const updated: GameType = {
        ...prev,
        players: prev.players.map((p: PlayerType) =>
          p.id === playerId ? updatedPlayer : p,
        ),
      };
      updateCachedGame(updated);
      return updated;
    });
  };

  const handleDeleteGame = () => {
    const confirmation = window.confirm("are you sure you want to delete this game?");
    if(!confirmation) return;
    const games:GameType[] = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
    localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(games.filter(g => g.id !== id)));
    navigate('/');
  }

  return (
    <>
    <div className="game">
      {players.map((p) => (
        <Player
          playerData={p}
          handlePlayWord={handlePlayWord}
          isPlaying={p.id === currentPlayer}
          handleEditPlayerName={handleEditPlayerName}
          handleSetCurrentPlayer={handleSetCurrentPlayer}
          handleEditWord={(id, word) => handleDeleteWord(id,word)}
          key={p.id}
        />
      ))}
    </div>
    <div className='game-footer'>
      <button onClick={()=>handleDeleteGame()}>Delete Game</button>
      <button onClick={()=>navigate('/')}>Home</button>
    </div>
</>
  );
}
