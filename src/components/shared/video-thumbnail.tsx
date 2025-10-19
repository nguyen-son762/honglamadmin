import React, { useEffect, useRef, useState } from 'react'
import Loading from './loading'

interface VideoThumbnailProps {
  videoUrl: string
}

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({ videoUrl }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [thumbnail, setThumbnail] = useState<string>()
  const generateVideoThumbnail = () => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      const video = document.createElement('video')

      // this is important
      video.autoplay = true
      video.muted = true
      video.crossOrigin = 'anonymous'
      video.src = `${import.meta.env.VITE_BASE_API_URl}${videoUrl.slice(1)}`
      video.onloadeddata = () => {
        let ctx = canvas.getContext('2d')

        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        if (!ctx) {
          return
        }
        ctx.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)
        video.pause()
        return resolve(canvas.toDataURL('image/png'))
      }
    })
  }
  useEffect(() => {
    generateVideoThumbnail().then((url) => setThumbnail(url as string))
  }, [])

  return (
    <div className='flex h-full items-center justify-center'>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      {thumbnail ? (
        <img
          src={thumbnail}
          alt='Video Thumbnail'
          className='h-full object-contain'
        />
      ) : (
        <Loading />
      )}
    </div>
  )
}

export default VideoThumbnail
