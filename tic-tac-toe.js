window.addEventListener("DOMContentLoaded", () => {
    const squares = document.querySelectorAll("#board div");
    const statusDiv = document.getElementById("status");
    const newGameBtn = document.querySelector(".btn");
    let currentPlayer = "X";

    // Exercise 4:
    // Winning combinations are defined first so they can be used in checkWinner function later in the code
    const winningCombos = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // columns
        [0,4,8],[2,4,6]          // diagonals
    ];

    // Exercise 1: Layout the board and add the square class to each div
    for (let i = 0; i < squares.length; i++) {
        squares[i].classList.add("square");
        // Exercise 3: Add hover effect to change the look of the square on mouseover
        squares[i].addEventListener("mouseover", function() {
            this.classList.add("hover");
        });
        squares[i].addEventListener("mouseout", function() {
            this.classList.remove("hover");
        });

        //Exercise 2: Handle click events to place X or O
        squares[i].addEventListener("click", function() {

            //Exercise 6: Prevent clicking on already filled squares or after game is won 
            if (squares[i].textContent === "" && !statusDiv.classList.contains("you-won")) {
                squares[i].textContent = currentPlayer;
                squares[i].classList.add(currentPlayer);

            //Exercise 4: Check for winner after each move
                if (checkWinner()) {
                    statusDiv.textContent = `Congratulations! ${currentPlayer} is the Winner!`;
                    statusDiv.classList.add("you-won");
                } else {

                    //Exercise 2: Alternate each players turns
                    currentPlayer = currentPlayer === "X" ? "O" : "X";
                    statusDiv.textContent = `Player ${currentPlayer}'s turn`;
                }
            }
        });
    }

    // Exercise 5: Reset the game after clicking the New Game button
    newGameBtn.addEventListener("click", function() {
        for (let i = 0; i < squares.length; i++) {
            squares[i].textContent = "";
            squares[i].classList.remove("X","O");
        }
        currentPlayer = "X";
        statusDiv.textContent = "Player X's turn";
        statusDiv.classList.remove("you-won");
    });

    // Exercise 4: Check for the winner function
    function checkWinner() {
        for (let i = 0; i < winningCombos.length; i++) {
            const [a,b,c] = winningCombos[i];
            if (squares[a].textContent !== "" &&
                squares[a].textContent === squares[b].textContent &&
                squares[a].textContent === squares[c].textContent) {
                return true;
            }
        }
        return false;
    }
});
