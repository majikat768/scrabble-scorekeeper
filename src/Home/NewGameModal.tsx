import { useState } from "react";
import { Trash2 } from "lucide-react";
import { nanoid } from "nanoid/non-secure";
import { type PlayerType } from "../types";

type NewGameProps = {
  handleStart: (players: PlayerType[]) => void;
};

export default function NewGame(props: NewGameProps) {
  const [players, setPlayers] = useState<PlayerType[]>([
    { name: "player 1", score: 0, id: nanoid(8), words: [] },
    { name: "player 2", score: 0, id: nanoid(8), words: [] },
  ]);

  const handleDeletePlayer = (id: string) => {
    setPlayers((prev) => {
      if (prev.length <= 2) return prev;
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleAddPlayer = () => {
    setPlayers((prev) => {
      if (players.length >= 4) return prev;
      return [
        ...prev,
        { name: "new player", score: 0, id: nanoid(8), words: [] },
      ];
    });
  };

  const handleUpdatePlayer = (newName: string, id: string) => {
    setPlayers((prev) => {
      return prev.map((p) => (p.id === id ? { ...p, name: newName } : p));
    });
  };

  return (
    <>
      <h2>Create New Game:</h2>
      <div className="new-game">
        <h3>Players: {players.length}</h3>
        {players.map((p) => {
          return (
            <div className="row" key={p.id}>
              <input
                type="text"
                value={p.name}
                onChange={(e) => handleUpdatePlayer(e.target.value, p.id)}
              ></input>
              <button onClick={() => handleDeletePlayer(p.id)} disabled={players.length <= 2}>
                <Trash2 />
              </button>
            </div>
          );
        })}
        <div className="new-game-actions">
          <button onClick={() => handleAddPlayer()} disabled={players.length >= 4}>Add Player</button>
          <button onClick={() => props.handleStart(players)}>Begin</button>
        </div>
      </div>
    </>
  );
}
