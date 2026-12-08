import {NextResponse} from "next/server";
const URL="https://raw.githubusercontent.com/iran-market/iran-market.github.io/main/data/popular.json";
export async function GET(){
  try{
    const response=await fetch(URL,{next:{revalidate:300},signal:AbortSignal.timeout(8000)});
    if(!response.ok)throw new Error("upstream");
    const payload:unknown=await response.json();
    if(!payload||typeof payload!=="object"||!("data" in payload)||!Array.isArray(payload.data))throw new Error("invalid payload");
    const row=payload.data.find((x:unknown)=>x&&typeof x==="object"&&"symbol" in x&&x.symbol==="USD_IRR_FREE");
    if(!row||row.currency!=="IRT"||typeof row.price!=="number"||!Number.isFinite(row.price)||row.price<=0||typeof row.timestamp!=="string"||!Number.isFinite(Date.parse(row.timestamp))||Date.parse(row.timestamp)>Date.now()+300000)throw new Error("invalid quote");
    const stale=row.stale===true||Date.now()-Date.parse(row.timestamp)>2*60*60*1000;
    return NextResponse.json({priceToman:row.price,asOf:row.timestamp,stale,source:"Iran Market Data / TGJU"},{headers:{"Cache-Control":"public, max-age=60, s-maxage=120"}});
  }catch{
    return NextResponse.json({error:"rate_unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
