export const easeOut = [0.22, 1, 0.36, 1]

export function revealProps(reduced, { delay = 0, y = 28, amount = 0.2 } = {}) {
  return {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: reduced ? 0.3 : 0.85, ease: easeOut, delay: reduced ? 0 : delay },
  }
}
