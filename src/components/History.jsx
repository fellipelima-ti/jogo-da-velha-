import './History.css'

export default function History({ matches, isOpen, onToggle }) {
  return (
    <div className={`history ${isOpen ? 'history--open' : ''}`}>
      <button className="history__toggle" onClick={onToggle}>
        Histórico ({matches.length})
      </button>
      {isOpen && (
        <div className="history__list">
          {matches.length === 0 ? (
            <p className="history__empty">Nenhuma partida ainda</p>
          ) : (
            matches.slice().reverse().map((match, i) => (
              <div key={i} className="history__item">
                <span className="history__board">{match.boardSize}×{match.boardSize}</span>
                <span className={`history__result history__result--${match.result}`}>
                  {match.result === 'win' && `Vitória ${match.winner}`}
                  {match.result === 'draw' && 'Empate'}
                  {match.result === 'loss' && `Derrota (${match.winner} venceu)`}
                </span>
                <span className="history__mode">{match.vsAI ? 'vs IA' : '2 jogadores'}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
