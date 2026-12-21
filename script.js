const form=document.querySelector('#phoneForm');
const input=document.querySelector('#phone');
const wrap=document.querySelector('#inputWrap');
const error=document.querySelector('#err');
const success=document.querySelector('#success');
const button=document.querySelector('#send');

// Raqam bo‘lmagan belgilarni olib tashlaydi.
// +998 kodi ajratiladi; qolgan qism 9 ta raqam bo‘lmasa null qaytaradi.
function normalizePhone(value){
  let digits=String(value).replace(/\\D/g,'');
  if(digits.startsWith('998')) digits=digits.slice(3);
  return digits.length===9 ? digits : null;
}
function clearFeedback(){
  error.textContent=''; success.textContent='';
  wrap.classList.remove('invalid','valid');
  input.setAttribute('aria-invalid','false');
}
input.addEventListener('input',clearFeedback);
form.addEventListener('submit',event=>{
  event.preventDefault(); clearFeedback();
  const normalized=normalizePhone(input.value);
  if(normalized===null){
    wrap.classList.add('invalid');
    error.textContent='Telefon raqam noto‘g‘ri. 9 ta raqam kiriting, masalan: 90 123 45 67.';
    input.setAttribute('aria-invalid','true'); input.focus(); return;
  }
  wrap.classList.add('valid');
  success.textContent=`Raqam formati to‘g‘ri: +998 ${normalized.slice(0,2)} ${normalized.slice(2,5)} ${normalized.slice(5,7)} ${normalized.slice(7)}`;
  button.disabled=true; button.textContent='Tekshirildi ✓';
  window.setTimeout(()=>{button.disabled=false;button.innerHTML='Raqamni tekshirish <span>→</span>';},1400);
});
// Namunaviy raqam tugmalari inputni to‘ldiradi.
document.querySelectorAll('[data-phone]').forEach(item=>item.addEventListener('click',()=>{
  input.value=item.dataset.phone; clearFeedback(); input.focus();
}));
// Konsol uchun oddiy funksional tekshiruvlar.
console.assert(normalizePhone('90 123 45 67')==='901234567');
console.assert(normalizePhone('+998 90 123 45 67')==='901234567');
console.assert(normalizePhone('90-123-45-67')==='901234567');
console.assert(normalizePhone('12345')===null);
