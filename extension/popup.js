"use strict";
if(location.protocol.endsWith("-extension:"))document.documentElement.dataset.context="extension";
const byId=id=>document.getElementById(id);
const key="molagpt.manual-conversation.v1";
const input=byId("conversation");
const status=message=>{byId("status").textContent=message};
byId("brand").addEventListener("error",()=>{byId("brand").hidden=true});
if(byId("brand").complete&&!byId("brand").naturalWidth)byId("brand").hidden=true;
if(location.protocol==="http:"||location.protocol==="https:"){byId("dashboard").href=location.origin+"/dashboard";byId("support").href=location.origin+"/support"}
for(const button of document.querySelectorAll("[data-tab]"))button.addEventListener("click",()=>{const tab=button.dataset.tab;for(const b of document.querySelectorAll("[data-tab]"))b.setAttribute("aria-pressed",String(b===button));byId("services").hidden=tab!=="services";byId("backup").hidden=tab!=="backup";status("")});
try{input.value=localStorage.getItem(key)||""}catch{status("ذخیره محلی در دسترس نیست.")}
byId("save").addEventListener("click",()=>{if(!input.value.trim()){status("ابتدا متن گفتگو را وارد کنید.");return}try{localStorage.setItem(key,input.value);status("گفتگو ذخیره شد.")}catch{status("ذخیره انجام نشد.")}});
byId("export").addEventListener("click",()=>{if(!input.value.trim()){status("متنی برای خروجی وجود ندارد.");return}const url=URL.createObjectURL(new Blob([input.value],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="molagpt-chat.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status("فایل خروجی آماده شد.")});
byId("clear").addEventListener("click",()=>{try{localStorage.removeItem(key);input.value="";status("گفتگو پاک شد.")}catch{status("پاک کردن انجام نشد.")}});
