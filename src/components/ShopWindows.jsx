import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ferrywala, mixCopy, projectCopy, prognosai, supportingProjects } from '../data/site'
import { Pushcart } from './StreetArt'
import ShopShutter from './ShopShutter'

export function FerryWindow() {
  const [order, setOrder] = useState(0)
  const reduced = useReducedMotion()
  const [vendor, api, customer] = ferrywala.nodes
  return (
    <div className="shop-window ferry-window">
      <div className="dispatch">
        <div className="dispatch-cart">
          <Pushcart />
          <b>{vendor.title}</b>
          <small>{vendor.note}</small>
        </div>
        <div className="dispatch-api">
          <b>{api.title}</b>
          <small>{api.note}</small>
          <small>{projectCopy.db}</small>
        </div>
        <div className="dispatch-customer">
          <b>{customer.title}</b>
          <button
            type="button"
            aria-describedby="dispatch-demo"
            onClick={() => setOrder(order + 1)}
          >
            {customer.note}
            <ArrowUpRight size={15} />
          </button>
        </div>
        {order > 0 && (
          <motion.span
            key={order}
            aria-hidden="true"
            className="order-slip"
            initial={reduced ? false : { left: '87%', rotate: 8 }}
            animate={{ left: '13%', rotate: -6 }}
            transition={{ duration: reduced ? 0 : 0.95, ease: 'easeInOut' }}
          >
            ✓
          </motion.span>
        )}
      </div>
      <p className="window-caption">{projectCopy.updates}</p>
      <span id="dispatch-demo" className="sr-only">
        {mixCopy.demo}
      </span>
      <span role="status" className="sr-only">
        {order > 0 && (
          <span key={order}>
            {customer.title} → {vendor.title}
          </span>
        )}
      </span>
      <ShopShutter />
    </div>
  )
}

function ScrapBins({ sorted }) {
  return (
    <svg
      viewBox="0 0 300 122"
      aria-hidden="true"
      className="counter-art"
      stroke="#374336"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <path d="M17 112h262" stroke="#96805c" />
      {[46, 173].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <g className={`scrap-item ${sorted ? 'is-sorted' : ''}`}>
            {i ? (
              <g transform="rotate(18 41 34)">
                <path d="M34 10h13v11l5 7v26H29V28l5-7Z" fill="#91b29d" />
                <path d="M33 9h15v7H33Z" fill="#9a4c30" />
                <path d="M31 33h19v10H31Z" fill="#e6bd6e" />
              </g>
            ) : (
              <g transform="rotate(-9 40 32)">
                <path d="M15 15h51v32H15Z" fill="#7c8a70" />
                <path d="M21 20h39v21H21Z" fill="#c6c4a1" />
                <path d="M37 47v6H25v4h31v-4H44v-6" fill="#65705c" />
              </g>
            )}
          </g>
          <path d="m0 66 85-2-8 45-69 2Z" fill={i ? '#bd8051' : '#58816a'} />
          <path d="m-3 62 91-2v9l-90 2Z" fill={i ? '#d9a16c' : '#86a381'} />
          <path d="m15 78 1 21m12-21 1 21m27-22-1 21m14-21-2 21" stroke="#344e40" />
        </g>
      ))}
    </svg>
  )
}

function KeyBoard({ reserved }) {
  return (
    <svg
      viewBox="0 0 300 122"
      aria-hidden="true"
      className="counter-art"
      stroke="#3c382e"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <path d="M23 8 276 6l2 106-257 2Z" fill="#996847" />
      <path d="m30 17 238-2v88l-238 2Z" fill="#a87850" />
      {[68, 148, 226].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-11 24H11v6h-22Z" fill="#ddbc77" />
          <circle cy="39" r="4" fill="#26382f" />
          <g className={i === 1 ? `lodge-key ${reserved ? 'is-reserved' : ''}` : ''}>
            <ellipse cy="50" rx="7" ry="12" fill="none" stroke="#e8cb7e" />
            <path d="M-3 58h6v26h8v5H7v6H-2Z" fill="#e6b455" />
            <path d="m3 52 13 2 9 14-11 8L4 61Z" fill={i === 1 ? '#a64731' : '#41604c'} />
          </g>
        </g>
      ))}
    </svg>
  )
}

export function CounterWindow({ hotel = false }) {
  const [changed, setChanged] = useState(false)
  const [first, action, last] = hotel ? supportingProjects[1].focus : supportingProjects[0].focus
  return (
    <div className={`shop-window counter-window ${hotel ? 'key-window' : 'scrap-window'}`}>
      {hotel ? <KeyBoard reserved={changed} /> : <ScrapBins sorted={changed} />}
      <div className="counter-labels">
        <span>{first}</span>
        <button type="button" aria-pressed={changed} onClick={() => setChanged(!changed)}>
          {action}
          <ArrowRight size={14} />
        </button>
        <span>{last}</span>
      </div>
      <ShopShutter />
    </div>
  )
}

export function GaugeWindow() {
  const [model, setModel] = useState(0)
  return (
    <div className="shop-window gauge-window">
      <svg viewBox="0 0 215 136" aria-hidden="true" stroke="#273b32" strokeLinejoin="round">
        <path d="M12 130 14 92a93 89 0 0 1 186 1l3 36Z" fill="#8b9a81" strokeWidth="4" />
        <path d="M24 116a83 83 0 0 1 166 0Z" fill="#f3e7c5" strokeWidth="3" />
        <path d="M46 71a73 73 0 0 1 86-25" stroke="#5f7a5b" strokeWidth="8" fill="none" />
        <path d="M139 51a73 73 0 0 1 28 31" stroke="#b56843" strokeWidth="8" fill="none" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${(i - 6) * 14} 107 108)`}
            d="M107 42v8"
            strokeWidth="2"
          />
        ))}
        <g className="gauge-hand" style={{ transform: `rotate(${model ? 40 : -43}deg)` }}>
          <path d="m102 106 5-58 4 60Z" fill="#a8412e" strokeWidth="2" />
        </g>
        <circle cx="107" cy="108" r="8" fill="#4a5746" />
      </svg>
      <div className="model-switch">
        {prognosai.models.map(([code, type, name], i) => (
          <button type="button" key={code} aria-pressed={model === i} onClick={() => setModel(i)}>
            <strong>{code}</strong>
            <span>{name}</span>
            <small>{type}</small>
          </button>
        ))}
      </div>
      <ShopShutter />
    </div>
  )
}
