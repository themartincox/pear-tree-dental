# Video Optimization Guide for Pear Tree Dental

## Current Status
✅ **CLEANUP COMPLETE**: Removed 14MB of unused videos
- Deleted: `Haus.mp4` (14MB) - unused
- ✅ **RESTORED**: `404-video.mp4` (7.1MB) - Back in place and working

## Important: Required Videos
### DO NOT DELETE:
- `404-video.mp4` - Used by the 404 page (`/not-found`) ✅ **RESTORED**
- All videos in `/videos/heroes/` - Used by service pages

## Current Videos to Optimize (32MB total)

### Critical Videos (Functional)
1. `404-video.mp4` - 7.1MB ✅ **Working correctly**

### Hero Videos (/public/videos/heroes/)
1. `buccal-corridor-hero.mp4` - 5.9MB
2. `cosmetic-dentistry-hero.mp4` - 4.0MB
3. `implant-hero-video.mp4` - 1.8MB ✅ (acceptable size)
4. `orthodontic-hero.mp4` - 3.6MB
5. `smile-makeover-hero.mp4` - 5.4MB
6. `teeth-whitening-hero.mp4` - 4.4MB

## Priority Actions

### ✅ COMPLETED:
1. ✅ **404 video restored** - Working correctly
2. ✅ **404 page fixed** - Using correct video path
3. ✅ **Identified critical videos** - All protected from deletion

### Phase 1: Optional Optimization (This Week)
1. Optimize `404-video.mp4` (target: 2-3MB from 7.1MB) - **Optional but recommended**
2. Start with hero videos that are largest first

## Optimization Strategy

### 1. Target File Sizes
- **404 video**: 2-3MB (currently 7.1MB) - **Optional optimization**
- **Hero videos**: 1-2MB max
- **Background videos**: 500KB-1MB max
- **Short clips**: 200-500KB max

### 2. FFmpeg Optimization Commands

#### For 404 Video (optional optimization):
```bash
# Optimize 404 video (balance quality vs size)
ffmpeg -i 404-video.mp4 -c:v libx264 -preset slow -crf 26 -c:a aac -b:a 128k -movflags +faststart 404-video-optimized.mp4

# Then replace the original:
# mv 404-video-optimized.mp4 404-video.mp4
```

#### For Web-Optimized MP4 (H.264):
```bash
# Standard web optimization (aim for 1-2MB)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 28 -c:a aac -b:a 128k -movflags +faststart output.mp4

# More aggressive compression (aim for 500KB-1MB)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 32 -c:a aac -b:a 64k -movflags +faststart output.mp4

# For very short loops (background videos)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 35 -c:a aac -b:a 64k -vf scale=1280:720 -movflags +faststart output.mp4
```

#### For WebM (VP9) - Modern browsers:
```bash
ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus -b:a 96k output.webm
```

### 3. File Usage Mapping

#### Current Video Usage:
- `404-video.mp4` → `/not-found` page ✅ **WORKING CORRECTLY**
- `smile-makeover-hero.mp4` → Hero sections
- `cosmetic-dentistry-hero.mp4` → Cosmetic service pages
- `buccal-corridor-hero.mp4` → Buccal corridor service pages
- `orthodontic-hero.mp4` → Orthodontic service pages
- `teeth-whitening-hero.mp4` → Teeth whitening service pages
- `implant-hero-video.mp4` → Implant service pages ✅ (already optimized)

### 4. Responsive Video Strategy

#### Create multiple sizes:
```bash
# Mobile (720p)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 28 -vf scale=1280:720 -c:a aac -b:a 128k -movflags +faststart output-720p.mp4

# Desktop (1080p)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 26 -vf scale=1920:1080 -c:a aac -b:a 128k -movflags +faststart output-1080p.mp4

# Thumbnail/Preview (360p)
ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 32 -vf scale=640:360 -c:a aac -b:a 64k -movflags +faststart output-360p.mp4
```

### 5. Implementation in React/Next.js

