import { useParams } from "react-router";
import { LOCAL_STORAGE_KEY, type GameType } from "./types";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function Game() {
  const { id } = useParams();
  const games = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
  const [currentPlayer] = useState<string | null>(null);

  const game: GameType = games.find((g: GameType) => g.id === id);
  if (!game) {
    return <div>Game Not Found</div>;
  }

  const players = game.players;

  return (
    <div className="game">
      {players.map((p) => {
        const Icon = p.id === currentPlayer ? ChevronUp : ChevronDown;
        return (
          <>
            <button className="player">
              <span>{p.id}</span>
              <Icon size={32} className={"player-button-icon"} />
            </button>
          </>
        );
      })}
    </div>
  );
}