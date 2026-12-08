"use client";
import {useState} from "react";
export function StoreBrandMark(){
  const [fallback,setFallback]=useState(false);
  return <img src={fallback?"/art/mola-mark.svg":"/art/raster/mola-mark-v2.webp"} alt="" width="44" height="44" onError={()=>setFallback(true)}/>;
}
