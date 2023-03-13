window.onload = init();

const pos = { x: 0, y: 0 };
const snakeSize = 5;
const moveLength = 20;
var moveDir = '';

function init() {
    let gameBox = document.getElementById("mainbox");
    document.body.addEventListener("keydown", (e) => {
        keyPressAction(e);
    });
    setInterval(() => {
        switch (moveDir) {
            case 'UP':
                pos['y'] -= moveLength;
                if (pos['y'] < 0)
                    pos['y'] = 500;
                break;
            case 'DOWN':
                pos['y'] += moveLength;
                if (pos['y'] > 500)
                    pos['y'] = 0;
                break;
            case 'LEFT':
                pos['x'] -= moveLength;
                if (pos['x'] < 0)
                    pos['x'] = 500;
                break;
            case 'RIGHT':
                pos['x'] += moveLength;
                if (pos['x'] > 500)
                    pos['x'] = 0;
                break;
            default:
                break;
        }
        snakelogic(gameBox);
        moveSnakeTile();
    }, 100);
}

function snakeTile() {
    let div = document.createElement("div");
    div.classList.add("snake-tile");
    return div;
}

function snakelogic(gameBox) {
    let snakeElem = snakeTile();
    snakeElem.style.top = pos['y'] + 'px';
    snakeElem.style.left = pos['x'] + 'px';
    gameBox.appendChild(snakeElem);
}
function keyPressAction(e) {
    switch (e.code) {
        case 'ArrowUp':
            moveDir = 'UP';
            // pos['y'] -= moveLength;
            break;
        case 'ArrowDown':
            moveDir = 'DOWN';
            // pos['y'] += moveLength;
            break;
        case 'ArrowLeft':
            moveDir = 'LEFT';
            // pos['x'] -= moveLength;
            break;
        case 'ArrowRight':
            moveDir = 'RIGHT';
            // pos['x'] += moveLength;
            break;
        default:
            break;
    }
}

function moveSnakeTile() {
    let snake = document.querySelectorAll(".snake-tile");
    if (snake.length > snakeSize) {
        snake[0].remove();
    }
}