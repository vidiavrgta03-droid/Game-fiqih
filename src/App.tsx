import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { StartScreen } from './components/StartScreen';
import { TugOfWarArena } from './components/TugOfWarArena';
import { QuestionCard } from './components/QuestionCard';
import { ExplanationModal } from './components/ExplanationModal';
import { ResultScreen } from './components/ResultScreen';
import { StudyGuideModal } from './components/StudyGuideModal';
import { RulesModal } from './components/RulesModal';
import { Player, Question, RoundRecord, GameStatus } from './types';
import { getGameQuestions } from './data/questions';
import { soundManager } from './utils/audio';

export default function App() {
  const TOTAL_ROUNDS = 10;
  const MAX_TUG_STEPS = 4; // -4 = P1 instant win, +4 = P2 instant win

  const [gameStatus, setGameStatus] = useState<GameStatus>('menu');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showStudyGuide, setShowStudyGuide] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);

  // Players State
  const [player1, setPlayer1] = useState<Player>({
    id: 'player1',
    name: 'Ahmad',
    team: 'green',
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    avatar: 'p1',
  });

  const [player2, setPlayer2] = useState<Player>({
    id: 'player2',
    name: 'Fatimah',
    team: 'blue',
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    avatar: 'p2',
  });

  // Game Engine State
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentRoundIndex, setCurrentRoundIndex] = useState<number>(0);
  const [ropePosition, setRopePosition] = useState<number>(0); // -4 (P1 win) to +4 (P2 win)
  const [roundRecords, setRoundRecords] = useState<RoundRecord[]>([]);

  // Current Round State
  const [isAnswerLocked, setIsAnswerLocked] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isCurrentAnswerCorrect, setIsCurrentAnswerCorrect] = useState<boolean>(false);
  const [isCurrentTimeOut, setIsCurrentTimeOut] = useState<boolean>(false);
  const [lastMoveDirection, setLastMoveDirection] = useState<'left' | 'right' | null>(null);

  // Active Player: Alternates every round (Even index -> Player 1, Odd index -> Player 2)
  const activePlayerId: 'player1' | 'player2' = currentRoundIndex % 2 === 0 ? 'player1' : 'player2';
  const activePlayer = activePlayerId === 'player1' ? player1 : player2;
  const opponentPlayer = activePlayerId === 'player1' ? player2 : player1;
  const currentQuestion = questions[currentRoundIndex] || questions[0];

  // Sound Toggle Handler
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundManager.setMuted(nextMute);
  };

  // Start New Game
  const handleStartGame = (p1Name: string, p2Name: string) => {
    const newQuestions = getGameQuestions(TOTAL_ROUNDS);
    setQuestions(newQuestions);

    setPlayer1({
      id: 'player1',
      name: p1Name,
      team: 'green',
      score: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      avatar: 'p1',
    });

    setPlayer2({
      id: 'player2',
      name: p2Name,
      team: 'blue',
      score: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      avatar: 'p2',
    });

    setCurrentRoundIndex(0);
    setRopePosition(0);
    setRoundRecords([]);
    setIsAnswerLocked(false);
    setSelectedAnswer(null);
    setLastMoveDirection(null);
    setGameStatus('playing');
  };

  // Process User Answer
  const handleAnswerSubmit = (optionKey: 'A' | 'B' | 'C' | 'D') => {
    if (isAnswerLocked || !currentQuestion) return;

    setIsAnswerLocked(true);
    setSelectedAnswer(optionKey);
    const isCorrect = optionKey === currentQuestion.correctAnswer;
    setIsCurrentAnswerCorrect(isCorrect);
    setIsCurrentTimeOut(false);

    applyAnswerOutcome(isCorrect, optionKey, false);
  };

  // Process Timeout
  const handleTimeOut = () => {
    if (isAnswerLocked || !currentQuestion) return;

    setIsAnswerLocked(true);
    setSelectedAnswer(null);
    setIsCurrentAnswerCorrect(false);
    setIsCurrentTimeOut(true);

    applyAnswerOutcome(false, null, true);
  };

  // Outcome computation
  const applyAnswerOutcome = (
    isCorrect: boolean,
    chosenOption: 'A' | 'B' | 'C' | 'D' | null,
    timedOut: boolean
  ) => {
    const prevPosition = ropePosition;
    let newPosition = prevPosition;

    if (isCorrect) {
      soundManager.playCorrect();
      soundManager.playPull();

      // Correct answer: Rope moves toward active player
      if (activePlayerId === 'player1') {
        newPosition = Math.max(-MAX_TUG_STEPS, prevPosition - 1);
        setLastMoveDirection('left');
        setPlayer1((prev) => ({
          ...prev,
          score: prev.score + 100,
          correctAnswers: prev.correctAnswers + 1,
        }));
      } else {
        newPosition = Math.min(MAX_TUG_STEPS, prevPosition + 1);
        setLastMoveDirection('right');
        setPlayer2((prev) => ({
          ...prev,
          score: prev.score + 100,
          correctAnswers: prev.correctAnswers + 1,
        }));
      }
    } else {
      soundManager.playWrong();
      soundManager.playPull();

      // Wrong answer or timeout: Rope moves toward opponent
      if (activePlayerId === 'player1') {
        newPosition = Math.min(MAX_TUG_STEPS, prevPosition + 1);
        setLastMoveDirection('right');
        setPlayer1((prev) => ({
          ...prev,
          wrongAnswers: prev.wrongAnswers + 1,
        }));
      } else {
        newPosition = Math.max(-MAX_TUG_STEPS, prevPosition - 1);
        setLastMoveDirection('left');
        setPlayer2((prev) => ({
          ...prev,
          wrongAnswers: prev.wrongAnswers + 1,
        }));
      }
    }

    setRopePosition(newPosition);

    // Save history record
    const record: RoundRecord = {
      roundNumber: currentRoundIndex + 1,
      activePlayer: activePlayerId,
      question: currentQuestion,
      selectedAnswer: chosenOption,
      isCorrect,
      timeSpentSeconds: timedOut ? 20 : 10,
      ropePositionBefore: prevPosition,
      ropePositionAfter: newPosition,
    };

    setRoundRecords((prev) => [...prev, record]);

    // Show Explanation Modal after brief moment
    setTimeout(() => {
      setGameStatus('round-review');
    }, 400);
  };

  // Next Round or Finish
  const handleProceedNextRound = () => {
    // Check instant victory
    const hasInstantWinner = Math.abs(ropePosition) >= MAX_TUG_STEPS;
    const isLastRound = currentRoundIndex + 1 >= TOTAL_ROUNDS;

    if (hasInstantWinner || isLastRound) {
      setGameStatus('game-over');
    } else {
      setCurrentRoundIndex((prev) => prev + 1);
      setIsAnswerLocked(false);
      setSelectedAnswer(null);
      setGameStatus('playing');
    }
  };

  // Compute Winner
  const calculateWinner = (): Player | 'draw' => {
    if (ropePosition < 0) {
      return player1; // Rope is on Player 1's side
    } else if (ropePosition > 0) {
      return player2; // Rope is on Player 2's side
    } else {
      // Exactly in center: compare score, or draw
      if (player1.score > player2.score) return player1;
      if (player2.score > player1.score) return player2;
      return 'draw';
    }
  };

  const currentWinner = calculateWinner();
  const isGameOverThresholdReached = Math.abs(ropePosition) >= MAX_TUG_STEPS || currentRoundIndex + 1 >= TOTAL_ROUNDS;

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white font-sans">
      {/* Navigation Header */}
      <Navbar
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenRules={() => setShowRules(true)}
        onOpenStudyGuide={() => setShowStudyGuide(true)}
        onGoHome={() => setGameStatus('menu')}
        showHomeBtn={gameStatus !== 'menu'}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-4 sm:py-6 flex flex-col justify-start">
        {/* VIEW 1: START / MENU SCREEN */}
        {gameStatus === 'menu' && (
          <StartScreen
            onStartGame={handleStartGame}
            onOpenStudyGuide={() => setShowStudyGuide(true)}
            onOpenRules={() => setShowRules(true)}
          />
        )}

        {/* VIEW 2: ACTIVE GAMEPLAY (Arena + Question Card) */}
        {(gameStatus === 'playing' || gameStatus === 'round-review') && (
          <div className="space-y-4 sm:space-y-5">
            {/* Tug of War Dynamic Visualizer Arena */}
            <TugOfWarArena
              ropePosition={ropePosition}
              maxSteps={MAX_TUG_STEPS}
              player1={player1}
              player2={player2}
              activePlayerId={activePlayerId}
              lastMoveDirection={lastMoveDirection}
              isGameOver={false}
            />

            {/* Question & 4 Options Card */}
            {currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                roundNumber={currentRoundIndex + 1}
                totalRounds={TOTAL_ROUNDS}
                activePlayer={activePlayer}
                onSelectOption={handleAnswerSubmit}
                onTimeOut={handleTimeOut}
                isLocked={isAnswerLocked}
                selectedOption={selectedAnswer}
              />
            )}
          </div>
        )}

        {/* VIEW 3: RESULT SCREEN */}
        {gameStatus === 'game-over' && (
          <div className="space-y-5">
            <TugOfWarArena
              ropePosition={ropePosition}
              maxSteps={MAX_TUG_STEPS}
              player1={player1}
              player2={player2}
              activePlayerId={activePlayerId}
              lastMoveDirection={lastMoveDirection}
              isGameOver={true}
              winner={currentWinner}
            />

            <ResultScreen
              player1={player1}
              player2={player2}
              winner={currentWinner}
              roundRecords={roundRecords}
              ropePosition={ropePosition}
              onPlayAgain={() => handleStartGame(player1.name, player2.name)}
              onGoHome={() => setGameStatus('menu')}
            />
          </div>
        )}
      </main>

      {/* MODAL 1: EXPLANATION MODAL (After every answer / timeout) */}
      {gameStatus === 'round-review' && currentQuestion && (
        <ExplanationModal
          isCorrect={isCurrentAnswerCorrect}
          isTimeOut={isCurrentTimeOut}
          selectedAnswer={selectedAnswer}
          question={currentQuestion}
          activePlayer={activePlayer}
          opponentPlayer={opponentPlayer}
          isLastRoundOrGameOver={isGameOverThresholdReached}
          onNext={handleProceedNextRound}
        />
      )}

      {/* MODAL 2: STUDY GUIDE MODAL */}
      {showStudyGuide && (
        <StudyGuideModal onClose={() => setShowStudyGuide(false)} />
      )}

      {/* MODAL 3: RULES MODAL */}
      {showRules && (
        <RulesModal onClose={() => setShowRules(false)} />
      )}
    </div>
  );
}
