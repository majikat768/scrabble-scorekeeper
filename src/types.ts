export type WordType = {
  word:string;
  score:number;
};

export type PlayerType = {
  name: string;
  id: string;
  score: number;
  words: WordType[];
};

export type GameType = {
  id: string;
  createdAt: number;
  players: PlayerType[];
}

export const LOCAL_STORAGE_KEY = 'matk-scrabble-games';