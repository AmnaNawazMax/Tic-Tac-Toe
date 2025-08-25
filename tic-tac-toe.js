let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let gameContainer = document.querySelector(".container");
let draw = document.querySelector(".draw");
let drawBtn = document.querySelector("#draw-btn");

let playerturnO = true;

let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (playerturnO === true) {
      box.innerText = "O";
      playerturnO = false;
    } else {
      box.innerText = "X";
      playerturnO = true;
    }

    box.disabled = true;
    checkWinner();
    drawGame();
  });
});

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        disabledBoxes();
        showWinner();
        drawGame();
      }
    }
  }
};

const disabledBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

resetBtn.addEventListener("click", () => {
  resetGame();
});

const resetGame = () => {
  playerturnO = true;
  for (let box of boxes) {
    box.innerText = "";
  }
  enableBoxes();
  draw.classList.add("hide");
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
  }
};

newBtn.addEventListener("click", () => {
  newGame();
});

const newGame = () => {
  msgContainer.classList.add("hide");
  gameContainer.classList.remove("hide");
  for (let box of boxes) {
    box.innerText = "";
  }
  enableBoxes();
};

const showWinner = () => {
  msgContainer.classList.remove("hide");
  gameContainer.classList.add("hide");
};

const drawGame = () => {
  let isWinner = checkWinner(); // ya jis function se tum check karti ho
  let isDraw = true;

  boxes.forEach((box) => {
    if (box.innerText === "") {
      isDraw = false; // empty mila to abhi draw nahi ho sakta
    }
  });

  if (!isWinner && isDraw) {
    draw.classList.remove("hide");
    console.log("Game Draw!");
    msgContainer.classList.add("hide");
    gameContainer.classList.add("hide");
    resetBtn.classList.add("hide");
  }
};

drawBtn.addEventListener("click", () => {
  newGame();
  draw.classList.add("hide");
  resetBtn.classList.remove("hide");
});
