"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Player = "X" | "O" | null

export default function TicTacToe() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [winner, setWinner] = useState<Player | "draw" | null>(null)

  const checkWinner = (squares: Player[]): Player | "draw" | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }

    if (squares.every((square) => square !== null)) {
      return "draw"
    }

    return null
  }

  const handleClick = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? "X" : "O"
    setBoard(newBoard)
    setIsXNext(!isXNext)

    const gameWinner = checkWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setWinner(null)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg, #39375b 0%, #745c97 50%, #dc6acf 100%)" }}
    >
      <Card className="p-8 shadow-2xl border-4" style={{ borderColor: "#f5b0cb", backgroundColor: "#c4bbb8" }}>
        <div className="flex flex-col items-center gap-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2" style={{ color: "#39375b" }}>
              Tic-Tac-Toe
            </h1>
            {!winner && (
              <p className="text-xl font-medium" style={{ color: "#745c97" }}>
                Player {isXNext ? "X" : "O"}
                {"'"}s Turn
              </p>
            )}
            {winner && winner !== "draw" && (
              <p className="text-2xl font-bold animate-bounce" style={{ color: "#dc6acf" }}>
                🎉 Player {winner} Wins! 🎉
              </p>
            )}
            {winner === "draw" && (
              <p className="text-2xl font-bold" style={{ color: "#745c97" }}>
                {"It's a Draw!"}
              </p>
            )}
          </div>

          {/* Game Board */}
          <div className="grid grid-cols-3 gap-3">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleClick(index)}
                className="w-24 h-24 text-5xl font-bold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
                style={{
                  backgroundColor: cell ? (cell === "X" ? "#f5b0cb" : "#dc6acf") : "#fff",
                  color: cell ? "#39375b" : "transparent",
                  border: `4px solid ${cell ? "#745c97" : "#c4bbb8"}`,
                  cursor: cell || winner ? "not-allowed" : "pointer",
                  opacity: cell || !winner ? 1 : 0.6,
                }}
                disabled={!!cell || !!winner}
              >
                {cell}
              </button>
            ))}
          </div>

          {/* Reset Button */}
          <Button
            onClick={resetGame}
            size="lg"
            className="text-lg font-semibold px-8 shadow-lg hover:scale-105 transition-transform"
            style={{
              backgroundColor: "#745c97",
              color: "#fff",
            }}
          >
            New Game
          </Button>

          {/* Score Display */}
          <div className="flex gap-8 mt-2">
            <div className="text-center px-6 py-3 rounded-lg shadow" style={{ backgroundColor: "#f5b0cb" }}>
              <p className="text-sm font-medium" style={{ color: "#39375b" }}>
                Player X
              </p>
              <p className="text-2xl font-bold" style={{ color: "#39375b" }}>
                ✕
              </p>
            </div>
            <div className="text-center px-6 py-3 rounded-lg shadow" style={{ backgroundColor: "#dc6acf" }}>
              <p className="text-sm font-medium" style={{ color: "#39375b" }}>
                Player O
              </p>
              <p className="text-2xl font-bold" style={{ color: "#39375b" }}>
                ○
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
