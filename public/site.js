document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-lead-form]').forEach(form=>{
    const button=form.querySelector('button[type="submit"]');
    const phone=form.querySelector('input[name="Mobile Number"]');

    if(phone){
      phone.addEventListener('input',()=>{
        const digits=phone.value.replace(/\D/g,'');
        phone.setCustomValidity(digits.length && (digits.length<10 || digits.length>15)
          ? 'Please enter a valid mobile number with 10 to 15 digits.'
          : '');
      });
    }

    // Use the browser's native POST form submission to FormSubmit.
    // Do not use fetch/AJAX: cross-origin browser requests can fail with CORS/network errors.
    form.addEventListener('submit',event=>{
      if(!form.reportValidity()){
        event.preventDefault();
        return;
      }
      if(button){
        button.disabled=true;
        button.textContent='Sending…';
      }
    });
  });

  const toggle=document.querySelector('[data-menu-toggle]');
  if(toggle) toggle.addEventListener('click',()=>{
    const nav=document.querySelector('[data-mobile-nav]');
    if(nav) nav.hidden=!nav.hidden;
  });
});