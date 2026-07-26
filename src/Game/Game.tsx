import { useParams } from "react-router";
import {
  LOCAL_STORAGE_KEY,
  type GameType,
} from "../types";
import { useState } from "react";
import Player from "./Player";

export default function Game() {
  const { id } = useParams();
  const [game, setGame] = useState<GameType>(() => {
    const games = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
    return games.find((g: GameType) => g.id === id);
  });
  const [currentPlayer, setCurrentPlayer] = useState<string | null>(null);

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

      const games = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify(
          games.map((g: GameType) => (g.id === game.id ? updated : g)),
        ),
      );
      return updated;
    });
  };

  return (
    <div className="game">
      {players.map((p) => (
        <Player
          playerData={p}
          isPlaying={p.id === currentPlayer}
          handleEditPlayerName={handleEditPlayerName}
          handleSetCurrentPlayer={handleSetCurrentPlayer}
          key={p.id}
        />
      ))}
    </div>
  );
}

