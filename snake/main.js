
class Snake {

    // Declare initial variable 
    canvas = null;
    ctx = null;
    snakeColor = "green";
    snakeTileSize = { width: 20, height: 20 };
    snakePosition = { x: 0, y: 0 };
    snakeArr = [];
    fruit = { x: 0, y: 0 };
    snakeLength = 0;
    moveDir = null;
    // constructor 
    constructor(width, height) {
        this.boardWidth = width;
        this.boardHeight = height
        this.init();
        this.startGame();

    }

    // Initial setup 
    init() {
        this.canvas = document.getElementById("mycanvas");
        this.canvas.width = this.boardWidth;
        this.canvas.height = this.boardHeight;
        this.ctx = this.canvas.getContext("2d");
        this.snakePosition.x = parseInt(this.boardWidth / 2);
        this.snakePosition.y = parseInt(this.boardHeight / 2);
        this.snakeArr.push(
            { posx: this.snakePosition.x, posy: this.snakePosition.y }
        );
        this.snakeLength = 2;
    }

    // Start game 
    startGame() {
        this.drawSnake();
        this.fruitGenerate();
        this.fruitDraw();
        this.keyStroke();
        this.updateFrame();
        setInterval(()=>{
            this.updateFrame();
        },100);
    }

    // Main Loop 
    updateFrame() {
        this.clearBoard();
        this.moveSnake();
        this.snakeArr.push(
            { posx: this.snakePosition.x, posy: this.snakePosition.y }
        );
        this.gameLogic();
        this.fruitDraw();
        this.drawSnake();
    }

    // Game Controller Key Event Action 
    keyStroke() {
        window.addEventListener("keydown", (e) => {
            let prevDir = this.moveDir;
            let keyCode = e.code;
            if (keyCode == 'ArrowUp' || keyCode == 'KeyW') {
                this.moveDir = "UP";
            }
            else if (keyCode == 'ArrowLeft' || keyCode == 'KeyA') {
                this.moveDir = "LEFT";
            }
            else if (keyCode == 'ArrowDown' || keyCode == 'KeyS') {
                this.moveDir = "DOWN";
            }
            else if (keyCode == 'ArrowRight' || keyCode == 'KeyD') {
                this.moveDir = "RIGHT";
            }

            if (prevDir == 'LEFT' && this.moveDir == 'RIGHT' || prevDir == 'RIGHT' && this.moveDir == 'LEFT') {
                this.moveDir = prevDir;
            }
            else if (prevDir == 'UP' && this.moveDir == 'DOWN' || prevDir == 'DOWN' && this.moveDir == 'UP') {
                this.moveDir = prevDir;
            }
        });
    }

    moveSnake() {
        switch (this.moveDir) {
            case 'UP':
                this.snakePosition.y -= this.snakeTileSize.height;
                this.snakePosition.y = (this.snakePosition.y < 0) ? (this.boardHeight - this.snakeTileSize.height) : this.snakePosition.y;
                break;
            case 'DOWN':
                this.snakePosition.y += this.snakeTileSize.height;
                this.snakePosition.y = (this.snakePosition.y > (this.boardHeight - this.snakeTileSize.height)) ? 0 : this.snakePosition.y;
                break;
            case 'LEFT':
                this.snakePosition.x -= this.snakeTileSize.width;
                this.snakePosition.x = (this.snakePosition.x < 0) ? (this.boardWidth - this.snakeTileSize.width) : this.snakePosition.x;
                break;
            case 'RIGHT':
                this.snakePosition.x += this.snakeTileSize.width;
                this.snakePosition.x = (this.snakePosition.x > (this.boardWidth - this.snakeTileSize.width)) ? 0 : this.snakePosition.x;
                break;
            default:
                break;
        }
        if (this.moveDir == 'UP') {

        }
    }

    // Board Clear Function 
    clearBoard() {
        this.ctx.clearRect(0, 0, this.boardWidth, this.boardHeight);
    }

    // Snake Tile 
    snakeTile(posx, posy) {
        this.ctx.fillStyle = this.snakeColor;
        this.ctx.fillRect(posx, posy, this.snakeTileSize.width, this.snakeTileSize.height);
    }

    // Snake draw 
    drawSnake() {
        if (this.snakeArr.length > this.snakeLength) {
            this.snakeArr.shift();
        }
        this.snakeArr.forEach(e => {
            this.snakeTile(e.posx, e.posy);
        });
    }

    // Generate random fruit 
    fruitGenerate() {
        let flag = false;
        let xlimit = (this.boardWidth - this.snakeTileSize.width);
        let ylimit = (this.boardHeight - this.snakeTileSize.height);
        let x = parseInt(Math.random() * xlimit);
        let y = parseInt(Math.random() * ylimit);
        x = (x <= xlimit && x >= this.snakeTileSize.width) ? (x - (x % this.snakeTileSize.width)) : 0;
        y = (y <= ylimit && y >= this.snakeTileSize.height) ? (y - (y % this.snakeTileSize.height)) : 0;
        this.snakeArr.forEach(e => {
            if (x == e.posx && y == e.posy) {
                flag = true;
            }
        });

        if (flag) {
            this.fruitGenerate();
        } else {
            this.fruit.x = x;
            this.fruit.y = y;
        }
    }

    // Draw Fruit 
    fruitDraw() {
        this.ctx.fillStyle = "blue";
        this.ctx.fillRect(this.fruit.x, this.fruit.y, this.snakeTileSize.width, this.snakeTileSize.height);
    }

    // Snake increamnet logic  
    gameLogic() {
        let flag = false;
        this.snakeArr.forEach(e => {
            if (this.fruit.x == e.posx && this.fruit.y == e.posy) {
                flag = true;
            }
        });
        if (flag) {
            this.snakeLength++;
            this.fruitGenerate();
        }
    }

}

// Execute Snake 
new Snake(600, 600)