import Cell from './Cell'
import { getWinningLine } from '../utils/gameLogic'
import './Board.css'

export default function Board({ board, size, onCellClick, winningLine }) {
  const line = winningLine ?? getWinningLine(board, size)
  
  return (
    <div 
      className="board" 
      style={{ 
        '--size': size,
        gridTemplateColumns: `repeat(${size}, 1fr)`
      }}
    >
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          onClick={() => onCellClick(index)}
          isWinning={line?.includes(index)}
        />
      ))}
    </div>
  )
}
