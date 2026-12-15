import { useEffect, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import type { RefObject } from 'react'

export function useCountUp(ref: RefObject<HTMLElement>, target: number, duration = 1.6) {
  const [value, setValue] = useState(0)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, target, duration])

  return value
}
