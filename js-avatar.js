document.addEventListener("DOMContentLoaded", () => {
    // 1. نجيبوا العناصر من الـ HTML
    let selectBody = document.getElementById("input-body");
    let avatarImg = document.getElementById("main-avatar-img");

    // 2. نربطوا الـ Event متاع التغيير (Change)
    if (selectBody && avatarImg) {
        selectBody.addEventListener("change", () => {
            let selectedValue = selectBody.value;
            
            if (selectedValue) {
                // نغيروا مسار التصويرة (تأكد إن التصاور في فولدر الصور أو ديريكت)
                // لو التصاور في فولدر 'images' حط: `images/${selectedValue}.webp`
                avatarImg.src = `${selectedValue}.webp`; 
                
                // نظهرو التصويرة ونحيوا الكحولية
                avatarImg.style.display = "block";
                
                // نسيفوا الاختيار باش باج الـ system تقراه
                localStorage.setItem("playerAvatar", selectedValue);
            }
        });
    }
});

// دالة إضافية للاستعمال في بوطون التأكيد (باش تتأكد إن الاختيار تسيف)
function previewAvatar() {
    let selectBody = document.getElementById("input-body");
    if (selectBody && selectBody.value) {
        localStorage.setItem("playerAvatar", selectBody.value);
    }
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
function saveAvatarAndProceed() {
    let selectBody = document.getElementById("input-body");

    // التثبت: لو ما اخترتش حاجة، ياقف
    if (!selectBody.value) {
        alert("⚠️ [SYSTEM WARNING]: You must select a Hunter Style!");
        return; 
    }

    localStorage.setItem("playerAvatar", selectBody.value);
    window.location.href = "system.html";
}