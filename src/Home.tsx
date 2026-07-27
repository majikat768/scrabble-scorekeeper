import { useState } from "react";
import Modal from "./ui/Modal";
import { ChevronRight, Trash2 } from "lucide-react";
import { nanoid } from "nanoid/non-secure";
import { LOCAL_STORAGE_KEY, type GameType, type PlayerType } from "./types";
import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();

  const [showNewGameModal, setShowNewGameModal] = useState<boolean>(false);
  const games = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");

  const handleStartGame = (players: PlayerType[]) => {
    const game: GameType = {
      id: nanoid(12),
      createdAt: Date.now(),
      players,
    };
    const games = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
    games.push(game);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(games));

    navigate(`/game/${game.id}`);
  };

  return (
    <>
      <button onClick={() => setShowNewGameModal(true)}>New Game</button>
      <div className="games-list">
        {games.map((g: GameType) => (
          <div
            className="game-button"
            key={g.id}
            onClick={() => navigate(`/game/${g.id}`)}
          >
            <div className="players-names">
              <div className="date">
                <b>{new Date(g.createdAt).toLocaleDateString()}</b>
              </div>
              {g.players.map((p: PlayerType) => (
                <div style={{ display: "flex" }}>{p.name}</div>
              ))}
            </div>
            <ChevronRight className={"game-button-icon"} />
          </div>
        ))}
      </div>
      <div className="main-footer">
        <a href="https://scrabble.merriam.com/" target="_blank">
          Dictionary
        </a>
        <div className="to-do">
          <ul>TODO:
            <li>allow delete games + clear cache</li>
            <li>editing words</li>
            <li>game over condition</li>
          </ul>
        </div>
      </div>
      {showNewGameModal && (
        <Modal
          onClose={() => {
            setShowNewGameModal(false);
          }}
        >
          <NewGame handleStart={handleStartGame} />
        </Modal>
      )}
    </>
  );
}

type NewGameProps = {
  handleStart: (players: PlayerType[]) => void;
};

function NewGame(props: NewGameProps) {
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
              <button onClick={() => handleDeletePlayer(p.id)}>
                <Trash2 />
              </button>
            </div>
          );
        })}
        <div className="new-game-actions">
          <button onClick={() => handleAddPlayer()}>Add Player</button>
          <button onClick={() => props.handleStart(players)}>Begin</button>
        </div>
      </div>
    </>
  );
}
