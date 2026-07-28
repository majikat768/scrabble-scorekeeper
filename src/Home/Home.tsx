import { useState } from "react";
import Modal from "../ui/Modal";
import { ChevronRight } from "lucide-react";
import { nanoid } from "nanoid/non-secure";
import { LOCAL_STORAGE_KEY, type GameType, type PlayerType } from "../types";
import { useNavigate } from "react-router";
import NewGame from "./NewGameModal";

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
    <h1>Scr*bble Scorekeeper</h1>
      <button onClick={() => setShowNewGameModal(true)}>New Game</button>
      <div className="games-list">
        <h4 style={{margin:0}}>Previous Games:</h4>
        {games.length === 0 && <span><i>No Games Found</i></span>}
        {games.map((g: GameType) => (
          <div className='game-section'>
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
                <div style={{ display: "flex" }} key={p.id}>{p.name}</div>
              ))}
            </div>
            <ChevronRight className={"game-button-icon"} />
          </div>
          </div>
        ))}
      </div>

      <div className="main-footer">
        <a href="https://scrabble.merriam.com/" target="_blank">
          Dictionary
        </a>
        {/* <div className="to-do">
          <ul>TODO:
            <li>editing words</li>
            <li>game over condition</li>
          </ul>
        </div> */}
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