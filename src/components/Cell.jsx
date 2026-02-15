import './Cell.css'

export default function Cell({ value, onClick, isWinning }) {
  return (
    <button
      className={`cell ${value ? `cell--${value.toLowerCase()}` : ''} ${isWinning ? 'cell--winning' : ''}`}
      onClick={onClick}
      disabled={!!value}
      aria-label={value ? `Célula com ${value}` : 'Célula vazia'}
    >
      {value}
    </button>
  )
}
