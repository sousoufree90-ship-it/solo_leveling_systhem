let playerState = {
    name: "Alpha",
    level: 1,
    xp: 0,
    nextLevelXp: 100,
    str: 10,
    int: 10,
    agi: 10,
    wil: 10,
    penaltyActive: false,
    timeLeft: 86400,
    workoutDayCount: 1, 
    lastWorkoutDate: null,
    rank: "F"
};

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("soloLevelingState")) {
        let savedState = JSON.parse(localStorage.getItem("soloLevelingState"));
        if (savedState) {
            if (!savedState.rank || savedState.rank === "undefined") savedState.rank = "F";
            if (!savedState.workoutDayCount) savedState.workoutDayCount = 1;
            playerState = savedState;
        }
    }
    localStorage.setItem("soloLevelingState", JSON.stringify(playerState));
    updateUI();
    generateWorkoutPlan(false);
});

function updateUI() {
    let nameElem = document.getElementById("display-name");
    if (nameElem) {
        nameElem.innerText = playerState.name ? playerState.name.toUpperCase() : "HUNTER";
    }

    document.getElementById("level-val").innerText = playerState.level;
    document.getElementById("rank-val").innerText = playerState.rank;
    document.getElementById("str-val").innerText = playerState.str;
    document.getElementById("int-val").innerText = playerState.int;
    document.getElementById("agi-val").innerText = playerState.agi;
    document.getElementById("wil-val").innerText = playerState.wil;

    let xpPercent = (playerState.xp / playerState.nextLevelXp) * 100;
    let xpBarFill = document.getElementById("xp-bar-fill");
    if (xpBarFill) {
        xpBarFill.style.width = xpPercent + "%";
    }

    updateTimerUI();
}

function completeQuest(statType) {
    if (playerState.penaltyActive) return;

    let checkStageChange = false;
    let checkLevelUp = false; 

    if (statType === 'str') {
        let today = new Date().toDateString();
        if (playerState.lastWorkoutDate !== today) {
            playerState.workoutDayCount += 1;
            playerState.lastWorkoutDate = today;
            checkStageChange = true; 
        }
        playerState.str += 1;
        playerState.agi += 1;
    } else if (statType === 'int') {
        playerState.int += 1;
        playerState.wil += 1;
    }

    playerState.xp += 34;
    
    if (playerState.xp >= playerState.nextLevelXp) {
        playerState.level += 1;
        playerState.xp = playerState.xp - playerState.nextLevelXp;
        playerState.nextLevelXp = Math.floor(playerState.nextLevelXp * 1.2);
        checkLevelUp = true; 
    }

    localStorage.setItem("soloLevelingState", JSON.stringify(playerState));
    updateUI();

    if (checkLevelUp) {
        triggerLevelUpModal();
    } else {
        generateWorkoutPlan(checkStageChange); 
    }
}

function generateWorkoutPlan(triggerAlert = false) {
    let stage = Math.floor((playerState.workoutDayCount - 1) / 5) + 1;
    let ranksArr = ["F", "E", "D", "C", "B", "A", "S", "SS", "SSS"];
    let rankIndex = Math.floor((stage - 1) / 3);
    if (rankIndex >= ranksArr.length) rankIndex = ranksArr.length - 1;
    
    playerState.rank = ranksArr[rankIndex];

    let maxPushups = 100, maxAbs = 100, maxSquats = 100, maxRun = 10;
    let factor = Math.min(0.3 + (stage - 1) * 0.15, 1.0); 

    let totalPushups = Math.round(maxPushups * factor);
    let totalAbs = Math.round(maxAbs * factor);
    let totalSquats = Math.round(maxSquats * factor);
    let totalRun = (maxRun * factor).toFixed(1);

    let sets = 4;
    let pushupsRepsPerSet = Math.round(totalPushups / sets);
    let absRepsPerSet = Math.round(totalAbs / sets);
    let squatsRepsPerSet = Math.round(totalSquats / sets);

    let detailsHtml = `
        <div style="margin-bottom: 5px;">
            <strong style="color:#00f0ff">[ STAGE ${stage} ]</strong> (RANK ${playerState.rank}) | Day ${playerState.workoutDayCount}
        </div>
        • PUSH-UPS: ${totalPushups} Total [${sets}x${pushupsRepsPerSet}]<br>
        • SIT-UPS: ${totalAbs} Total [${sets}x${absRepsPerSet}]<br>
        • SQUATS: ${totalSquats} Total [${sets}x${squatsRepsPerSet}]<br>
        • RUNNING: ${totalRun} Km Non-stop
    `;
    
    let workoutDetailsElem = document.getElementById("workout-details");
    if (workoutDetailsElem) workoutDetailsElem.innerHTML = detailsHtml;
    
    let rankValElem = document.getElementById("rank-val");
    if(rankValElem) rankValElem.innerText = playerState.rank;
}

