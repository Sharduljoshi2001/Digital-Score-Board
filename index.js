let homeScore = document.getElementById("home-score");
let awayScore = document.getElementById("away-score");
let reset = document.getElementById("reset-btn");
let scoreHome=0;
let scoreAway=0;
function plusOneHome(){
    scoreHome++;
    homeScore.textContent=scoreHome;
}
function plusTwoHome(){
    scoreHome+=2;
    homeScore.textContent=scoreHome;
}
function plusThreeHome(){
    scoreHome+=3;
    homeScore.textContent=scoreHome;
}


function plusOneAway(){
    scoreAway++;
    awayScore.textContent=scoreAway;
}
function plusTwoAway(){
    scoreAway+=2;
    awayScore.textContent=scoreAway;
}
function plusThreeAway(){
    scoreAway+=3;
    awayScore.textContent=scoreAway;
}

function resetScore(){
    scoreHome=0;
    scoreAway=0;
    homeScore.textContent=scoreHome;
    awayScore.textContent=scoreAway;
}

// Timer Variables
let gameTimer = document.getElementById("game-timer");
let shotTimer = document.getElementById("shot-timer");
let periodCounter = document.getElementById("period-counter");
let startPauseBtn = document.getElementById("start-pause-btn");

// Game Timer Variables
let gameTimeInSeconds = 12 * 60; // 12 minutes default
let gameTimerInterval = null;
let isGameRunning = false;

// Shot Clock Variables
let shotTimeInSeconds = 24;
let shotTimerInterval = null;
let isShotRunning = false;

// Period Variables
let currentPeriod = 1;
let maxPeriods = 4;

// Initialize timers display
updateGameTimerDisplay();
updateShotTimerDisplay();

// Game Timer Functions
function toggleGameTimer() {
    if (isGameRunning) {
        pauseGameTimer();
    } else {
        startGameTimer();
    }
}

function startGameTimer() {
    if (gameTimeInSeconds <= 0) return;
    
    isGameRunning = true;
    startPauseBtn.textContent = "PAUSE";
    startPauseBtn.classList.add("active");
    
    gameTimerInterval = setInterval(() => {
        gameTimeInSeconds--;
        updateGameTimerDisplay();
        
        if (gameTimeInSeconds <= 0) {
            endPeriod();
        }
    }, 1000);
}

function pauseGameTimer() {
    isGameRunning = false;
    startPauseBtn.textContent = "START";
    startPauseBtn.classList.remove("active");
    
    if (gameTimerInterval) {
        clearInterval(gameTimerInterval);
        gameTimerInterval = null;
    }
}

function resetGameTimer() {
    pauseGameTimer();
    gameTimeInSeconds = 12 * 60; // Reset to 12 minutes
    updateGameTimerDisplay();
}

function updateGameTimerDisplay() {
    const minutes = Math.floor(gameTimeInSeconds / 60);
    const seconds = gameTimeInSeconds % 60;
    gameTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Change color when time is low
    if (gameTimeInSeconds <= 60) {
        gameTimer.style.color = "#FF6B35";
    } else if (gameTimeInSeconds <= 30) {
        gameTimer.style.color = "#FF0000";
    } else {
        gameTimer.style.color = "#F94F6D";
    }
}

// Shot Clock Functions
function startShotClock() {
    if (isShotRunning) return;
    
    isShotRunning = true;
    
    shotTimerInterval = setInterval(() => {
        shotTimeInSeconds--;
        updateShotTimerDisplay();
        
        if (shotTimeInSeconds <= 0) {
            shotClockViolation();
        }
    }, 1000);
}

function resetShotClock() {
    isShotRunning = false;
    shotTimeInSeconds = 24;
    updateShotTimerDisplay();
    
    if (shotTimerInterval) {
        clearInterval(shotTimerInterval);
        shotTimerInterval = null;
    }
    
    // Remove warning classes
    shotTimer.classList.remove("warning", "critical");
}

function updateShotTimerDisplay() {
    shotTimer.textContent = shotTimeInSeconds.toString().padStart(2, '0');
    
    // Add visual warnings
    shotTimer.classList.remove("warning", "critical");
    if (shotTimeInSeconds <= 5) {
        shotTimer.classList.add("critical");
    } else if (shotTimeInSeconds <= 10) {
        shotTimer.classList.add("warning");
    }
}

function shotClockViolation() {
    resetShotClock();
    alert("Shot Clock Violation! 24 seconds expired.");
}

// Period Functions
function nextPeriod() {
    if (currentPeriod < maxPeriods) {
        currentPeriod++;
        periodCounter.textContent = currentPeriod;
        resetGameTimer();
        resetShotClock();
    } else {
        alert("Game Over! All periods completed.");
    }
}

function endPeriod() {
    pauseGameTimer();
    resetShotClock();
    
    if (currentPeriod < maxPeriods) {
        const proceed = confirm(`Period ${currentPeriod} ended! Start next period?`);
        if (proceed) {
            nextPeriod();
        }
    } else {
        alert("Game Over! Final score - HOME: " + scoreHome + ", GUEST: " + scoreAway);
    }
}

// Enhanced reset function to include timers
function resetAll() {
    resetScore();
    resetGameTimer();
    resetShotClock();
    currentPeriod = 1;
    periodCounter.textContent = currentPeriod;
}

// Auto-start shot clock when points are scored
function plusOneHome(){
    scoreHome++;
    updateScoreDisplay(homeScore, scoreHome);
    resetShotClock();
}
function plusTwoHome(){
    scoreHome+=2;
    updateScoreDisplay(homeScore, scoreHome);
    resetShotClock();
}
function plusThreeHome(){
    scoreHome+=3;
    updateScoreDisplay(homeScore, scoreHome);
    resetShotClock();
}

function plusOneAway(){
    scoreAway++;
    updateScoreDisplay(awayScore, scoreAway);
    resetShotClock();
}
function plusTwoAway(){
    scoreAway+=2;
    updateScoreDisplay(awayScore, scoreAway);
    resetShotClock();
}
function plusThreeAway(){
    scoreAway+=3;
    updateScoreDisplay(awayScore, scoreAway);
    resetShotClock();
}

// Enhanced score display with animation
function updateScoreDisplay(element, newScore) {
    element.classList.add('score-update');
    element.textContent = newScore;
    
    // Remove animation class after animation completes
    setTimeout(() => {
        element.classList.remove('score-update');
    }, 600);
}

