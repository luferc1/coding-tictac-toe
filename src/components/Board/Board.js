import './Board.css';

import React from 'react';
import Square from '../Square/Square';

class Board extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            squares: Array(9).fill(null),
            xIsNext: true,
        };
    }

    handleClick(i) {
        const squares = this.state.squares.slice();

        if (squares[i]) {
            return;
        }

        if (this.calculateWinner(squares) || squares[i]) {
            return;
        }

        squares[i] = this.state.xIsNext ? 'X' : 'O';

        this.setState({
            squares: squares,
            xIsNext: !this.state.xIsNext
        });

        console.log(`Square ${i} clicked. Current player: ${this.state.xIsNext ? 'X' : 'O'}`);
        console.log("Estado atual do Board.squares: ", squares);
    }

        renderSquare(i) {
            return (
                <Square
                    value={this.state.squares[i]}
                    onClick={() => this.handleClick(i)}
                />
            );

    }
    
    calculateWinner(squares) {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return squares[a];
            }
        }
        return null;
    }

    calculateIsFull(squares) {
        for (let i = 0; i < squares.length; i++) {
            if (squares[i] === null) {
                return false;
            }
        }
        return true;
    }

    resetGame = () => {
        this.setState({
            squares: Array(9).fill(null),
            xIsNext: true
        });
        console.log("Jogo reiniciado. Estado do Board.squares: ", this.state.squares);
    };

    render() {
        const winner = this.calculateWinner(this.state.squares);
        const draw = this.calculateIsFull(this.state.squares);
        let status;
        if (winner) {
            status = 'Vencedor: ' + winner;
        }

        else if (draw) {
            status = 'Jogo Empatado';
        }
         else {
            status = 'Próximo jogador: ' + (this.state.xIsNext ? 'X' : 'O');
        }
        return (
            <>
                <div className="status">
                    {status}
                </div>
                {winner && (
    <div className="winner-animation">
        <img
            src="https://media.giphy.com/media/g9582DNuQppxC/giphy.gif"
            alt="Vitória!"
        />
    </div>
)}
                <div className="board-row">
                    {this.renderSquare(0)}
                    {this.renderSquare(1)}
                    {this.renderSquare(2)}
                </div>
                <div className="board-row">
                    {this.renderSquare(3)}
                    {this.renderSquare(4)}
                    {this.renderSquare(5)}
                </div>
                <div className="board-row">
                    {this.renderSquare(6)}
                    {this.renderSquare(7)}
                    {this.renderSquare(8)}
                </div>

                <button className="reset-button" onClick={this.resetGame}>
                    Novo Jogo
                </button>
            </>
        );
    }
}

export default Board;
