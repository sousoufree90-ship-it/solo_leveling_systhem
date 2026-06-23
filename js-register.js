let tempAvatarData = null;

document.addEventListener("DOMContentLoaded", () => {
    let savedAvatar = localStorage.getItem("tempAvatar");
    if (!savedAvatar) {
        window.location.href = "avatar.html"; 
    } else {
        tempAvatarData = JSON.parse(savedAvatar);
    }
});

// تظهير البلاكا الكبيرة LET'S GO HERO
function triggerHeroModal() {
    let name = document.getElementById("input-name").value.trim();
    let age = document.getElementById("input-age").value;

    if (!name || !age) {
        alert("يا غالي اكتب اسمك وعمرك أولاً باش تفتح السيستم!");
        return;
    }

    document.getElementById("hero-modal").classList.remove("hidden-modal");
}

// الكود المصلح اللي يدمج كل شيء ويبعثك للسيستم
function enterSystemMain() {
    let name = document.getElementById("input-name").value.trim();
    let age = document.getElementById("input-age").value;
    let hClass = document.getElementById("input-class").value;

    let fullPlayerState = {
        isRegistered: true,
        name: name,
        age: age,
        hunterClass: hClass,
        avatarFeatures: tempAvatarData.avatarFeatures,
        avatarHair: tempAvatarData.avatarHair,
        avatarBody: tempAvatarData.avatarBody,
        avatarUrl: tempAvatarData.avatarUrl,
        level: 1, xp: 0, nextLevelXp: 100,
        str: 10, int: 10, agi: 10, wil: 10,
        penaltyActive: false, timeLeft: 86400,
        workoutDayCount: 1, lastWorkoutDate: null, rank: "F"
    };

    // حفظ الداتا الكاملة
    localStorage.setItem("soloLevelingState", JSON.stringify(fullPlayerState));
    
    // تنظيف الميموري المؤقتة
    localStorage.removeItem("tempAvatar"); 

    // هوني الإنتقال الأكيد لباج السيستم
    window.location.href = "system.html";
}
function toggleMusic() {
    let music = document.getElementById("bg-music");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

// باش تبدا الغناية تخدم أوتوماتيك أول ما المستخدم يعمل أول Click في الباج
document.addEventListener("click", () => {
    let music = document.getElementById("bg-music");
    if (music.paused) {
        music.play();
    }
}, { once: true });
function saveIdentityAndProceed() {
    let name = document.getElementById("hunter-name").value;
    
    // التثبت: لو الاسم فارغ، يخرج مساج وما يتعداش
    if (name.trim() === "") {
        alert("⚠️ [SYSTEM WARNING]: You must enter a Hunter Name to proceed!");
        return; // هنا الكود ياقف وما يهزكش للباج اللي بعدها
    }

    localStorage.setItem("hunterName", name);
    // ... باقي الـ setItem
    window.location.href = "avatar.html";
}