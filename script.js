let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winPatterns = [
	[0,1,2],
	[0,4,8],
	[0,3,6],
	[1,4,7],
	[2,5,8],
	[2,4,6],
	[3,4,5],
	[6,7,8]
];

const disableBoxes = () => {
	for (let box of boxes) {
		box.disabled = true;
	}
};

const enableBoxes = () => {
	for (let box of boxes) {
		box.disabled = false;
		box.innerText = "";
	}
};

const showWinner = (winner) => {
    if(winner === "X"){
        msg.style.color = "#3c4f76";
    }
    else{
        msg.style.color = "#9e2a2b";
    }
	msg.innerText = `Congratulations, Winner is ${winner}`;
	msgContainer.classList.remove("hide");
	disableBoxes();
};

const gameDraw = () => {
	msg.innerText = `Game was a Draw.`;
	msgContainer.classList.remove("hide");
	disableBoxes();
};

const checkWinner = () => {
	for ([a, b, c] of winPatterns) {
		let v1 = boxes[a].innerText;
		let v2 = boxes[b].innerText;
		let v3 = boxes[c].innerText;

		if (v1 != "" && v2 != "" && v3 != "") {
			if (v1 === v2 && v2 === v3) {
				showWinner(v1);
				return true;
			}
		}
	}
};

const resetGame = () => {
	turnO = true;
	count = 0;
	enableBoxes();
	msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
	box.addEventListener("click", () => {
		if (turnO) {
			box.innerText = "O";
			box.style.color = "#9e2a2b";
			turnO = false;
		} else {
			box.innerText = "X";
			box.style.color = "#3c4f76";
			turnO = true;
		}

		box.disabled = true;
		count++;

		let isWinner = checkWinner();

		if (count === 9 && !isWinner) {
			gameDraw();
		}
	});
});

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);
