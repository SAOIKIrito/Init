let close = document.getElementById('close');
let names = document.getElementById('names');
let email = document.getElementById('email');
let phone = document.getElementById('phone');
let send = document.getElementById('send');
let hidden = document.getElementsByClassName('hidden')[0];
let discuss = document.getElementById('discuss');
let modalwindow = document.getElementById('window');
let overlay = document.getElementById('overlay');
let form = document.getElementById('contactForm');
let errors = document.getElementsByClassName('errors')[0];
discuss.addEventListener('click', ()=>{
    modalwindow.classList.remove('hidden');
    overlay.classList.remove('hidden');
});
close.addEventListener('click', ()=>{
    modalwindow.classList.add('hidden');
    overlay.classList.add('hidden');
});
form.addEventListener('submit', (event)=>{
    event.preventDefault();
    let namesValue = names.value.trim();
    let emailValue = email.value.trim();
    let phoneValue = phone.value.trim();
    console.log(namesValue, emailValue, phoneValue);
    if(!namesValue|| !emailValue || !phoneValue){
        errors.classList.remove('errors');
        return;
    }
    errors.classList.add('errors');
    modalwindow.classList.add('hidden');
    overlay.classList.add('hidden');
    let token = '8660219426:AAGL3nXU3OJ7GNlBDklTTGSVw3RyybSjUJU';
let chatId = 5159158432;
let sms = document.getElementById('sms');
let url =  `https://api.telegram.org/bot${token}/sendMessage`;
let message = `Имя: ${namesValue}\nПочта: ${emailValue}\nТелефон: ${phoneValue}`;
fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        chat_id: chatId,
        text: message
    })
})
.then(response => response.json())
.then(data => {
    if (data.ok) {
        console.log('Сообщение отправлено');
        sms.classList.remove('sms1');
        names.value = '';
        email.value = '';
        phone.value = '';
        setTimeout(() => {
            sms.classList.add('sms1');
        }, 1500);

    } else {
        console.log('Ошибка:', data.description);
        sms.textContent = 'Данные не отправлены, спуститесь вниз к контактам и перейдите по ссылке.'
        sms.classList.remove('sms1');
        setTimeout(()=>{
            sms.classList.add('sms1');
        }, 3000);
    }
})
.catch(error => {
    console.log('Ошибка сети:', error);
    sms.textContent = 'Данные не отправлены, попробуйте включить VPN'
        sms.classList.remove('sms1');
        setTimeout(()=>{
            sms.classList.add('sms1');
        }, 3000);
});
});
let burgerMenu = document.getElementById('burgerMenu');
let menu = document.getElementsByClassName('menu');
let windowBurger = document.getElementById('windowBurger');
let hidden2 = document.getElementsByClassName('hidden2');
burgerMenu.classList.remove('menu');
burgerMenu.addEventListener('click', ()=>{
    burgerMenu.classList.toggle('menu');
    windowBurger.classList.toggle('hidden2');
});
let a = document.querySelectorAll('a');
a.forEach(link =>{
    link.addEventListener('click', ()=>{
        burgerMenu.classList.remove('menu');
        windowBurger.classList.add('hidden2');

    })
})
let observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        
        }
    });
}, { threshold: 0.2

});
let cards = document.querySelectorAll('.lending');
cards.forEach((card)=>{
    observer.observe(card);
})
let top = document.getElementById('top');
let observer1 = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            top.classList.add('scroll-up');
        } else{
            top.classList.remove('scroll-up');
        }
    });
}, {threshold: 0.5
});
let up = document.getElementById('name');
observer1.observe(up);
let faqRequest1 = document.querySelectorAll('.faq-request1');
let plus = document.getElementsByClassName('plus');
let faqRequest = document.querySelectorAll('.faq-request');
faqRequest.forEach((faq)=>{
    faq.addEventListener('click', ()=>{
        faq.querySelector('.plus').textContent = faq.querySelector('.plus').textContent === "+" ? '-':'+';
        let answer = faq.nextElementSibling;
        answer.classList.toggle('click');
        
})
})



