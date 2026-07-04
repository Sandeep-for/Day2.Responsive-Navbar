const hamburger = document.querySelector(".hamburger");
const navliks = document.querySelector(".nav-links");
const icon = document.querySelector(".hamburger i");

hamburger.addEventListener("click", () =>{
    navLinks.classList.toggle("active");
    if(navLinks.classList.contains("active")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    }else{
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});
const links = document.querySelectorAll(".nav-links a");
links.forEach(link=>{
    link.addEventListener("click", ()=>{
        navLinks.classList.remove("active");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
})