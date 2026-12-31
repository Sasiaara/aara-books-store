'use strict';
const config = window.STORE_CONFIG || {};
const books = Array.isArray(window.BOOKS) ? window.BOOKS : [];
const categories = Array.isArray(window.CATEGORIES) ? window.CATEGORIES : [];
let cart = JSON.parse(localStorage.getItem('aara-cart-v1') || '{}');
let activeFilter = 'all';
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN');
const safe = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function title(b){return b.titleTa || b.titleEn || 'தலைப்பிடப்படாத புத்தகம்'}
function renderBooks(){
 const q=document.querySelector('#search').value.trim().toLocaleLowerCase();
 const list=books.filter(b=>{
  const cat=(b.category==='spiritual'?'spirituality':b.category)||'';
  const matchCat=activeFilter==='all'||cat===activeFilter||(Array.isArray(b.categories)&&b.categories.includes(activeFilter));
  const text=[b.titleTa,b.titleEn,b.authorTa,b.authorEn,b.code].join(' ').toLocaleLowerCase();
  return matchCat&&(!q||text.includes(q));
 });
 document.querySelector('#resultCount').textContent=`${list.length} புத்தகங்கள்`;
 document.querySelector('#bookGrid').innerHTML=list.map(b=>{
  const id=String(b.id);const stock=Number(b.stock ?? 0);const price=Number(b.price||0);
  return `<article class="book"><div class="cover"><div><span>📖</span>${safe(title(b))}</div></div><div class="book-info"><h3>${safe(title(b))}</h3><div class="author">${safe(b.authorTa||b.authorEn||'')}</div><div class="condition">${safe(b.condNoteTa || (b.condition==='new'?'புதிய புத்தகம்':'பழைய புத்தகம்'))}</div><div class="price">${money(price)}</div><button class="add" data-add="${safe(id)}" ${stock<1?'disabled':''}>${stock<1?'இருப்பு இல்லை':'கூடையில் சேர்'}</button></div></article>`;
 }).join('')||'<p class="muted">புத்தகங்கள் கிடைக்கவில்லை.</p>';
}
function save(){localStorage.setItem('aara-cart-v1',JSON.stringify(cart));renderCart()}
function renderCart(){let count=0,total=0,rows=[];for(const [id,qty] of Object.entries(cart)){const b=books.find(x=>String(x.id)===id);if(!b)continue;count+=qty;total+=Number(b.price||0)*qty;rows.push(`<div class="cart-row"><span>${safe(title(b))} × ${qty}</span><span>${money(Number(b.price||0)*qty)} <button class="remove" data-remove="${safe(id)}">நீக்கு</button></span></div>`)}document.querySelector('#cartCount').textContent=count;document.querySelector('#cartItems').innerHTML=rows.join('')||'<p class="muted">இன்னும் புத்தகங்கள் சேர்க்கப்படவில்லை.</p>';document.querySelector('#cartTotal').textContent=money(total)}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const id=add.dataset.add;cart[id]=(cart[id]||0)+1;save()}const rem=e.target.closest('[data-remove]');if(rem){delete cart[rem.dataset.remove];save()}const f=e.target.closest('[data-filter]');if(f){activeFilter=f.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===f));renderBooks()}});
document.querySelector('#search').addEventListener('input',renderBooks);
document.querySelector('#checkout').addEventListener('click',()=>{const entries=Object.entries(cart);if(!entries.length){alert('முதலில் புத்தகங்களைத் தேர்வு செய்யுங்கள்.');return}let subtotal=0,lines=[];for(const [id,qty] of entries){const b=books.find(x=>String(x.id)===id);if(!b)continue;subtotal+=Number(b.price||0)*qty;lines.push(`${title(b)} x ${qty} = ${money(Number(b.price||0)*qty)}`)}const shipping=subtotal>=Number(config.freeShippingAbove||1000)?0:Number(config.shippingFee||60);const msg=`வணக்கம் Aara Books! நான் இந்தப் புத்தகங்களை ஆர்டர் செய்ய விரும்புகிறேன்:\n\n${lines.join('\n')}\n\nபுத்தகத் தொகை: ${money(subtotal)}\nஅனுப்புதல்: ${money(shipping)}\nமொத்தம்: ${money(subtotal+shipping)}\n\nஎனது பெயர் / முகவரி / PIN CODE: `;if(!config.whatsappNumber){alert('WhatsApp எண் அமைக்கப்படவில்லை.');return}window.open(`https://wa.me/${String(config.whatsappNumber).replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`,'_blank','noopener')});
document.querySelector('#year').textContent=new Date().getFullYear();renderBooks();renderCart();
