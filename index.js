import{a as q,S as P,i as l}from"./assets/vendor-CVWx-W0A.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function s(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(e){if(e.ep)return;e.ep=!0;const o=s(e);fetch(e.href,o)}})();const $="56406660-84313175ec4b66240f3c52443",R="https://pixabay.com/api/",f=15;async function d(t,r){return(await q.get(R,{params:{key:$,q:t,image_type:"photo",orientation:"horizontal",safesearch:!0,page:r,per_page:f}})).data}const g=document.querySelector(".gallery"),m=document.querySelector(".loader"),y=document.querySelector(".load-more"),B=new P(".gallery a",{captions:!0,captionsData:"alt",captionPosition:"bottom",captionDelay:250});function p(t){const r=t.map(({webformatURL:s,largeImageURL:n,tags:e,likes:o,views:i,comments:E,downloads:S})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${n}">
          <img class="gallery-image" src="${s}" alt="${e}" />
        </a>
        <ul class="gallery-info">
          <li class="gallery-info-item">
            <span class="gallery-info-label">Likes</span>
            <span class="gallery-info-value">${o}</span>
          </li>
          <li class="gallery-info-item">
            <span class="gallery-info-label">Views</span>
            <span class="gallery-info-value">${i}</span>
          </li>
          <li class="gallery-info-item">
            <span class="gallery-info-label">Comments</span>
            <span class="gallery-info-value">${E}</span>
          </li>
          <li class="gallery-info-item">
            <span class="gallery-info-label">Downloads</span>
            <span class="gallery-info-value">${S}</span>
          </li>
        </ul>
      </li>`).join("");g.insertAdjacentHTML("beforeend",r),B.refresh()}function M(){g.innerHTML=""}function h(){m.classList.add("is-visible")}function b(){m.classList.remove("is-visible")}function L(){y.classList.add("is-visible")}function v(){y.classList.remove("is-visible")}const C=document.querySelector(".form"),O=document.querySelector(".load-more"),x=document.querySelector(".gallery");let c="",a=1,u=0;C.addEventListener("submit",A);O.addEventListener("click",_);async function A(t){t.preventDefault();const r=t.currentTarget.elements["search-text"].value.trim();if(r===""){l.warning({title:"Caution",message:"Please enter a search query.",position:"topRight"});return}c=r,a=1,M(),v(),h();try{const s=await d(c,a);if(u=s.totalHits,!s.hits||s.hits.length===0){l.error({title:"",message:"Sorry, there are no images matching your search query. Please, try again!",position:"topRight",backgroundColor:"#ef4040",messageColor:"#ffffff",theme:"dark"});return}p(s.hits),a*f<u?L():w()}catch(s){l.error({title:"Error",message:`Something went wrong: ${s.message}`,position:"topRight"})}finally{b()}}async function _(){a+=1,v(),h();try{const t=await d(c,a);p(t.hits),D(),a*f>=u?w():L()}catch(t){l.error({title:"Error",message:`Something went wrong: ${t.message}`,position:"topRight"})}finally{b()}}function D(){const t=x.firstElementChild;if(!t)return;const{height:r}=t.getBoundingClientRect();window.scrollBy({top:r*2,behavior:"smooth"})}function w(){l.info({title:"",message:"We're sorry, but you've reached the end of search results.",position:"topRight"})}
//# sourceMappingURL=index.js.map