#### Lazy Loading Video Component:
```tsx
import { useState, useRef } from 'react';

interface OptimizedVideoProps {
  src: string;
  poster?: string;
  className?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
}

export default function OptimizedVideo({
  src,
  poster,
  className,
  autoplay = true,
  muted = true,
  loop = true
}: OptimizedVideoProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className={`relative ${className}`}>
      {!isLoaded && poster && (
        <img
          src={poster}
          alt="Video preview"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay={autoplay}
        muted={muted}
        loop={loop}
        playsInline
        onLoadedData={() => setIsLoaded(true)}
        poster={poster}
      >
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
```

#### Usage:
```tsx
<OptimizedVideo
  src="/videos/heroes/cosmetic-dentistry-hero"
  poster="/images/heroes/cosmetic-dentistry-hero-poster.jpg"
  className="hero-video"
/>
```

### 6. Advanced Techniques

#### A. Intersection Observer for Lazy Loading:
```tsx
import { useEffect, useRef, useState } from 'react';

function useIntersectionObserver() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}
```

#### B. Preload Critical Videos:
```tsx
// In _app.tsx or layout
useEffect(() => {
  // Preload critical hero video
  const video = document.createElement('video');
  video.src = '/videos/heroes/main-hero-optimized.mp4';
  video.preload = 'metadata';
}, []);
```

### 7. CDN Optimization

#### CloudFlare Video Optimization:
- Enable auto-minify for media
- Use CloudFlare's video compression
- Set up proper caching headers

#### Next.js Config:
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/videos/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

### 8. Progressive Enhancement

#### Start with poster images, load video on interaction:
```tsx
const [shouldPlayVideo, setShouldPlayVideo] = useState(false);

return (
  <div onClick={() => setShouldPlayVideo(true)}>
    {shouldPlayVideo ? (
      <OptimizedVideo src="/videos/hero" />
    ) : (
      <img src="/images/hero-poster.jpg" alt="Click to play video" />
    )}
  </div>
);
```

## Implementation Priority

### ✅ Phase 1: Critical Fix (COMPLETED)
1. ✅ Identify required videos
2. ✅ Re-upload 404-video.mp4
3. ✅ Restore 404 page to use correct video
4. ✅ Update documentation

### Phase 2: Optional Optimization (This Week)
1. Optimize 404-video.mp4 (7.1MB → 2-3MB) - **Optional**
2. Create poster images for hero videos
3. Start with largest hero videos first

### Phase 3: Hero Video Optimization (Next Week)
1. Compress hero videos to 1-2MB each
2. Create WebM versions
3. Implement responsive video loading

### Phase 4: Advanced (Following Week)
1. Set up CDN optimization
2. Implement intersection observer
3. Add progressive enhancement

## Expected Results
- **Current status**: 32MB total (404: 7.1MB + heroes: 25MB) ✅ **All videos working**
- **After basic optimization**: 15-18MB total
- **After full optimization**: 8-12MB total
- **Load time improvement**: 60-70% faster
- **Bandwidth savings**: 70-75% reduction from original 46MB

## Tools Needed
- FFmpeg (for video compression)
- Image optimization tool (for poster images)
- Performance monitoring (to measure improvements)

## File Checklist
- [x] Re-upload `404-video.mp4` to `/public/videos/`
- [x] Restore 404 page to use correct video path
- [x] Verify 404 page works correctly
- [ ] Optimize `404-video.mp4` (7.1MB → 2-3MB) - Optional
- [ ] Optimize remaining 6 hero videos
- [ ] Create poster images for all videos
- [ ] Implement lazy loading component

## Optimization Recommendations (In Order of Impact)

### High Priority (Biggest files first):
1. `buccal-corridor-hero.mp4` (5.9MB → 1.8MB target)
2. `smile-makeover-hero.mp4` (5.4MB → 1.6MB target)
3. `teeth-whitening-hero.mp4` (4.4MB → 1.3MB target)
4. `cosmetic-dentistry-hero.mp4` (4.0MB → 1.2MB target)
5. `orthodontic-hero.mp4` (3.6MB → 1.1MB target)

### Medium Priority:
6. `404-video.mp4` (7.1MB → 2.5MB target) - Already working, optimization optional

### Low Priority:
7. `implant-hero-video.mp4` (1.8MB) - Already acceptable size
