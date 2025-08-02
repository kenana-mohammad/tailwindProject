const mobileBtn = document.querySelector('#btn-mobile');
const menu = document.querySelector('#menu-mobile');
let icon1 = document.querySelector('.icon1');
let icon2 = document.querySelector('.icon2');
let i = document.querySelector('i');
const mobileBtnx = document.querySelector('#btn-mobilex');

mobileBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    mobileBtn.classList.add('hidden');
    mobileBtnx.classList.toggle('hidden');
    mobileBtnx.classList.add('show');



});
mobileBtnx.addEventListener('click', () => {
    // بدّل إظهار القائمة
    menu.classList.toggle('hidden');
    mobileBtn.classList.remove('hidden');

    mobileBtnx.classList.add('hidden');
    mobileBtnx.classList.remove('show');

    console.log(i);

});