// Fade animation on scroll
const elements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.classList.add("show");
        }
    });
});

// Form submit
document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("تم إرسال طلب التسجيل بنجاح 🎉 سنتواصل معكم قريباً");
});
