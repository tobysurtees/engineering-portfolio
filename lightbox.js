document.addEventListener("DOMContentLoaded", () => {
 if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
 const dialog = document.createElement("dialog");
 dialog.className = "photo-lightbox";
 dialog.setAttribute("aria-label", "Expanded photograph");
 dialog.innerHTML = '<div class="lightbox-content"><button type="button" aria-label="Close expanded photograph">Close ×</button><img alt=""><p class="lightbox-caption"></p></div>';
 document.body.append(dialog);
 const photo=dialog.querySelector("img"),caption=dialog.querySelector("p"),close=dialog.querySelector("button");
 let trigger=null;
 close.addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener("close",()=>{photo.removeAttribute("src");if(trigger)trigger.focus()});
 document.addEventListener("click",e=>{
  const link=e.target.closest("figure a");
  if(!link||!link.querySelector("img")||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  const url=new URL(link.href,location.href);
  if(!/\.(jpe?g|png|webp|gif)$/i.test(url.pathname))return;
  e.preventDefault();
  trigger=link;
  const alt=link.querySelector("img").alt||"Project photograph";
  photo.alt=alt;caption.textContent=link.closest("figure").querySelector("figcaption")?.textContent||alt;
  photo.src=link.href;dialog.showModal();close.focus();
 });
});