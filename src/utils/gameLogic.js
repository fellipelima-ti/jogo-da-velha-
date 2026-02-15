/**
 * Verifica se há um vencedor no tabuleiro
 */
export function checkWinner(board, size) {
  const lines = [];
  
  // Linhas horizontais
  for (let i = 0; i < size; i++) {
    lines.push(board.slice(i * size, (i + 1) * size));
  }
  
  // Colunas verticais
  for (let i = 0; i < size; i++) {
    const col = [];
    for (let j = 0; j < size; j++) {
      col.push(board[j * size + i]);
    }
    lines.push(col);
  }
  
  // Diagonal principal
  const diag1 = [];
  for (let i = 0; i < size; i++) {
    diag1.push(board[i * size + i]);
  }
  lines.push(diag1);
  
  // Diagonal secundária
  const diag2 = [];
  for (let i = 0; i < size; i++) {
    diag2.push(board[i * size + (size - 1 - i)]);
  }
  lines.push(diag2);
  
  for (const line of lines) {
    const first = line[0];
    if (first && line.every(cell => cell === first)) {
      return first;
    }
  }
  
  return null;
}

/**
 * Retorna os índices das células vencedoras (para highlight)
 */
export function getWinningLine(board, size) {
  const lines = [];
  
  // Linhas horizontais
  for (let i = 0; i < size; i++) {
    lines.push(Array.from({ length: size }, (_, j) => i * size + j));
  }
  
  // Colunas verticais
  for (let i = 0; i < size; i++) {
    lines.push(Array.from({ length: size }, (_, j) => j * size + i));
  }
  
  // Diagonal principal
  lines.push(Array.from({ length: size }, (_, i) => i * size + i));
  
  // Diagonal secundária
  lines.push(Array.from({ length: size }, (_, i) => i * size + (size - 1 - i)));
  
  for (const line of lines) {
    const first = board[line[0]];
    if (first && line.every(idx => board[idx] === first)) {
      return line;
    }
  }
  
  return null;
}

/**
 * Verifica se o tabuleiro está cheio (empate)
 */
export function isBoardFull(board) {
  return board.every(cell => cell !== null);
}

/**
 * Algoritmo Minimax para IA (otimizado para 3x3 e 4x4)
 */
export function getBestMove(board, size, player) {
  const opponent = player === 'X' ? 'O' : 'X';
  
  function minimax(board, depth, isMaximizing, alpha = -Infinity, beta = Infinity) {
    const winner = checkWinner(board, size);
    const full = isBoardFull(board);
    
    if (winner === player) return 10 - depth;
    if (winner === opponent) return depth - 10;
    if (full) return 0;
    
    // Limite de profundidade para 4x4 (evita travamento)
    if (size === 4 && depth > 6) return 0;
    
    const emptyIndices = board
      .map((cell, i) => (cell === null ? i : null))
      .filter(i => i !== null);
    
    if (isMaximizing) {
      let maxEval = -Infinity;
      for (const i of emptyIndices) {
        const newBoard = [...board];
        newBoard[i] = player;
        const evalScore = minimax(newBoard, depth + 1, false, alpha, beta);
        maxEval = Math.max(maxEval, evalScore);
        alpha = Math.max(alpha, evalScore);
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const i of emptyIndices) {
        const newBoard = [...board];
        newBoard[i] = opponent;
        const evalScore = minimax(newBoard, depth + 1, true, alpha, beta);
        minEval = Math.min(minEval, evalScore);
        beta = Math.min(beta, evalScore);
        if (beta <= alpha) break;
      }
      return minEval;
    }
  }
  
  const emptyIndices = board
    .map((cell, i) => (cell === null ? i : null))
    .filter(i => i !== null);
  
  let bestScore = -Infinity;
  let bestMove = emptyIndices[0];
  
  for (const i of emptyIndices) {
    const newBoard = [...board];
    newBoard[i] = player;
    const score = minimax(newBoard, 0, false);
    if (score > bestScore) {
      bestScore = score;
      bestMove = i;
    }
  }
  
  return bestMove;
}
