package com.tictactoe.controller;

import com.tictactoe.game.Game;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/game")
public class GameController {

    private final Game game = new Game();

    @PostMapping("/move")
    public String makeMove(@RequestParam int row,
                           @RequestParam int col) {

        boolean success = game.makeMove(row, col);

        if (!success) {
            return "Invalid move";
        }

        if (game.checkWinner()) {
            return "Player " + game.getCurrentPlayer() + " wins!";
        }

        if (game.isDraw()) {
            return "Game Draw!";
        }

        char player = game.getCurrentPlayer();

        game.switchPlayer();

        return "Move successful. Next player: " + game.getCurrentPlayer();
    }

    @PostMapping("/reset")
    public String resetGame() {

        game.reset();

        return "Game restarted. Player X's turn.";
    }
}
