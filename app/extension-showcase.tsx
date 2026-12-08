"use client";
import {useState} from "react";
import {StoreBrandMark} from "./store-brand-mark";
import {StoreIcon} from "./store-icon";
import "./extension-showcase.css";
export function ExtensionShowcase(){
  const [open,setOpen]=useState(true);
  return <div id="extension-live" className="plugin-visual extension-showcase">
    <div className="extension-live-label"><span><i/> نمایش زنده افزونه</span><small dir="ltr">MolaGPT</small></div>
    <div className="mola-browser">
      <div className="mola-browser-tab" dir="ltr"><i/><i/><i/><span>New Tab</span></div>
      <div className="mola-browser-toolbar" dir="ltr"><span aria-hidden="true">‹　›　↻</span><span className="mola-address">molagpt.ir</span><button type="button" aria-label="باز و بسته کردن افزونه مولا جی‌پی‌تی" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><StoreBrandMark/></button></div>
      <div className="mola-browser-content">
        {open?<iframe title="رابط زنده افزونه مولا جی‌پی‌تی" src="/extension-demo/popup.html"/>:<button className="mola-reopen" type="button" onClick={()=>setOpen(true)}><StoreIcon name="extension"/> باز کردن پلاگین</button>}
      </div>
    </div>
    <div className="extension-live-label"><small>رابط واقعی؛ بدون اتصال به نشست کاربران</small><span dir="ltr">Chrome / Edge</span></div>
  </div>;
}
