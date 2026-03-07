# Farhan Muh Tasim - Developer Reel

A cinematic animated video portfolio showcasing Farhan's developer profile, expertise, and creative vision using React, Framer Motion, and Tailwind CSS.

## Features

- **Scene 1**: Developer introduction with portrait and personal information
- **Scene 2**: Expertise showcase (API Architecture, Server-Side Logic, Database Optimization, Cloud Integration)
- **Scene 3**: Cinematic tech creator sequence with futuristic HUD elements
- **Smooth Transitions**: Seamless scene transitions with overlapping animations
- **4K Cinematic Quality**: High-quality video backgrounds with motion graphics
- **Auto-play & Loop**: Video plays automatically on load and loops continuously

## Tech Stack

- **React** - UI framework
- **Framer Motion** - Animation library
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **TypeScript** - Type safety

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   └── video/
│   │       ├── VideoTemplate.tsx      # Main video controller
│   │       └── video_scenes/
│   │           ├── Scene1.tsx         # Developer intro
│   │           ├── Scene2.tsx         # Expertise showcase
│   │           └── Scene3.tsx         # Cinematic tech scene
│   ├── lib/
│   │   └── video/
│   │       ├── animations.ts          # Animation presets
│   │       ├── hooks.ts               # Video player hook
│   │       └── index.ts               # Exports
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   ├── images/
│   │   └── tech-creator.png
│   └── videos/
│       └── tech-creator.mp4
└── index.html
```

## Scene Duration Configuration

Edit `SCENE_DURATIONS` in `client/src/components/video/VideoTemplate.tsx`:

```typescript
const SCENE_DURATIONS = {
  scene1: 5000,  // 5 seconds
  scene2: 6000,  // 6 seconds
  scene3: 8000,  // 8 seconds
};
```

## Installation

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev:client
```

The video will automatically play at `http://localhost:5000`

## Building

```bash
npm run build
```

## Exporting Video

The video supports exporting through the browser's built-in recording API:

1. Open the preview
2. Click the **Export** button (top-right corner)
3. Wait for the video to render and download

**Note**: Exporting may take several minutes depending on your system. If it times out, use a screen recording tool instead.

## Animation System

### Scene Transitions

- **Mode**: Sequential (`mode="wait"`)
- **Entrance**: Fade-in with blur effect
- **Exit**: Fade-out with optional blur/scale

### Element Animations

- **Text**: Fade-up with stagger
- **Images**: Spring-based entrance with perspective
- **HUD Elements**: Rotating reticles, data visualizations

### Motion Philosophy

- Mix timing: 0.2s snappy motions + 0.8s dramatic reveals
- Overlapping animations for continuity
- Persistent background elements outside `AnimatePresence`

## Customization

### Changing Scene Content

Edit individual scene files in `client/src/components/video/video_scenes/`:

```typescript
// Scene1.tsx example
<h1 className="text-[5vw] font-bold text-white">
  Your Custom Title
</h1>
```

### Changing Colors

Update CSS variables in `client/src/index.css`:

```css
:root {
  --color-primary: #000000;
  --color-accent: #3B82F6;
  /* etc */
}
```

### Adding New Scenes

1. Create `SceneN.tsx` in `client/src/components/video/video_scenes/`
2. Import in `VideoTemplate.tsx`
3. Add to `SCENE_DURATIONS`
4. Add conditional render in `AnimatePresence`

## Viewport Requirements

- **Aspect Ratio**: 16:9 (fixed)
- **Resolution**: Optimized for 1920x1080
- **Frame Containment**: All elements use viewport-relative units (vw, vh, %)

## Performance Tips

- Keep scene durations above 2 seconds for smooth transitions
- Minimize complex animations during video export
- Use `overflow-hidden` on containers to prevent frame overflow
- Test on target playback device before export

## Troubleshooting

### Video doesn't loop
- Check that `useVideoPlayer` is called with correct `SCENE_DURATIONS`
- Ensure all scenes have exit animations

### Export times out
- Try exporting shorter duration videos first
- Use Chrome/Edge for better compatibility
- Close other tabs to free up system resources
- Alternative: Use screen recording software (OBS, ScreenFlow)

### Animations look choppy
- Reduce scene complexity
- Lower animation complexity in HUD elements
- Check browser performance tab for bottlenecks

## Developer Info

**Farhan Muh Tasim**
- Age: 17
- Location: Chattagram, Bangladesh
- Background: Self-Taught Programmer
- Focus: Distributed Systems
- Philosophy: Code should solve problems, not create them

**Expertise**
- API Architecture
- Server-Side Logic
- Database Optimization
- Cloud Integration

## License

Created with ❤️ by Farhan Muh Tasim
