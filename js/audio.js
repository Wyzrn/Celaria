const bgm = new Audio('assets/audio/bgm.mp3');
const clickSound = new Audio('assets/audio/click.mp3');

function playBGM() {
    bgm.loop = true;
    bgm.play();
}

function playClick() {
    clickSound.play();
}