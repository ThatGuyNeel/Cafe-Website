import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VideoBackgroundProps {
  src: string;
  key?: string;
}

export function VideoBackground({ src }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPlay, setCanPlay] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string>('');
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  // Preload video as Blob to make scrubbing smooth and offline-responsive
  useEffect(() => {
    let active = true;
    let objectUrl = '';

    const loadVideo = async () => {
      try {
        const response = await fetch(src);
        if (!response.ok) throw new Error('Network response was not ok');

        const contentLength = response.headers.get('content-length');
        const total = contentLength ? parseInt(contentLength, 10) : 0;

        if (total === 0 || !response.body) {
          // Fallback if no content-length or stream body
          const blob = await response.blob();
          if (active) {
            objectUrl = URL.createObjectURL(blob);
            setVideoSrc(objectUrl);
            setCanPlay(true);
            setProgress(100);
          }
          return;
        }

        const reader = response.body.getReader();
        let loaded = 0;
        const chunks: Uint8Array[] = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            loaded += value.length;
            if (active) {
              setProgress(Math.round((loaded / total) * 100));
            }
          }
        }

        const blob = new Blob(chunks as BlobPart[], { type: 'video/mp4' });
        if (active) {
          objectUrl = URL.createObjectURL(blob);
          setVideoSrc(objectUrl);
          setCanPlay(true);
        }
      } catch (err) {
        console.error('Failed to load video as Blob, using direct source fallback:', err);
        if (active) {
          setVideoSrc(src);
          setCanPlay(true);
          setProgress(100);
        }
      }
    };

    loadVideo();

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  // Connect video currentTime to smooth scroll scrub
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    let st : ScrollTrigger | null = null;
    const playhead = { time: 0 };

    const initScrollTrigger = () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
      if (st) {
        st.kill();
        st = null;
      }

      const duration = video.duration || 1;

      tweenRef.current = gsap.to(playhead, {
        time: duration,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2, // Smooth catch-up lag/inertia for buttery frames
          onUpdate: (self) => {
            // Read value during scrub and pipe to video
            if (video) {
              video.currentTime = playhead.time;
            }
          },
        },
      });
    };

    if (video.readyState >= 1) {
      initScrollTrigger();
    } else {
      video.addEventListener('loadedmetadata', initScrollTrigger);
    }

    return () => {
      if (video) {
        video.removeEventListener('loadedmetadata', initScrollTrigger);
      }
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
    };
  }, [videoSrc]);

  // Parallax mouse move effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      const moveX = (e.clientX / window.innerWidth) * 2 - 1;
      const moveY = (e.clientY / window.innerHeight) * 2 - 1;

      gsap.to(wrapperRef.current, {
        x: moveX * -30,
        y: moveY * -30,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {!canPlay && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-950 font-sans">
          <div className="w-16 h-16 border-4 border-emerald-800/20 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
          <p className="text-stone-300 text-lg font-medium">
            Preloading Comfort {progress}%
          </p>
        </div>
      )}
      <div
        ref={wrapperRef}
        className="fixed top-0 left-0 w-full h-full z-0 scale-[1.05] origin-center bg-[#FAF8F5]"
      >
        <video
          ref={videoRef}
          src={videoSrc || undefined}
          className="w-full h-full object-cover scale-[1.35]"
          muted
          playsInline
          crossOrigin="anonymous"
          preload="auto"
        />
      </div>
    </>
  );
}
