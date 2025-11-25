import Queue from './queue.js'

// --- Model funktioner
const GRID_WIDTH = 30;
const GRID_HEIGHT = 20;
const CELL_SIZE = 20;
const TICK_MS = 200;
const MOVE_LEFT = {x: -1, y: 0};
const MOVE_RIGHT = {x: +1, y: 0};
const MOVE_UP = {x: 0, y: -1};
const MOVE_DOWN = {x: 0, y: 1};

const model = {
    snake: new Queue(),
    direction: MOVE_RIGHT,
    nextDirection: MOVE_RIGHT,
    isAlive: true,
    food: null
}
function initSnake() {
    let startX = Math.floor(GRID_WIDTH / 2);
    let startY = Math.floor(GRID_HEIGHT / 2);
    model.snake.enqueue({x: startX-1, y: startY});
    model.snake.enqueue({x: startX, y: startY});
    model.snake.enqueue({x: startX+1, y: startY});

}
function spawnFood(){
    const x = Math.floor(Math.random() * GRID_WIDTH);
    const y = Math.floor(Math.random() * GRID_HEIGHT);
    model.food = {x, y};

}

// --- View funktioner
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

canvas.width = GRID_WIDTH * CELL_SIZE;
canvas.height = GRID_HEIGHT * CELL_SIZE;

function render() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    let snakeLength = model.snake.size();
    for (let i = 0; i < snakeLength; i++) {
        const segment = model.snake.get(i);
        ctx.fillStyle = 'green';
        const pixelX = segment.x * CELL_SIZE;
        const pixelY = segment.y * CELL_SIZE;
        ctx.fillRect(pixelX, pixelY, CELL_SIZE, CELL_SIZE);
    }
    if(model.food !== null){
        const food = model.food;
        const pixelX = food.x * CELL_SIZE;
        const pixelY = food.y * CELL_SIZE;
        ctx.fillStyle = 'red';
        ctx.fillRect(pixelX, pixelY, CELL_SIZE, CELL_SIZE);
    }
}

// --- Controller funktioner
function tick() {
    if (!model.isAlive) {
        return;
    }
    const length = model.snake.size();
    const head = model.snake.get(length - 1);
    model.direction = model.nextDirection;
    const newHead = {
        x: head.x + model.direction.x,
        y: head.y + model.direction.y
    }
    if (newHead.x < 0 || // Hvis den går ud over griddet til venstre
        newHead.x >= GRID_WIDTH ||  // Hvis den går ud over griddet til højre
        newHead.y < 0 ||  // Hvis den går ud over griddet i bunden
        newHead.y >= GRID_HEIGHT) {  // Hvis den går ud over griddet i toppen
        model.isAlive = false;
        console.log('Game Over');
        return;
    }
    const eating = model.food && newHead.x === model.food.x && newHead.y === model.food.y;
    if (eating){
        model.snake.enqueue(newHead);
        model.food = null;
        spawnFood();
    }
    else{
        model.snake.enqueue(newHead);
        model.snake.dequeue();
    }
    render();
}

window.addEventListener('keydown', event => {
    if (event.key === 'ArrowUp' && model.direction !== MOVE_DOWN){
        model.nextDirection = MOVE_UP
    }
     if (event.key === 'ArrowDown' && model.direction !== MOVE_UP){
        model.nextDirection = MOVE_DOWN
    }
     if (event.key === 'ArrowLeft' && model.direction !== MOVE_RIGHT){
        model.nextDirection = MOVE_LEFT
    }
     if (event.key === 'ArrowRight' && model.direction !== MOVE_LEFT){
        model.nextDirection = MOVE_RIGHT
    }
    
    console.log(event.key);
})

initSnake();
spawnFood();
render();
setInterval(tick, TICK_MS);
//console.log('Snake size:', model.snake.size());
//console.log('Segment 0:', model.snake.get(0));
//console.log('Segment 1:', model.snake.get(1));
//console.log('Segment 2:', model.snake.get(2));