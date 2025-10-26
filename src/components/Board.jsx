
import { useState } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';

const Board = () => {

  const [game, setGame] = useState(new Chess())

  const onPieceDrop = (sourceSquare, targetSquare, piece) => {
    console.log(sourceSquare, targetSquare, piece)
    // Chess.js logic
    const newGame = new Chess(game.fen());

  

    const move = newGame.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: 'q',
    });

    if (move === null) return false;

    setGame(newGame);
    return true;
  };

  console.log(game.fen())

  const options = {
    position: game.fen(),
    onPieceDrop
  }

  return (
    <div className='w-full max-w-[500px]'>
      <Chessboard {...options} />
    </div>
  );
};

export default Board;
