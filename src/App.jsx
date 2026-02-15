import { useState, useEffect, useCallback, useRef } from 'react'
import Board from './components/Board'
import GameControls from './components/GameControls'
import History from './components/History'
import { checkWinner, isBoardFull, getBestMove } from './utils/gameLogic'
import './App.css'

const STORAGE_KEY = 'jogo-da-velha-history'

function createEmptyBoard(size) {
  return Array(size * size).fill(null)
}

function loadHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveHistory(matches) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(matches.slice(-50)))
  } catch {}
}

export default function App() {
  const [boardSize, setBoardSize] = useState(3)
  const [board, setBoard] = useState(() => createEmptyBoard(3))
  const [currentTurn, setCurrentTurn] = useState('X')
  const [vsAI, setVsAI] = useState(false)
  const [matches, setMatches] = useState(loadHistory)
  const [historyOpen, setHistoryOpen] = useState(false)

  const winner = checkWinner(board, boardSize)
  const isDraw = !winner && isBoardFull(board)
  const gameOver = !!winner || isDraw

  const addMatch = useCallback((match) => {
    setMatches(prev => {
      const next = [...prev, match]
      saveHistory(next)
      return next
    })
  }, [])

  const restart = useCallback(() => {
    setBoard(createEmptyBoard(boardSize))
    setCurrentTurn('X')
  }, [boardSize])

  const handleBoardSizeChange = useCallback((size) => {
    setBoardSize(size)
    setBoard(createEmptyBoard(size))
    setCurrentTurn('X')
  }, [])

  const handleVsAIChange = useCallback((enabled) => {
    setVsAI(enabled)
    setBoard(createEmptyBoard(boardSize))
    setCurrentTurn('X')
  }, [boardSize])

  const makeMove = useCallback((index) => {
    if (board[index] || winner || isDraw) return

    const newBoard = [...board]
    newBoard[index] = currentTurn

    setBoard(newBoard)
    setCurrentTurn(prev => prev === 'X' ? 'O' : 'X')
  }, [board, currentTurn, winner, isDraw])

  // IA joga quando for a vez do O e o modo vs IA está ativo
  useEffect(() => {
    if (!vsAI || currentTurn !== 'O' || winner || isDraw) return

    const timer = setTimeout(() => {
      const move = getBestMove(board, boardSize, 'O')
      makeMove(move)
    }, 400)

    return () => clearTimeout(timer)
  }, [vsAI, currentTurn, board, boardSize, winner, isDraw, makeMove])

  // Salva partida no histórico quando termina (apenas uma vez)
  const hasAddedMatch = useRef(false)
  useEffect(() => {
    if (!gameOver) {
      hasAddedMatch.current = false
      return
    }
    if (hasAddedMatch.current) return
    hasAddedMatch.current = true

    const humanPlayer = 'X'
    let result, winnerPlayer
    if (winner) {
      winnerPlayer = winner
      result = vsAI 
        ? (winner === humanPlayer ? 'win' : 'loss')
        : 'win'
    } else {
      result = 'draw'
      winnerPlayer = null
    }

    addMatch({
      boardSize,
      vsAI,
      result,
      winner: winnerPlayer,
      date: new Date().toISOString()
    })
  }, [gameOver, winner, vsAI, boardSize, addMatch])

  return (
    <div className="app">
      <header className="app__header">
        <h1>Jogo da Velha</h1>
      </header>

      <main className="app__main">
        <GameControls
          boardSize={boardSize}
          onBoardSizeChange={handleBoardSizeChange}
          vsAI={vsAI}
          onVsAIChange={handleVsAIChange}
          onRestart={restart}
          currentTurn={currentTurn}
          winner={winner}
          isDraw={isDraw}
        />

        <Board
          board={board}
          size={boardSize}
          onCellClick={makeMove}
        />
      </main>

      <History
        matches={matches}
        isOpen={historyOpen}
        onToggle={() => setHistoryOpen(prev => !prev)}
      />
    </div>
  )
}
