'use client'

import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isTouch, setIsTouch] = useState(false)
  
  useEffect(() => {
    // Check if touch device
    if (window.matchMedia('(hover: none)').matches) {
      setIsTouch(true)
      return
    }
    
    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    document.addEventListener('mousemove', moveCursor)

    let animationId: number
    const animate = () => {
      ringX += (mouseX - ringX) * 0.08
      ringY += (mouseY - ringY) * 0.08
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
      }
      animationId = requestAnimationFrame(animate)
    }
    animate()

    // Hover effects
    const addHover = () => {
      document.querySelectorAll('a, button, .video-card, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', () => {
          if (ringRef.current) {
            ringRef.current.style.width = '70px'
            ringRef.current.style.height = '70px'
            ringRef.current.style.borderColor = '#ed3428'
          }
          if (dotRef.current) dotRef.current.style.opacity = '0'
        })
        el.addEventListener('mouseleave', () => {
          if (ringRef.current) {
            ringRef.current.style.width = '44px'
            ringRef.current.style.height = '44px'
            ringRef.current.style.borderColor = 'rgba(255,255,255,0.7)'
          }
          if (dotRef.current) dotRef.current.style.opacity = '1'
        })
      })
    }
    const timeout = setTimeout(addHover, 1000)

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(animationId)
      clearTimeout(timeout)
    }
  }, [])

  if (isTouch) return null

  return (
    <>
      <div 
        ref={dotRef} 
        className="custom-cursor"
        style={{
          width: 8,
          height: 8,
          background: 'white',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          transition: 'opacity 0.2s'
        }} 
      />
      <div 
        ref={ringRef} 
        className="custom-cursor"
        style={{
          width: 44,
          height: 44,
          border: '1.5px solid rgba(255,255,255,0.7)',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s'
        }} 
      />
    </>
  )
}
