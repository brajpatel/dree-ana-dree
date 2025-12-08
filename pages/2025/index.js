const body = document.querySelector('body');
const h1 = document.querySelector('h1');

// sounds
const sound = new Audio('./assets/sounds/sound.mp3');

// bops to bop to
const grandmaDestruction = new Audio('./assets/bops/grandma-destruction.mp3');
const grandmaDestroyed = new Audio('./assets/bops/grandma-destroyed.mp3');
const whateverThatMeans = new Audio('./assets/bops/whatever-that-means.mp3');
const bMessage = new Audio('./assets/bops/b-message.mp3');
const strangeThingsHappen = new Audio('./assets/bops/strange-things-happen.mp3');
const lotus = new Audio('./assets/bops/lotus.mp3');
const doYouDreamAboutMe = new Audio('./assets/bops/do-you-dream-about-me.mp3');
const musSour = new Audio('./assets/bops/mus-sour.mp3');
const mahabharat = new Audio('./assets/bops/mahabharat.mp3');
const wall = new Audio('./assets/bops/this-is-gonna-the-wall.mp3');

// cards
const cardContainer = document.getElementById('card-container');

const cardOne = document.getElementById('card-one');
cardOne.addEventListener('mouseenter', () => grandmaDestruction.play());
cardOne.addEventListener('mouseleave', () => grandmaDestruction.pause());

const cardTwo = document.getElementById('card-two');
const textTwo = document.getElementById('text-two');
cardTwo.addEventListener('mouseenter', () => {
    wall.play();
    textTwo.textContent = 'THE WALLLLLLL';
});
cardTwo.addEventListener('mouseleave', () => {
    wall.pause();
    textTwo.textContent = 'This Is Gonna';
});

const cardThree = document.getElementById('card-three');
const textThree = document.getElementById('text-three');
cardThree.addEventListener('mouseenter', () => {
    doYouDreamAboutMe.play();
    textThree.textContent = 'Do You Dream About Me';
});
cardThree.addEventListener('mouseleave', () => {
    doYouDreamAboutMe.pause();
    textThree.textContent = 'Okay...';
});

const cardFour = document.getElementById('card-four');
const textFour = document.getElementById('text-four');
cardFour.addEventListener('mouseenter', () => {
    grandmaDestroyed.play();
    textFour.textContent = 'Grandma (destroyed)';
});
cardFour.addEventListener('mouseleave', () => {
    grandmaDestroyed.pause();
    textFour.textContent = 'Strange Things Happen';
});

const cardFive = document.getElementById('card-five');
const textFive = document.getElementById('text-five');
cardFive.addEventListener('mouseenter', () => {
    musSour.play();
    textFive.textContent = 'Mus Soured'
});
cardFive.addEventListener('mouseleave', () => {
    musSour.pause();
    textFive.textContent = 'Mus Sour';
})

const cardSix = document.getElementById('card-six');
const textSix = document.getElementById('text-six');
cardSix.addEventListener('mouseenter', () => {
    strangeThingsHappen.play();
    textSix.textContent = 'Strange Things Happen'
});
cardSix.addEventListener('mouseleave', () => {
    strangeThingsHappen.pause();
    textSix.textContent = 'Visions';
})

const cardSeven = document.getElementById('card-seven');
const textSeven = document.getElementById('text-seven');
cardSeven.addEventListener('mouseenter', () => {
    whateverThatMeans.play();
    textSeven.textContent = 'Whatever that means'
});
cardSeven.addEventListener('mouseleave', () => {
    whateverThatMeans.pause();
    textSeven.textContent = 'Can u pleej';
})

const cardEight = document.getElementById('card-eight');
const textEight = document.getElementById('text-eight');
cardEight.addEventListener('mouseenter', () => {
    bMessage.play();
    textEight.textContent = 'Birthday!';
});
cardEight.addEventListener('mouseleave', () => {
    bMessage.pause();
    textEight.textContent = '💅🏼';
});

const cardNine = document.getElementById('card-nine');
const textNine = document.getElementById('text-nine');
cardNine.addEventListener('mouseenter', () => {
    mahabharat.play();
    textNine.textContent = 'Star Plus ⭐';
});
cardNine.addEventListener('mouseleave', () => {
    mahabharat.pause();
    textNine.textContent = 'Cho';
});

const cardTen = document.getElementById('card-ten');
const textTen = document.getElementById('text-ten');
cardTen.addEventListener('mouseenter', () => {
    lotus.play();
    textTen.textContent = 'Botus';
});
cardTen.addEventListener('mouseleave', () => {
    lotus.pause();
    textTen.textContent = 'Lotus';
});

const cardEleven = document.getElementById('card-eleven');
const textEleven = document.getElementById('text-eleven');
cardEleven.addEventListener('mouseenter', () => {
    grandmaDestroyed.play();
    textEleven.textContent = 'Grandma (destroyed)';
});
cardEleven.addEventListener('mouseleave', () => {
    grandmaDestroyed.pause();
    textEleven.textContent = 'Do You Chlay About Me';
});

const cardTwelve = document.getElementById('card-twelve');
const textTwelve = document.getElementById('text-twelve');
cardTwelve.addEventListener('mouseenter', () => {
    textTwelve.textContent = 'Always got smth to chay';
});
cardTwelve.addEventListener('mouseleave', () => {
    textTwelve.textContent = 'Why do League';
});
cardTwelve.addEventListener('click', () => {
    sound.play();
    displayVideo();
});

// video
const videoContainer = document.getElementById('video-container');
const video = document.getElementById('video');
const returnButton = document.getElementById('return-button');

returnButton.addEventListener('click', hideVideo);

function displayVideo() {
    body.classList.remove('light');
    body.classList.add('dark');

    h1.style.display = 'none';

    cardContainer.style.display = 'none';

    videoContainer.style.display = 'flex';
    videoContainer.style.flexDirection = 'column';
    videoContainer.style.justifyContent = 'center';
    videoContainer.style.alignItems = 'center';
}

function hideVideo() {
    body.classList.remove('dark');
    body.classList.add('light');

    h1.style.display = 'block';

    cardContainer.style.display = 'flex';

    videoContainer.style.display = 'none';

    video.pause();
}