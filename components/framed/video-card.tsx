'use client'

import { useRef } from 'react'
import type { Client } from '@/lib/clients'

interface VideoCardProps extends Client {
  onClick?: () => void
  small?: boolean
}

// Generate Cloudinary thumbnail URL from video URL
function getThumbnailUrl(videoSrc: string): string {
  return videoSrc.replace('/video/upload/', '/video/upload/so_0,f_jpg,w_280,h_500,c_fill/')
}

export function VideoCard({ 
  src, 
  client, 
  result, 
  platform, 
  gradient, 
  onClick,
  small = false 
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleMouseEnter = () => {
    if (videoRef.current && !small) {
      videoRef.current.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    if (videoRef.current && !small) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  const thumbnailUrl = getThumbnailUrl(src)

  return (
    <div
      className={small ? '' : 'video-card'}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={small ? undefined : onClick}
      style={{ 
        width: small ? 140 : '100%',
        aspectRatio: '9/16',
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        cursor: small ? 'default' : 'pointer',
        transition: small ? 'none' : 'transform 0.3s ease, box-shadow 0.3s ease',
        background: '#111',
        pointerEvents: small ? 'none' : 'auto'
      }}
    >
      {/* Background gradient - always rendered */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: gradient,
          zIndex: 0
        }} 
      />

      {/* For small cards: show thumbnail image */}
      {small && (
        <img
          src={thumbnailUrl}
          alt={client}
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1
          }}
        />
      )}

      {/* For large cards: show video */}
      {!small && (
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1
          }}
        />
      )}

      {/* Dark gradient overlay */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
          zIndex: 2
        }} 
      />

      {/* Platform badge */}
      <div 
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          zIndex: 4,
          fontSize: small ? 7 : 9,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          background: 'rgba(0,0,0,0.5)',
          color: 'rgba(255,255,255,0.7)',
          padding: '3px 8px',
          borderRadius: 10,
          backdropFilter: 'blur(4px)'
        }}
      >
        {platform}
      </div>

      {/* Play icon - only for large cards */}
      {!small && (
        <div 
          className="play-icon"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            zIndex: 3,
            backdropFilter: 'blur(4px)',
            transition: 'background 0.25s, transform 0.25s'
          }}
        >
          ▶
        </div>
      )}

      {/* Client info */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: 0, 
          left: 0, 
          right: 0, 
          padding: small ? 10 : 14, 
          zIndex: 3 
        }}
      >
        <div 
          style={{ 
            fontFamily: 'var(--font-syne), Syne, sans-serif', 
            fontSize: small ? 11 : 14, 
            fontWeight: 700, 
            color: '#fff' 
          }}
        >
          {client}
        </div>
        <div 
          style={{ 
            fontSize: small ? 8 : 10, 
            fontWeight: 700, 
            letterSpacing: '1.5px', 
            color: '#ed3428', 
            marginTop: 4, 
            textTransform: 'uppercase' 
          }}
        >
          {result}
        </div>
      </div>
    </div>
  )
}
