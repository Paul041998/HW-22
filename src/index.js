import "./styles/style.scss";

 
const box = document.querySelector('.box');
const btn = document.getElementById('animateBtn');

 
const title = document.querySelector('.title');
window.addEventListener('load', () => {
  title.classList.add('active');  
});

 
btn.addEventListener('click', () => {
  box.classList.toggle('active');
});
