//si no fuera por nodeIntegration en webPreferences en main.js, de normal no nos dejaría aplicar este require
//const {ipcRenderer} = require('electron')  //similar al funcionamiento de websockets.

const contactForm = document.querySelector('#contactForm');
const usName = document.querySelector('#usName');
const username = document.querySelector('#userName');
const email = document.querySelector('#usEmail');
const phone = document.querySelector('#usPhone');
const message = document.querySelector('#usMessage');
const btnSend = document.querySelector('#btnSend');
const btnClose = document.querySelector('#btnClose');
const countdownNum = document.querySelector('#countdownNum');

const redirect = 4;
let countdownTimer;

const toggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#navItems');



contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const contact = {
        name: usName.value,
        username: username.value,
        email: email.value,
        phone: phone.value,
        message: message.value
    }
    //ipcRenderer.send('new-task', task); //Se manda algo a electron, ipcMain en main.js escucha ese algo
    const result = await window.api.enviarContact(contact);
    console.log(result);
    if(result.ok){
        console.log('Guardado: ', result.contact);
        openModal();
    }else{
        console.error('Error al guardar: ', result.error);
    }
    contactForm.reset();
});

toggle.addEventListener('click', () => {
    nav.classList.toggle('activo');
    toggle.classList.toggle('open');
})

document.querySelectorAll('.nav-items').forEach((item) => {
    item.addEventListener('click', () => {
        nav.classList.remove('activo');
        toggle.classList.remove('open');
    })
})


function openModal(){
    let remain = redirect;
    countdownNum.textContent = remain;
    document.querySelector('#modal').classList.add('activo');
    countdownTimer = setInterval(() => {
        remain--;
        if(remain > 0){
            countdownNum.textContent = remain;
        }else{
            clearInterval(countdownTimer);
            window.location.href = 'thank-u.html';
        }
    }, 1000);
}

function closeModal(){
    clearInterval(countdownTimer);
    document.querySelector('#modal').classList.remove('activo');
}

btnClose.addEventListener('click', closeModal);