import './GameControls.css'

export default function GameControls({ 
  boardSize, 
  onBoardSizeChange, 
  vsAI, 
  onVsAIChange, 
  onRestart,
  currentTurn,
  winner,
  isDraw
}) {
  const getStatusMessage = () => {
    if (winner) return `Vencedor: ${winner}`;
    if (isDraw) return 'Empate!';
    return `Vez de: ${currentTurn}`;
  }

  return (
    <div className="controls">
      <div className="controls__status" data-winner={!!winner} data-draw={isDraw}>
        {getStatusMessage()}
      </div>
      
      <div className="controls__options">
        <label className="control-group">
          <span>Tabuleiro:</span>
          <select 
            value={boardSize} 
            onChange={(e) => onBoardSizeChange(Number(e.target.value))}
            disabled={!!winner || isDraw}
          >
            <option value={3}>3×3 (Clássico)</option>
            <option value={4}>4×4</option>
          </select>
        </label>
        
        <label className="control-group control-group--toggle">
          <span>vs IA</span>
          <input
            type="checkbox"
            checked={vsAI}
            onChange={(e) => onVsAIChange(e.target.checked)}
            disabled={!!winner || isDraw}
          />
        </label>
      </div>
      
      <button className="btn-restart" onClick={onRestart}>
        Nova partida
      </button>
    </div>
  )
}
