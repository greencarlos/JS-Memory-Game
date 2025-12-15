const gameBoard = document.getElementById("game-board");
const restartBtn = document.getElementById("restart-btn");
const icons = ["🍎", "🍌", "🍇", "🍒", "🍍", "🥑", "🍓", "🍉"];

let cards = [...icons, ...icons];
let flippedCards = [];
let lockBoard = false;

let attempts = 0;
const scoreDisplay = document.createElement("p");

document.body.insertBefore(scoreDisplay, gameBoard);

restartBtn.addEventListener("click", () => {
	attempts = 0;
	updateScore();
	flipCards = [];
	lockBoard = false;
	createBoard();
});

function updateScore() {
	scoreDisplay.textContent = `Attempts: ${attempts}`;
}

function shuffle(array) {
	return array.sort(() => Math.random() - 0.5);
}

function flipCard() {
	if (lockBoard || this.classList.contains("flipped")) return;

	this.classList.add("flipped");
	flippedCards.push(this);
	if (flippedCards.length === 2) {
		checkMatch();
	}
}

function createBoard() {
	gameBoard.textContent = "";

	shuffle(cards).forEach((icon) => {
		const card = document.createElement("div");
		card.classList.add("card");
		card.textContent = icon;
		card.dataset.icon = icon;
		card.addEventListener("click", flipCard);
		gameBoard.appendChild(card);
	});
}

function checkMatch() {
	const [card1, card2] = flippedCards;
	attempts++;
	updateScore();

	if (card1.dataset.icon === card2.dataset.icon) {
		flippedCards = [];
		checkWin();
	} else {
		lockBoard = true;
		setTimeout(() => {
			card1.classList.remove("flipped");
			card2.classList.remove("flipped");
			flippedCards = [];
			lockBoard = false;
		}, 1000);
	}
}

function checkWin() {
	const allFlipped = [...document.querySelectorAll(".card")].every((card) =>
		card.classList.contains("flipped")
	);

	if (allFlipped) {
		setTimeout(() => alert(`You won in ${attemps} attemps`), 800);
	}
}

updateScore();
createBoard();
