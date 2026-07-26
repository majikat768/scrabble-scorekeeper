export type PlayerType = {
  name: string;
  id: string;
  score: number;
  words: PlayedWordType[];
};

export type GameType = {
  id: string;
  createdAt: number;
  players: PlayerType[];
};

export const LOCAL_STORAGE_KEY = "matk-scrabble-games";

export type LetterType = keyof typeof letterScores;

export type TileType = {
  letter: LetterType;
  score: number;
  multiplier: 1 | 2 | 3;
  isBlank: boolean;
};

export type PlayedWordType = {
  id:string;
  letters: TileType[];
  multiplier: 1 | 2 | 3;
  plusFifty: boolean;
  score: number;
};

export const getLetterScore = (l: LetterType) => letterScores[l];

const letterScores = {
  A: 1,
  B: 3,
  C: 3,
  D: 2,
  E: 1,
  F: 4,
  G: 2,
  H: 4,
  I: 1,
  J: 8,
  K: 5,
  L: 1,
  M: 3,
  N: 1,
  O: 1,
  P: 3,
  Q: 10,
  R: 1,
  S: 1,
  T: 1,
  U: 1,
  V: 4,
  W: 4,
  X: 8,
  Y: 4,
  Z: 10,
};

export const updateCachedGame = (updated: GameType) => {
  const games:GameType[] = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? "[]");
  const index = games.findIndex(g => g.id === updated.id);
  if(index < 0) {
    games.push(updated);
  } else {
    games[index] = updated
  }
  localStorage.setItem(
    LOCAL_STORAGE_KEY,
    JSON.stringify(
      games,
    ),
  );
};
