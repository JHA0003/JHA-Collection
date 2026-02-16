// Mobile menu toggle
const menuBtn = document.createElement('div');
menuBtn.innerHTML = '☰';
menuBtn.style.fontSize = '26px';
menuBtn.style.cursor = 'pointer';
menuBtn.style.display = 'none';
menuBtn.classList.add('menu-btn');

document.querySelector('.nav-inner').appendChild(menuBtn);

const menu = document.querySelector('.menu');
menuBtn.addEventListener('click', ()=>{
    if(menu.style.display === 'flex'){
        menu.style.display='none';
    }else{
        menu.style.display='flex';
        menu.style.flexDirection='column';
        menu.style.position='absolute';
        menu.style.top='70px';
        menu.style.right='20px';
        menu.style.background='white';
        menu.style.padding='15px';
        menu.style.boxShadow='0 10px 25px rgba(0,0,0,0.1)';
        menu.style.borderRadius='12px';
    }
});

// show hamburger on small screens
function checkScreen(){
    if(window.innerWidth < 900){
        menuBtn.style.display='block';
        menu.style.display='none';
    }else{
        menuBtn.style.display='none';
        menu.style.display='flex';
        menu.style.position='static';
    }
}
checkScreen();
window.addEventListener('resize',checkScreen);

// Scroll reveal animation
const cards=document.querySelectorAll('.card');
function reveal(){
    cards.forEach(card=>{
        const top=card.getBoundingClientRect().top;
        if(top < window.innerHeight-60){
            card.style.opacity=1;
            card.style.transform='translateY(0)';
        }
    });
}
cards.forEach(c=>{c.style.opacity=0;c.style.transform='translateY(40px)';c.style.transition='0.6s'});
window.addEventListener('scroll',reveal);
reveal();


