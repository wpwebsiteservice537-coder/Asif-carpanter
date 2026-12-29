const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const opened=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(opened));});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("contactForm").addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.getElementById("name").value.trim();
  const phone=document.getElementById("phone").value.trim();
  const service=document.getElementById("service").value;
  const details=document.getElementById("message").value.trim();
  const message=`Assalam-o-Alaikum Asif Carpenter,%0A%0AMy name: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ADetails: ${encodeURIComponent(details||"Please contact me to discuss.")}`;
  window.open(`https://wa.me/923029512470?text=${message}`,"_blank","noopener");
});