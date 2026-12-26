/* The hire sheet: three taps, then WhatsApp or email with the message written. Change the options in ASK. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.body.insertAdjacentHTML('beforeend',`<dialog id="sheet" aria-label="Start a project" data-lenis-prevent>
<div class="sh"><button type="button" id="prev">Back</button><span class="bar" aria-hidden="true"><i></i><i></i><i></i><i></i></span><button type="button" id="shut">Close</button></div>
<div class="st"><h2 tabindex="-1">What do you need?</h2><div class="op" data-k="need"></div></div>
<div class="st" hidden><h2 tabindex="-1">What’s the budget?</h2><div class="op" data-k="budget"></div></div>
<div class="st" hidden><h2 tabindex="-1">When do you want to start?</h2><div class="op" data-k="when"></div></div>
<div class="st" hidden><h2 tabindex="-1">How should we talk?</h2>
<label for="who">Your name and brand</label><input id="who" autocomplete="name">
<label for="more-info">Anything else? (optional)</label><textarea id="more-info" rows="2"></textarea>
<div id="msg" aria-label="Your message"></div>
<div class="send"><a class="btn wa" id="go-wa" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn" id="go-mail">Send by email</a></div>
<small><span id="note" role="status">This opens your app with the message ready. You press send.</span> <button type="button" id="copy-msg">Copy message</button></small></div>
</dialog>`);
const MAIL='krishnajainjjkj@gmail.com',WA='916377657487',sheet=$('#sheet'),steps=$$('#sheet .st');
const ASK={need:['Influencer campaign','Channel growth','Ad video','On-camera face','Not sure yet'],budget:['Under ₹25K','₹25K to ₹1L','₹1L or more','Not sure yet'],when:['This week','This month','Just exploring']};
let at=0,pickd={},text='';
function step(n,focus=true){at=n;steps.forEach((s,i)=>s.hidden=i!==n);$$('#sheet .bar i').forEach((b,i)=>b.classList.toggle('on',i<=n));$('#prev').hidden=n===0;sheet.scrollTop=0;if(focus)steps[n].querySelector('h2').focus()}
function write(){const who=$('#who').value.trim(),info=$('#more-info').value.trim(),n=pickd.need;
  text=`Hi Krishna${who?`, this is ${who}`:''}. ${!n||n==='Not sure yet'?'I have a project in mind and I’m not sure yet what I need.':'I need help with: '+n.toLowerCase()+'.'}\nBudget: ${(pickd.budget||'not sure yet').replace(/^(Under|Not)/,m=>m.toLowerCase())}\nStart: ${(pickd.when||'just exploring').toLowerCase()}${info?'\n\n'+info:''}`;
  $('#msg').textContent=text;$('#go-wa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(text);$('#go-mail').href='mailto:'+MAIL+'?subject='+encodeURIComponent('Project for Krishna'+(who?' from '+who:''))+'&body='+encodeURIComponent(text)}
$$('#sheet .op').forEach((box,i)=>ASK[box.dataset.k].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{pickd[box.dataset.k]=t;paint();setTimeout(()=>step(i+1),calm?0:180)};box.append(b)}));
function paint(){$$('#sheet .op').forEach(box=>[...box.children].forEach(b=>b.setAttribute('aria-pressed',pickd[box.dataset.k]===b.textContent)));write()}
const openSheet=()=>{if(!sheet.open){sheet.showModal();step(at)}};
window.openHire=openSheet;
$('[data-hire]').onclick=e=>{e.preventDefault();e.stopPropagation();openSheet()};
$('#prev').onclick=()=>step(at-1);$('#shut').onclick=()=>sheet.close();sheet.onclick=e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)sheet.close()}};
$('#who').oninput=$('#more-info').oninput=write;
$('#go-wa').onclick=()=>$('#note').textContent='Nothing opened? Message +91 63776 57487.';$('#go-mail').onclick=()=>$('#note').textContent='Nothing opened? Write to '+MAIL+'.';
$('#copy-msg').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('#note').textContent='Message copied.'}catch{const r=document.createRange();r.selectNodeContents($('#msg'));getSelection().removeAllRanges();getSelection().addRange(r);$('#note').textContent='Message selected, copy it by hand.'}};
const hot=window.claude?.hot,boot=d=>{if(d?.sheet){pickd=d.sheet.pickd||{};at=d.sheet.at||0;$('#who').value=d.sheet.who||'';$('#more-info').value=d.sheet.info||'';if(d.sheet.open)openSheet()}paint()};
hot?.snapshot?.(()=>({sheet:{pickd,at,who:$('#who').value,info:$('#more-info').value,open:sheet.open}}));paint();hot?.ready?hot.ready(boot):boot(hot?.data);

}