let restTimeLeft = 60;
let restInterval;
function startRestTimer() {
    clearInterval(restInterval);
    restTimeLeft = 60;
    document.getElementById("rest-timer-container").classList.remove("hidden");
    restInterval = setInterval(() => {
        restTimeLeft--;
        let mins = Math.floor(restTimeLeft / 60);
        let secs = restTimeLeft % 60;
        document.getElementById("rest-timer-val").innerText = (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
        if (restTimeLeft <= 0) {
            clearInterval(restInterval);
            document.getElementById("rest-timer-container").classList.add("hidden");
        }
    }, 1000);
}

let timerInterval = setInterval(() => {
    if (playerState.penaltyActive) return;
    playerState.timeLeft--;
    if (playerState.timeLeft <= 0) {
        playerState.penaltyActive = true;
        playerState.timeLeft = 86400;
    }
    localStorage.setItem("soloLevelingState", JSON.stringify(playerState));
    updateTimerUI();
}, 1000);

function updateTimerUI() {
    let hours = Math.floor(playerState.timeLeft / 3600);
    let minutes = Math.floor((playerState.timeLeft % 3600) / 60);
    let seconds = playerState.timeLeft % 60;
    let timeString = (hours < 10 ? "0" : "") + hours + ":" + (minutes < 10 ? "0" : "") + minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
    let timerElem = document.getElementById("timer-val");
    if(timerElem) timerElem.innerText = timeString;

    let penaltyWin = document.getElementById("penalty-window");
    if (penaltyWin) {
        if (playerState.penaltyActive) penaltyWin.classList.remove("hidden");
        else penaltyWin.classList.add("hidden");
    }
}

function clearPenalty() {
    playerState.penaltyActive = false;
    playerState.timeLeft = 86400;
    localStorage.setItem("soloLevelingState", JSON.stringify(playerState));
    updateUI();
}

function triggerLevelUpModal() {
    document.getElementById("modal-body").innerHTML = `<p style="text-align:center; font-size:20px; color:#00f0ff;">LEVEL UP! Current Level: ${playerState.level}</p>`;
    document.getElementById("modal-title").innerText = `[ SYSTEM EVOLUTION ]`;
    document.getElementById("custom-modal").classList.remove("hidden-modal");
}

function closeCustomModal() { 
    document.getElementById("custom-modal").classList.add("hidden-modal"); 
}
document.addEventListener("DOMContentLoaded", () => {
    // 1. الداتا من الـ Storage
    let savedName = localStorage.getItem("hunterName");
    let savedClass = localStorage.getItem("hunterClass");

    // 2. الاسم (الـ ID: display-name)
    let nameElement = document.getElementById("display-name");
    if (nameElement && savedName) {
        nameElement.innerText = savedName.toUpperCase();
    }
});
function toggleMusic() {
    let music = document.getElementById("bg-music");
    if (!music) return; // نثبتو اللي الـ audio tag موجود

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

// تشغيل تلقائي آمن بعد أول كليك
document.addEventListener("DOMContentLoaded", () => {
    let music = document.getElementById("bg-music");
    
    // محاولة تشغيل الموسيقى أوتوماتيكياً
    music.play().catch(() => {
        // إذا المتصفح بلوكا الـ autoplay، ننتظرو أول حركة من المستخدم باش نشغلوها
        let startAudio = () => {
            music.play();
            document.removeEventListener("click", startAudio);
        };
        document.addEventListener("click", startAudio);
    });
});