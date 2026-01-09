const hamBurger=document.querySelector('.hamburger');
const navList=document.querySelector('.navlist');
hamBurger.addEventListener('click',()=>{
  navList.classList.toggle('navlist-active');
});