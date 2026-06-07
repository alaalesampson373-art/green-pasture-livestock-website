const menuToggle =
document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () =>{
    navLinks.classList.toggle("active")
});

const reveals = document.querySelectorAll(".reveal");
function revealSections(){
    reveals.forEach(section => {
        const windowHeight= window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;
        const revealpoint = 100;
        if(sectionTop < windowHeight - revealpoint){
            section.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

const form = document.getElementById("contactForm");
form.addEventListener("submit", function(e){
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === ""){
        e.preventDefault();
        alert("please fill in all fields");
        return;
    }
    const emailPattern = / ^[^\s@]+@[^s@]+\.[^\s@]+$/;
    

    

   if (!email.includes("@") || ! email.includes(".")){
    e.preventDefault();
    alert("Please enter a valid email address.");
    return;
   }
    alert("Message submitted succesfully!");
});

const scrollBtn = document.getElementById("scrollToBtn");
window.addEventListener("scroll", () =>{
    if (window.scrollY > 300){
        scrollBtn.style.display = "block";
    }else{
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () =>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
scrollBtn.style.display ="none";