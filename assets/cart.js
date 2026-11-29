
(function(){
var fmt=function(n){return 'Rs '+n.toLocaleString('en-US')};
var $=function(i){return document.getElementById(i)};
var cart={};
try{var sv=JSON.parse(localStorage.getItem('hm_cart')||'{}');for(var k in sv){if(P[k]&&sv[k]>0)cart[k]=Math.min(99,sv[k]|0)}}catch(e){}
function save(){try{localStorage.setItem('hm_cart',JSON.stringify(cart))}catch(e){}}
function img(k){var i=document.querySelector('.pc[data-p="'+k+'"] img');return i?i.src:''}
function total(){return Object.keys(cart).reduce(function(a,k){return a+P[k].pr[1]*cart[k]},0)}
function badge(){var n=0;for(var k in cart)n+=cart[k];var b=$('cartN');b.textContent=n;b.hidden=n===0}
var tt;function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1800)}
function renderCart(){
 var ks=Object.keys(cart),box=$('cartItems');
 if(!ks.length){box.innerHTML='<p class="ce">Your cart is empty.</p>';$('cartFoot').hidden=true;return}
 $('cartFoot').hidden=false;
 box.innerHTML=ks.map(function(k){var p=P[k],q=cart[k];return '<div class="ci" data-k="'+k+'"><img src="'+img(k)+'" alt=""><div><h4>'+p.name+'</h4><div class="cp">'+fmt(p.pr[1])+' each</div><div class="cq"><button type="button" data-d="-1" aria-label="Decrease quantity">−</button><span>'+q+'</span><button type="button" data-d="1" aria-label="Increase quantity">+</button><button type="button" class="rm" data-rm>Remove</button></div></div><div class="cl">'+fmt(p.pr[1]*q)+'</div></div>'}).join('');
 $('cartTot').textContent=fmt(total());
}
function change(){save();badge();renderCart()}
function add(k){cart[k]=Math.min(99,(cart[k]||0)+1);change();toast(P[k].name+' added to cart')}
function openCart(){renderCart();$('cd').classList.add('open');$('cd').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('cx').focus()}
function closeCart(){$('cd').classList.remove('open');$('cd').setAttribute('aria-hidden','true');if(!$('ck').classList.contains('open'))document.body.style.overflow=''}
var co=null;
function openCheckout(items,fromCart){
 co={items:items,fromCart:fromCart};closeCart();
 var t=0;$('kSum').innerHTML=items.map(function(it){var p=P[it[0]],l=p.pr[1]*it[1];t+=l;return '<div class="kr"><span>'+p.name+' × '+it[1]+'</span><span>'+fmt(l)+'</span></div>'}).join('')+'<div class="kr"><span>Total</span><span>'+fmt(t)+'</span></div>';
 $('kForm').hidden=false;$('kDone').hidden=true;
 $('ck').classList.add('open');$('ck').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('kn').focus();
}
function closeCheckout(){$('ck').classList.remove('open');$('ck').setAttribute('aria-hidden','true');document.body.style.overflow=''}
window.hmAdd=add;
window.hmBuy=function(k){openCheckout([[k,1]],false)};
document.querySelectorAll('.pc').forEach(function(c){
 c.querySelector('[data-add]').addEventListener('click',function(e){e.stopPropagation();add(c.dataset.p)});
 c.querySelector('[data-buy]').addEventListener('click',function(e){e.stopPropagation();window.hmBuy(c.dataset.p)});
});
$('cartBtn').onclick=openCart;$('cx').onclick=closeCart;$('cartMore').onclick=closeCart;
$('cd').addEventListener('click',function(e){if(e.target===$('cd'))closeCart()});
$('cartItems').addEventListener('click',function(e){
 var row=e.target.closest('.ci');if(!row)return;var k=row.dataset.k;
 if(e.target.hasAttribute('data-rm')){delete cart[k];change();return}
 var d=e.target.dataset.d;if(d){cart[k]=Math.min(99,cart[k]+(+d));if(cart[k]<1)delete cart[k];change()}
});
$('cartCo').onclick=function(){var ks=Object.keys(cart);if(ks.length)openCheckout(ks.map(function(k){return [k,cart[k]]}),true)};
$('kx').onclick=closeCheckout;$('kClose').onclick=closeCheckout;
$('ck').addEventListener('click',function(e){if(e.target===$('ck'))closeCheckout()});
$('kf').addEventListener('submit',function(e){
 e.preventDefault();if(!co)return;
 var id='HM-'+Date.now().toString().slice(-6);
 var NL=String.fromCharCode(10),tot=0;
 var lines=co.items.map(function(it){var p=P[it[0]],l=p.pr[1]*it[1];tot+=l;return '- '+p.name+' x '+it[1]+' = '+fmt(l)});
 var msg='*New order '+id+'*'+NL+NL+lines.join(NL)+NL+NL+'*Total: '+fmt(tot)+'*'+NL+NL+'Name: '+$('kn').value.trim()+NL+'Phone: '+$('kph').value.trim()+NL+'Address: '+$('ka').value.trim()+', '+$('kc').value.trim()+NL+'Payment: '+$('kpay').value;
 var wa='https://wa.me/923105306093?text='+encodeURIComponent(msg);
 $('kWa').href=wa;
 var opened=null;try{opened=window.open(wa,'_blank')}catch(x){}
 $('kCopy').dataset.msg=msg;
 if(!opened){setTimeout(function(){try{if(window.top===window.self)location.href=wa}catch(x){}},700)}
 $('kMsg').textContent='Thank you, '+$('kn').value.trim()+'. Your order '+id+' is confirmed and will be delivered to '+$('kc').value.trim()+'. Payment: '+$('kpay').value+'. Last step: tap the green button below (or press Send in the WhatsApp chat if it opened) so we receive your order.';
 if(co.fromCart){cart={};change()}
 $('kForm').hidden=true;$('kDone').hidden=false;$('kf').reset();co=null;
});
$('kCopy').addEventListener('click',function(){
 var m=this.dataset.msg||'',b=this;
 function done(){b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy order message'},1600)}
 function fb(){var t=document.createElement('textarea');t.value=m;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(x){}document.body.removeChild(t)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(m).then(done,fb)}else fb();
});
addEventListener('keydown',function(e){if(e.key!=='Escape')return;if($('ck').classList.contains('open'))closeCheckout();else if($('cd').classList.contains('open'))closeCart()});
badge();renderCart();
})();
