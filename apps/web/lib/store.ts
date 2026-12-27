"use client";
import { useEffect, useState, useCallback } from "react";
function rd<T>(k:string, d:T):T{ if(typeof window==="undefined") return d; try{ const r=localStorage.getItem(k); return r?JSON.parse(r):d; }catch{ return d; } }
function wr<T>(k:string, v:T){ if(typeof window==="undefined") return; try{ localStorage.setItem(k, JSON.stringify(v)); }catch{} }
function emit(){ if(typeof window!=="undefined") window.dispatchEvent(new Event("v-change")); }
export const K = { wish:"v_wish", cmp:"v_cmp", last:"v_last" };
export function getStore<T>(k:string, d:T):T{ return rd(k,d); }
export function setStore<T>(k:string, v:T){ wr(k,v); emit(); }
export function useStore<T>(k:string, initial:T){
  const [v, setV] = useState<T>(initial);
  useEffect(()=>{ setV(rd(k, initial));
    const h = ()=> setV(rd(k, initial));
    window.addEventListener("storage", h);
    window.addEventListener("v-change", h);
    return ()=>{ window.removeEventListener("storage", h); window.removeEventListener("v-change", h); };
  }, [k]);
  const set = useCallback((nv:T|((p:T)=>T))=>{ const cur = rd(k, initial); const val = typeof nv==="function" ? (nv as any)(cur) : nv; wr(k,val); emit(); }, [k]);
  return [v, set] as const;
}
