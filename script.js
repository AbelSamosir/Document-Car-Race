const score = document.querySelector('.Score');
const startscreen = document.querySelector('.StartScreen');
const gamearea = document.querySelector('.GameArea');

let player = { speed: 5, score: 0 };
let highest = 0;

startscreen.addEventListener('click', start);

let keys = { ArrowUp: false, ArrowDown: false, ArrowRight: false, ArrowLeft: false };

document.addEventListener('keydown', keyDown);
document.addEventListener('keyup', keyUp);

function keyDown(ev) {
    ev.preventDefault();
    keys[ev.key] = true;
}

function keyUp(ev) {
    ev.preventDefault();
    keys[ev.key] = false;
}

function moveLines() {
    let lines = document.querySelectorAll('.Lines');

    lines.forEach(function (item) {
        if (item.y >= 700) {
            item.y = -750;
        }

        item.y += player.speed;
        item.style.top = item.y + 'px';
    });
}

function endGame() {
    player.start = false;
    startscreen.classList.remove('hide');
    gamearea.innerHTML = ''; // Clear the game area
}

function moveCar(car) {
    let other = document.querySelectorAll('.other');
    let carRect = car.getBoundingClientRect(); // Get the car's bounding rectangle

    // Define the car's visible bounding box
    let carBoundingBox = {
        top: carRect.top + 10, // Adjust the values based on your car's shape
        bottom: carRect.bottom - 10,
        left: carRect.left + 10,
        right: carRect.right - 10
    };

    other.forEach(function (item) {
        let itemRect = item.getBoundingClientRect();

        if (
            carBoundingBox.bottom >= itemRect.top &&
            carBoundingBox.top <= itemRect.bottom &&
            carBoundingBox.right >= itemRect.left &&
            carBoundingBox.left <= itemRect.right
        ) {
            console.log('HIT');
            endGame();
        }

        if (item.y >= 750) {
            item.y = -300;
            item.style.left = Math.floor(Math.random() * 350) + 'px';
        }

        item.y += player.speed;
        item.style.top = item.y + 'px';
    });
}

function gamePlay() {
    let car = document.querySelector('.car');
    let road = gamearea.getBoundingClientRect();

    if (player.start) {
        moveLines();
        moveCar(car);

        if (keys.ArrowUp && player.y > road.top + 70) {
            player.y -= player.speed;
        }

        if (keys.ArrowDown && player.y < road.bottom - 70) {
            player.y += player.speed;
        }

        if (keys.ArrowLeft && player.x > 0) {
            player.x -= player.speed;
        }

        if (keys.ArrowRight && player.x < road.width - 50) {
            player.x += player.speed;
        }

        car.style.top = player.y + 'px';
        car.style.left = player.x + 'px';

        window.requestAnimationFrame(gamePlay);
        player.score++;
        score.innerHTML = "Your Score: " + player.score;
    }
}

function Reset() {
    highest = 0;
}

function start() {
    startscreen.classList.add('hide');
    gamearea.innerHTML = '';

    let car = document.createElement('div'); // Create a <div> for the car
    car.setAttribute('class', 'car');
    gamearea.appendChild(car);

    player.start = true;
    player.score = 0;
    player.x = car.offsetLeft;
    player.y = car.offsetTop;

    window.requestAnimationFrame(gamePlay);

    for (x = 0; x < 5; x++) {
        let roadline = document.createElement('div');
        roadline.setAttribute('class', 'Lines');
        roadline.y = x * 150;
        roadline.style.top = roadline.y + 'px';
        gamearea.appendChild(roadline);
    }

    for (x = 0; x < 3; x++) {
        let othercar = document.createElement('div');
        othercar.setAttribute('class', 'other');
        othercar.y = (x + 1) * 350 * -1;
        othercar.style.top = othercar.y + 'px';
        othercar.style.left = Math.floor(Math.random() * 350) + 'px';
        gamearea.appendChild(othercar);
    }
}