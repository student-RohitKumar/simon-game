let gameSeq = [];
let userSeq = [];
let btns = ["red", "green", "yellow", "blue"];

let started = false;
let level = 0;
let highScore = 0; // High Score variable

let h2 = document.querySelector("#level");
let startBtn = document.querySelector("#start");

// Sound setup
const sounds = {
    red: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound1.mp3"),
    green: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound2.mp3"),
    yellow: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound3.mp3"),
    blue: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound4.mp3"),
    wrong: new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg")
};

function playSound(name) {
    sounds[name].currentTime = 0;
    sounds[name].play();
}

startBtn.addEventListener("click", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});

function btnFlash(btn, color) {
    btn.classList.add("flash");
    playSound(color); // Sound play karna
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function levelUp() {
    userSeq = []; 
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    
    // Thoda delay taaki clear dikhe
    setTimeout(() => {
        btnFlash(randBtn, randColor);
    }, 500);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        playSound("wrong"); // Galat answer pe sound
        if (level > highScore) {
            highScore = level; // High score update
        }
        
        h2.innerHTML = `Game Over! Score: <b>${level - 1}</b> <br> High Score: <b>${highScore - 1}</b> <br> Press 'Start Game' to try again.`;
        
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);
        
        reset();
    }
}

function btnPress() {
    if (!started) return; 
    
    let btn = this;
    let userColor = btn.classList[1]; 
    
    btnFlash(btn, userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}