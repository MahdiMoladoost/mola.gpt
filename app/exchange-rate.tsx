"use client";
import {useEffect,useState,useRef,useCallback} from "react";
type Quote={priceToman:number;asOf:string;stale:boolean;source:string};
const fa=(n:number)=>new Intl.NumberFormat("fa-IR").format(n);
export function ExchangeRate(){
  const [quote,setQuote]=useState<Quote|null>(null);
  const [failed,setFailed]=useState(false);
  const [loading,setLoading]=useState(true);
  const active=useRef<AbortController|null>(null);
  const refresh=useCallback(async()=>{
    if(active.current)return;
    const controller=new AbortController();active.current=controller;setLoading(true);
    try{
      const response=await fetch("/api/exchange-rate",{signal:controller.signal,cache:"no-store"});
      if(!response.ok)throw new Error("unavailable");
      const data:Quote=await response.json();
      if(!Number.isFinite(data.priceToman)||data.priceToman<=0||!Number.isFinite(Date.parse(data.asOf)))throw new Error("invalid");
      if(!controller.signal.aborted){setQuote(data);setFailed(false)}
    }catch{if(!controller.signal.aborted)setFailed(true)}
    finally{if(active.current===controller){active.current=null;if(!controller.signal.aborted)setLoading(false)}}
  },[]);
  useEffect(()=>{void refresh();const timer=window.setInterval(()=>void refresh(),60000);return()=>{window.clearInterval(timer);active.current?.abort();active.current=null}},[refresh]);
  return <div className="exchange-preview" aria-label="نرخ دلار بازار آزاد">
    <span className="exchange-symbol" aria-hidden="true">$</span>
    <strong>دلار آزاد</strong>
    <span className="exchange-value" role="status">{quote?<><b>{fa(quote.priceToman)}</b> تومان</>:loading?"در حال دریافت…":"نرخ در دسترس نیست"}</span>
    {quote&&<small>{failed||quote.stale?"آخرین نرخ ثبت‌شده · ":""}{new Intl.DateTimeFormat("fa-IR",{timeZone:"Asia/Tehran",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(quote.asOf))}</small>}
    <button type="button" className="exchange-refresh" disabled={loading} onClick={()=>void refresh()} aria-label="به‌روزرسانی نرخ دلار">↻</button>
    <a className="exchange-source" href="https://iran-market.github.io/" target="_blank" rel="noopener noreferrer">منبع نرخ</a>
  </div>
}
