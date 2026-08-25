export type TeamColor = 'green' | 'blue';

export interface Player {
  id: 'player1' | 'player2';
  name: string;
  team: TeamColor;
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  avatar: string;
}

export type QuestionDifficulty = 'mudah' | 'sedang' | 'menantang';

export type QuestionCategory = 
  | 'Pengertian Thaharah'
  | 'Macam & Cara Menyucikan Najis'
  | 'Hadas Kecil & Besar'
  | 'Wudhu (Rukun, Syarat, Batal)'
  | 'Tayamum'
  | 'Mandi Wajib'
  | 'Macam-Macam Air'
  | 'Adab Bersuci & Istinja';

export interface Question {
  id: number;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
  question: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface RoundRecord {
  roundNumber: number;
  activePlayer: 'player1' | 'player2';
  question: Question;
  selectedAnswer: 'A' | 'B' | 'C' | 'D' | null; // null if timeout
  isCorrect: boolean;
  timeSpentSeconds: number;
  ropePositionBefore: number;
  ropePositionAfter: number;
}

export type GameStatus = 'menu' | 'playing' | 'round-review' | 'game-over';
