import { useLayoutEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useMotionView } from './useMotionView'
import './night.css'

export function NightSwitch(){
  const [night,setNight]=useState(()=>{try{return localStorage.getItem('gali-light')==='night'}catch{return false}})
  useLayoutEffect(()=>{
    document.documentElement.dataset.light=night?'night':'day'
    try{localStorage.setItem('gali-light',night?'night':'day')}catch{/* Private storage is optional. */}
  },[night])
  return <button type="button" className="night-switch" aria-label="Night lighting" aria-pressed={night} onClick={()=>setNight(v=>!v)}>
    <Sun size={18} className="day-icon"/><Moon size={18} className="night-icon"/>
  </button>
}

export function ShopLights({index=0}){
  const ref=useRef(null),awake=useMotionView(ref)
  return <div className="shop-lights" aria-hidden="true" ref={ref} data-awake={awake}>
    {[0,1,2,3,4].map(i=><i key={i}><b style={{'--wait':(index*66+i*94)+'ms'}}/></i>)}
  </div>
}
