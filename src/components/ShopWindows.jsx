import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useMotionView } from '../motion/useMotionView'
import OrderWire from '../motion/OrderWire'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ferrywala, mixCopy, projectCopy, prognosai, supportingProjects } from '../data/site'
import ShopShutter from './ShopShutter'

export function FerryWindow() {
  const [order, setOrder] = useState(0)
  const [vendor, api, customer] = ferrywala.nodes
  return (
    <div className="shop-window ferry-window">
      <div className="dispatch">
        <div className="dispatch-cart">
          <img
            src="/cart-print.svg"
            width="206"
            height="155"
            loading="lazy"
            decoding="async"
            alt=""
          />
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
      </div>
      <OrderWire order={order} />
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

export function CounterWindow({ hotel = false }) {
  const [changed, setChanged] = useState(false)
  const [first, action, last] = hotel ? supportingProjects[1].focus : supportingProjects[0].focus
  const print = hotel ? 'keys' : 'sorting'
  return (
    <div className={`shop-window counter-window ${hotel ? 'key-window' : 'scrap-window'}`}>
      <div className="counter-print" data-changed={changed} aria-hidden="true">
        <img src={`/studio/${print}.webp`} width="764" height="335" loading="lazy" decoding="async" alt="" />
        <img src={`/studio/${print}-after.webp`} width="764" height="335" loading="lazy" decoding="async" alt="" />
      </div>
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

const loadGauge = () => import('../motion/GaugeInstrument')
const GaugeInstrument = lazy(loadGauge)

export function GaugeWindow() {
  const host = useRef(null),
    awake = useMotionView(host)
  useEffect(() => {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadGauge()
          near.disconnect()
        }
      },
      { rootMargin: '700px' },
    )
    near.observe(host.current)
    return () => near.disconnect()
  }, [])
  const [model, setModel] = useState(0)
  return (
    <div ref={host} className="shop-window gauge-window">
      <div className="instrument-mount">
        {awake && (
          <Suspense fallback={null}>
            <GaugeInstrument model={model} />
          </Suspense>
        )}
      </div>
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
