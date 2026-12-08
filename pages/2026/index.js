const body = document.querySelector('body');
const h1 = document.querySelector('h1');

// sounds
const pizzaTheme = new Audio('./assets/sounds/pizza-theme.mp3');
const sound = new Audio('./assets/sounds/sound.mp3');

const container = document.getElementById('container');
const imageLeft = document.getElementById('image-left');
const imageRight = document.getElementById('image-right');

// video
const videoContainer = document.getElementById('video-container');
const video = document.getElementById('video');
const returnButton = document.getElementById('return-button');

returnButton.addEventListener('click', hideVideo);

const wheel = document.getElementById('wheel');

const spinButton = document.getElementById('spin-button');
spinButton.addEventListener('click', () => {
    pizzaTheme.play();
    spinWheel();
});

function spinWheel() {
    wheel.classList.add('spin-one');

    setTimeout(() => {
       spinButton.addEventListener('click', () => {
        pizzaTheme.pause();
        sound.play();
        displayVideo();
       }) 
    }, 3000);

    setTimeout(() => {
       wheel.classList.add('spin-two')

        spinButton.addEventListener('mouseenter', () => {
            spinButton.textContent = 'Aha';
        });
        spinButton.addEventListener('mouseleave', () => {
            spinButton.textContent = 'SPIN';
        });
    }, 9000);

    setTimeout(() => {
       wheel.classList.add('spin-three')
    }, 10500);

    setTimeout(() => {
       wheel.classList.add('spin-four')
    }, 11500);

    setTimeout(() => {
       wheel.classList.add('spin-five')
    }, 13000);

    setTimeout(() => {
        wheel.classList.add('spin-fr')

        imageLeft.classList.add('show');
        imageRight.classList.add('show');
    }, 15000);
}

function displayVideo() {
    body.classList.remove('light');
    body.classList.add('dark');

    h1.style.display = 'none';

    container.style.display = 'none';

    videoContainer.style.display = 'flex';
    videoContainer.style.flexDirection = 'column';
    videoContainer.style.justifyContent = 'center';
    videoContainer.style.alignItems = 'center';
}

function hideVideo() {
    body.classList.remove('dark');
    body.classList.add('light');

    h1.style.display = 'block';

    container.style.display = 'flex';

    videoContainer.style.display = 'none';

    video.pause();

    pizzaTheme.play();
}