
const menuBtn = document.querySelector('#menu-btn'); 
const nav = document.querySelector('#main-nav');     

menuBtn.addEventListener('click', function () {
  const isOpen = nav.classList.toggle('open');       
  menuBtn.setAttribute('aria-expanded', isOpen);    
});


const form = document.querySelector('#contact-form');

if (form) {                                         
  form.addEventListener('submit', function (event) {
    event.preventDefault();                          
    let allValid = true;                           
    const fields = form.querySelectorAll('[data-required]');

    fields.forEach(function (field) {
      const errorBox = field.nextElementSibling;     
      const value = field.value.trim();              
      let message = '';

      if (value === '') {
        message = 'هذا الحقل مطلوب';
      } else if (field.type === 'email' && !value.includes('@')) {
        message = 'اكتب بريدًا إلكترونيًا صحيحًا';
      } else if (field.name === 'message' && value.length < 10) {
        message = 'الرسالة قصيرة، اكتب 10 أحرف على الأقل';
      }

      errorBox.textContent = message;               
      field.classList.toggle('invalid', message !== '');
      if (message !== '') { allValid = false; }
    });

    const okBox = document.querySelector('#form-ok');
    okBox.hidden = !allValid;                        
    if (allValid) { form.reset(); }                  
  });
}