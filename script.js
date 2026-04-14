// MENU
function toggleMenu(){
  const nav = document.getElementById("nav");
  nav.style.display = nav.style.display === "block" ? "none" : "block";
}

// TYPING EFFECT
const text = "Plan Your Dream Travel With Zia Agency ✈";
let i = 0;

function type(){
  if(i < text.length){
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 70);
  }
}
type();

// SCROLL ANIMATION
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden").forEach(el=>observer.observe(el));

// FORM
document.getElementById("form").addEventListener("submit",function(e){
  e.preventDefault();
  alert("Booking Submitted Successfully ✔");
  this.reset();
});

// SCROLL BUTTON
function scrollToBooking(){
  document.getElementById("booking").scrollIntoView({behavior:"smooth"});
}