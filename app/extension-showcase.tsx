"use client";
import {useState} from "react";
import "./extension-showcase.css";
export function ExtensionShowcase(){
  const [unavailable,setUnavailable]=useState(false);
  return <figure className="plugin-visual extension-showcase">
    <div className="extension-art-frame">
      {!unavailable?<img className="extension-art" src="/art/raster/mola-extension-showcase.webp" alt="تصویر مفهومی افزونه مولا جی‌پی‌تی در مرورگر، با لوگوی زمردی" width="1536" height="1024" loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>:<div className="extension-art-placeholder">تصویر معرفی افزونه پس از نصب بسته گرافیکی نمایش داده می‌شود.</div>}
    </div>
    <figcaption className="extension-art-caption"><span>پیش‌نمایش طراحی افزونه</span><small>نسخه نهایی هنوز منتشر نشده است.</small></figcaption>
  </figure>;
}
