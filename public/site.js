document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-lead-form]').forEach(form=>{
    const button=form.querySelector('button[type="submit"]');
    const phone=form.querySelector('input[name="Mobile Number"]');
    let status=form.querySelector('.form-status');
    if(!status){
      status=document.createElement('p');
      status.className='form-status';
      status.setAttribute('role','status');
      status.setAttribute('aria-live','polite');
      form.appendChild(status);
    }
    if(phone){
      phone.addEventListener('input',()=>{
        const digits=phone.value.replace(/\D/g,'');
        phone.setCustomValidity(digits.length && (digits.length<10 || digits.length>15)
          ? 'Please enter a valid mobile number with 10 to 15 digits.' : '');
      });
    }
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if(!form.reportValidity()) return;
      if(button){button.disabled=true;button.textContent='Sending…';}
      status.textContent='Sending your enquiry securely…';
      status.dataset.state='pending';
      try{
        const endpoint='https://formsubmit.co/ajax/atinteriors51@gmail.com';
        const response=await fetch(endpoint,{
          method:'POST',
          body:new FormData(form),
          headers:{'Accept':'application/json'}
        });
        let result={};
        try{result=await response.json();}catch(_){}
        if(!response.ok || result.success===false || result.success==='false'){
          throw new Error(result.message || 'We could not send your enquiry. Please try again or contact us on WhatsApp.');
        }
        status.textContent='Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.';
        status.dataset.state='success';
        form.reset();
      }catch(error){
        status.textContent=(error && error.message && error.message.includes('Failed to fetch'))
          ? 'Your enquiry could not be sent right now. Please try again or contact us directly on WhatsApp at +91 88518 87693.'
          : (error.message || 'Unable to submit right now. Please contact us on WhatsApp at +91 88518 87693.');
        status.dataset.state='error';
      }finally{
        if(button){button.disabled=false;button.textContent='Send Enquiry';}
      }
    });
  });
  const toggle=document.querySelector('[data-menu-toggle]');
  if(toggle) toggle.addEventListener('click',()=>{
    const nav=document.querySelector('[data-mobile-nav]');
    if(nav) nav.hidden=!nav.hidden;
  });
});