// Wait for the page (DOM) to fully load
window.addEventListener("DOMContentLoaded", () => {
  // Get all the divs inside the board
  const squares = document.querySelectorAll("#board div");

  // Loop through each div and add the "square" class
  for (let i = 0; i < squares.length; i++) {
    squares[i].classList.add("square");
  }
});

