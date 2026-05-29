const canvas =
    document.getElementById("gameCanvas");

const ctx =
    canvas.getContext("2d");

const scoreText =
    document.getElementById("score");

const startBtn =
    document.getElementById("startBtn");

const restartBtn =
    document.getElementById("restartBtn");

/* Grid Size */

const box = 20;

/* Snake */

let snake = [
    { x: 200, y: 200 }
];

/* Food */

let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};

/* Direction */

let direction = "";

/* Score */

let score = 0;

/* Game */

let game;

/* Draw Game */

function drawGame() {

    /* Background */

    ctx.fillStyle = "black";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    /* Snake */

    for (let i = 0; i < snake.length; i++) {

        ctx.fillStyle =
            i === 0
                ? "#22c55e"
                : "white";

        ctx.fillRect(
            snake[i].x,
            snake[i].y,
            box,
            box
        );
    }

    /* Food */

    ctx.fillStyle = "red";

    ctx.fillRect(
        food.x,
        food.y,
        box,
        box
    );

    /* Snake Head */

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    /* Move */

    if (direction === "LEFT") {
        snakeX -= box;
    }

    if (direction === "UP") {
        snakeY -= box;
    }

    if (direction === "RIGHT") {
        snakeX += box;
    }

    if (direction === "DOWN") {
        snakeY += box;
    }

    /* Eat Food */

    if (
        snakeX === food.x &&
        snakeY === food.y
    ) {

        score++;

        scoreText.innerText = score;

        food = {

            x:
                Math.floor(Math.random() * 20)
                * box,

            y:
                Math.floor(Math.random() * 20)
                * box
        };

    }

    else {

        snake.pop();
    }

    /* New Head */

    const newHead = {

        x: snakeX,
        y: snakeY
    };

    /* Game Over */

    if (

        snakeX < 0 ||
        snakeY < 0 ||

        snakeX >= canvas.width ||
        snakeY >= canvas.height ||

        collision(newHead, snake)

    ) {

        clearInterval(game);

        alert(
            `Game Over! Your Score: ${score}`
        );

        return;
    }

    snake.unshift(newHead);
}

/* Collision */

function collision(head, array) {

    for (let i = 0; i < array.length; i++) {

        if (
            head.x === array[i].x &&
            head.y === array[i].y
        ) {

            return true;
        }
    }

    return false;
}

/* Keyboard Controls */

document.addEventListener(
    "keydown",
    changeDirection
);

function changeDirection(event) {

    const key = event.keyCode;

    if (key === 37 && direction !== "RIGHT") {
        direction = "LEFT";
    }

    else if (
        key === 38 &&
        direction !== "DOWN"
    ) {

        direction = "UP";
    }

    else if (
        key === 39 &&
        direction !== "LEFT"
    ) {

        direction = "RIGHT";
    }

    else if (
        key === 40 &&
        direction !== "UP"
    ) {

        direction = "DOWN";
    }
}

/* Start Game */

startBtn.addEventListener("click", () => {

    clearInterval(game);

    game = setInterval(
        drawGame,
        120
    );
});

/* Restart */

restartBtn.addEventListener("click", () => {

    snake = [
        { x: 200, y: 200 }
    ];

    direction = "";

    score = 0;

    scoreText.innerText = 0;

    food = {

        x:
            Math.floor(Math.random() * 20)
            * box,

        y:
            Math.floor(Math.random() * 20)
            * box
    };

    clearInterval(game);

    game = setInterval(
        drawGame,
        120
    );
});