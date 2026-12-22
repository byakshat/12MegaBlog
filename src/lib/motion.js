import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger)

// people who turned on "reduce motion" get the page with no animation at all
const MOTION_OK = "(prefers-reduced-motion: no-preference)"

export function useHeroMotion() {
  const scope = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from("[data-enter]", {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        })
        gsap.to("[data-float]", {
          y: 14,
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.5,
        })
      })
    },
    { scope }
  )
  return scope
}

export function useReveal() {
  const ref = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current, {
          y: 32,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
        })
      })
    },
    { scope: ref }
  )
  return ref
}
