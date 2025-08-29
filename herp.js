const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel img');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;

function updateCarousel() {
  track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  updateCarousel();
});



 const input = document.getElementById("myInput");
  input.focus(0);                     
  input.setSelectionRange(1, 0); 
