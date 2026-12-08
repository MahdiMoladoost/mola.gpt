"use client";
import {useEffect,useRef,useState} from "react";
import catalog from "../lib/catalog.json";
import plan from "../lib/plan.json";
import artwork from "../lib/artwork.json";
import {StoreIcon} from "./store-icon";
import {ExchangeRate} from "./exchange-rate";
const fa=(n:number)=>new Intl.NumberFormat("fa-IR").format(n);
const normalize=(s:string)=>s.toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\s\u200c\u200d-]+/g,"");
const image=(id:string)=>artwork.rasterEnabled?"/art/raster/"+id+".webp":"/art/"+id+".svg";
export function QuickPurchase(){
  const [product,setProduct]=useState("");
  const [tier,setTier]=useState("");
  const [account,setAccount]=useState("");
  const [duration,setDuration]=useState("");
  const [open,setOpen]=useState(false);
  const [query,setQuery]=useState("");
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const search=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    if(!open)return;
    search.current?.focus();
    function outside(e:PointerEvent){if(!root.current?.contains(e.target as Node))setOpen(false)}
    function escape(e:KeyboardEvent){if(e.key==="Escape"){setOpen(false);trigger.current?.focus()}}
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
    return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape)};
  },[open]);
  const chosen=catalog.find(p=>p.id===product);
  const products=catalog.filter(p=>normalize([p.name,p.company,p.aliases].join(" ")).includes(normalize(query)));
  const ready=product==="chatgpt"&&!!tier&&!!account&&!!duration;
  const priced=ready&&tier==="plus"&&account==="independent"&&duration==="30";
  return <>
    <ExchangeRate/>
    <section id="plan" className="quick-plan" aria-labelledby="plan-title">
      <div className="quick-intro"><span className="quick-icon"><StoreIcon name="grid"/></span><h2 id="plan-title">خرید سریع <em>هوش مصنوعی</em></h2><p>محصول، پلن، طرح خرید و مدت زمان را انتخاب کنید.</p></div>
      <div className="quick-body">
        <div className="quick-fields">
          <div className="quick-field product-picker" ref={root}>
            <span id="quick-product-label">محصول هوش مصنوعی</span>
            <button type="button" ref={trigger} className="quick-select product-trigger" aria-labelledby="quick-product-label quick-product-value" aria-expanded={open} aria-controls="quick-product-options" onClick={()=>{setOpen(v=>!v);setQuery("")}}>
              {chosen&&<img src={image(chosen.id)} alt="" width="28" height="28"/>}<span id="quick-product-value">{chosen?chosen.name:"انتخاب محصول..."}</span><span className="quick-chevron" aria-hidden="true"/>
            </button>
            {open&&<div className="quick-menu" id="quick-product-options" role="group" aria-label="فهرست محصولات">
              <label className="quick-search"><StoreIcon name="search"/><input ref={search} type="text" aria-label="جستجو در خرید سریع" placeholder="جستجوی محصول..." value={query} onChange={e=>setQuery(e.target.value)}/></label>
              <div className="quick-options">{products.map(p=><button type="button" key={p.id} disabled={p.status!=="preview"} className="quick-option" onClick={()=>{if(p.status!=="preview")return;setProduct(p.id);setTier("");setAccount("");setDuration("");setOpen(false);trigger.current?.focus()}}><img src={image(p.id)} alt="" width="34" height="34"/><span><b dir="auto">{p.name}</b><small>{p.company}</small></span><small className="option-state">{p.status==="preview"?"طرح فعلی":"به‌زودی"}</small></button>)}{products.length===0&&<p className="quick-empty">محصولی یافت نشد.</p>}</div>
            </div>}
          </div>
          <div className="quick-field"><label htmlFor="quick-tier">پلن انتخابی</label><select className="quick-select" id="quick-tier" value={tier} disabled={!product} onChange={e=>{setTier(e.target.value);setAccount("");setDuration("")}}><option value="">انتخاب پلن</option><option value="plus">ChatGPT Plus</option><option value="go">ChatGPT Go</option><option value="pro">ChatGPT Pro</option></select></div>
          <div className="quick-field"><label htmlFor="quick-account">طرح خرید</label><select className="quick-select" id="quick-account" value={account} disabled={!tier} onChange={e=>{setAccount(e.target.value);setDuration("")}}><option value="">انتخاب طرح</option><option value="new">اکانت اختصاصی جدید (آماده تحویل)</option><option value="independent">حساب مستقل مشتری (حساب شخصی)</option><option value="shared">حساب اشتراکی</option></select></div>
          <div className="quick-field"><label htmlFor="quick-duration">مدت زمان</label><select className="quick-select" id="quick-duration" value={duration} disabled={!account} onChange={e=>setDuration(e.target.value)}><option value="">انتخاب مدت</option><option value="30">۱ ماهه (۳۰ روز)</option><option value="60">۲ ماهه</option><option value="90">۳ ماهه</option></select></div>
        </div>
        <div className="quick-bottom"><div aria-live="polite">{priced?<><span className="small-muted">قیمت هدف ماهانه (تأیید نشده)</span><div className="price">{fa(plan.priceToman)} <small>تومان</small></div></>:<span className="small-muted">{ready?"قیمت این ترکیب هنوز تعیین نشده است.":"برای مشاهده قیمت، محصول، پلن، طرح خرید و مدت زمان را انتخاب کنید."}</span>}</div><button className="store-btn dark" type="button" disabled aria-label="خرید هنوز فعال نیست"><StoreIcon name="left"/>افزودن به سبد خرید</button></div>
        <p className="small-muted plan-disclaimer"><StoreIcon name="shield"/>انتخاب گزینه‌ها آزمایشی است؛ قیمت و امکان تأمین اشتراک رسمی Plus با مبلغ هدف تأیید نشده است. پرداخت و تحویل حساب فعال نیست.</p>
      </div>
    </section>
  </>;
}
