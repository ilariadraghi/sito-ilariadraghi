(function(){
var b=document.querySelector(".burger"),n=document.getElementById("menu");
if(b&&n){b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded","false")}})}
var els=document.querySelectorAll(".rv");
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add("in")})}
var f=document.getElementById("contact");
if(f){f.addEventListener("submit",function(e){
 e.preventDefault();var s=document.getElementById("form-status");s.className="";
 if(!f.checkValidity()){s.className="err";s.textContent="Compila nome, email, messaggio e accetta l’informativa privacy.";return}
 s.textContent="Invio in corso…";
 fetch(f.action,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(f)))})
 .then(function(r){return r.json()}).then(function(j){if(j.success){f.reset();s.textContent="Grazie, ho ricevuto la tua richiesta. Ti risponderò al più presto."}else throw 0})
 .catch(function(){s.className="err";s.textContent="Invio non riuscito. Scrivimi direttamente a ilariadraghipsi@gmail.com o chiamami."})})}
})();
