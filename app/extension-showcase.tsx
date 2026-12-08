"use client";
import {useEffect,useRef,useState} from "react";
import "./extension-showcase.css";
export function ExtensionShowcase(){
  const frame=useRef<HTMLIFrameElement>(null);
  const [height,setHeight]=useState(460);
  useEffect(()=>{
    const el=frame.current;if(!el)return;
    let observer:ResizeObserver|undefined;
    const measure=()=>{
      observer?.disconnect();
      const main=el.contentDocument?.querySelector("main");if(!main)return;
      const resize=()=>setHeight(Math.ceil(main.getBoundingClientRect().height)+2);
      observer=new ResizeObserver(resize);observer.observe(main);resize();
    };
    el.addEventListener("load",measure);measure();
    return()=>{el.removeEventListener("load",measure);observer?.disconnect()};
  },[]);
  return <div id="extension-live" className="plugin-visual extension-showcase">
    <iframe ref={frame} title="رابط زنده افزونه مولا جی‌پی‌تی" src="/extension-demo/popup.html" style={{height}}/>
  </div>;
}
