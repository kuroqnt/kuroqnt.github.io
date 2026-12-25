// kuroqnt Opus 5.6 Motion & 3D Studio — 18 Verified Repos, Prompts, SKILL.md & 60fps Renderers
window.KURO_STUDIO = (() => {
  const SCENES = [
    {
      id: 0,
      num: "01",
      title: "Liquid Chrome Torus",
      repo: "Three.js",
      fullRepo: "mrdoob/three.js",
      url: "https://github.com/mrdoob/three.js",
      stars: "122.5K",
      cat: "3D",
      accent: "#ff4d2e",
      tag: "PBR Chrome · Rim Light",
      role: "Builds 3D worlds, cameras and PBR materials in pure code",
      cmd: "/kuro-studio liquid chrome torus knot + cyan/vermilion rim light in Three.js",
      log1: "→ Three.js PBR metalness=0.98 · 60fps orbit camera rig locked",
      log2: "→ Specular envMap + key/rim light separation compiled (0 assets)",
      prompt: `Build a 15-second 3D hero scene in Three.js (1080x1350, 60fps).
Subject: A liquid chrome torus knot rotating slowly in a jet-black obsidian void (#050507).
Materials: Metalness 0.98, roughness 0.08, procedural studio HDRI reflections with one razor-sharp vermilion rim light (#ff4d2e) and one cold cyan fill (#00e5ff).
Camera: 35mm lens, slow orbital push-in with subtle handheld breathing.
Rules: Pure procedural geometry and shaders. Zero external textures. Something moves on frame 1.`
    },
    {
      id: 1,
      num: "02",
      title: "Raymarched Warp Tunnel",
      repo: "LYGIA",
      fullRepo: "patriciogonzalezvivo/lygia",
      url: "https://github.com/patriciogonzalezvivo/lygia",
      stars: "3.7K",
      cat: "SHADER",
      accent: "#00e5ff",
      tag: "GLSL · Warp Tunnel",
      role: "Modular GLSL/WGSL shader library for lighting, noise and FX",
      cmd: "/kuro-studio raymarched neon warp tunnel + chromatic dispersion via LYGIA",
      log1: "→ LYGIA sdf/tunnel + chromatic aberration pass active at 60fps",
      log2: "→ Zero video models · pure GLSL fragment math compiled",
      prompt: `Build a full-screen GLSL fragment shader using LYGIA noise and lighting modules (60fps).
Subject: Infinite raymarched neon grid tunnel accelerating forward with pulsing geometric rings and subtle chromatic dispersion at the edges.
Palette: Deep obsidian (#04040a), electric cyan (#00e5ff), hot magenta (#ff2a85).
Timing: Beat-locked radial pulse every 0.48s with exponential depth fog.
Output: Self-contained WebGL2 canvas + deterministic frame exporter for MP4.`
    },
    {
      id: 2,
      num: "03",
      title: "Particle Wave Terrain",
      repo: "React Three Fiber",
      fullRepo: "pmndrs/react-three-fiber",
      url: "https://github.com/pmndrs/react-three-fiber",
      stars: "34.6K",
      cat: "3D",
      accent: "#7c5cff",
      tag: "R3F · 3D Particle Field",
      role: "Turns Three.js 3D scenes into live-editable React components",
      cmd: "/kuro-studio 3D undulating particle ocean + depth fog in React Three Fiber",
      log1: "→ R3F InstancedMesh mounted · 12,000 reactive energy points",
      log2: "→ Dual-octave wave interference + camera dolly locked at 60fps",
      prompt: `Build an interactive 3D particle ocean in React Three Fiber.
Geometry: 12,000 instanced glowing particles arranged on a perspective terrain grid deformed by layered simplex waves.
Color ramp: Deep indigo troughs (#1b1464) rising to electric violet (#8f6bff) and white-hot crests (#ffffff).
Camera: Low cinematic skim above the wave peaks with gentle pitch sway.
Keep every wave speed, color stop, and camera parameter in one config.ts file.`
    },
    {
      id: 3,
      num: "04",
      title: "Kinetic Launch Spot",
      repo: "Remotion",
      fullRepo: "remotion-dev/remotion",
      url: "https://github.com/remotion-dev/remotion",
      stars: "81.3K",
      cat: "MOTION",
      accent: "#ff3b1f",
      tag: "Remotion · 60fps MP4",
      role: "Renders motion spots and full films to MP4 straight from React",
      cmd: "/kuro-studio 15s kinetic launch spot '$15K STUDIO -> $0 CODE' in Remotion",
      log1: "→ Remotion 1080x1350@60fps composition · spring(damping:14) active",
      log2: "→ Beat-locked kinetic type + morph cuts verified on contact sheet",
      prompt: `Build a 15-second launch motion spot in Remotion (1080x1350, 60fps, MP4 export).
On-screen copy: "$15K AGENCY" -> "KILLED BY CODE" -> "OPUS 5.6 · 60FPS · $0".
Motion: Entrances ease-out cubic-bezier(0.16, 1, 0.3, 1) over 18 frames; exits ease-in over 10 frames. No plain cuts—elements morph into the next beat.
Visuals: Jet-black canvas (#050507), brutalist grotesque type in pure white and vermilion (#ff3b1f), subtle HUD scanlines and frame counter.
Render a 6-frame contact sheet before final MP4.`
    },
    {
      id: 4,
      num: "05",
      title: "Procedural Cyber City",
      repo: "Godot",
      fullRepo: "godotengine/godot",
      url: "https://github.com/godotengine/godot",
      stars: "122.7K",
      cat: "ENGINE",
      accent: "#00ffa3",
      tag: "Godot · Real-Time 3D",
      role: "Open-source 2D/3D game engine for playable browser worlds",
      cmd: "/kuro-studio procedural cyberpunk skyline flythrough + neon fog in Godot",
      log1: "→ Procedural city blocks + emissive window shaders active",
      log2: "→ Flythrough camera spline + volumetric horizon glow at 60fps",
      prompt: `Build a playable 3D cyberpunk city flythrough in Godot 4 (WebGL/HTML5 export).
World: Procedurally generated brutalist skyscrapers with emissive neon window strips, wet asphalt reflections, and a glowing horizon grid.
Lighting: Deep night sky (#05060f), acid emerald (#00ffa3) and electric magenta (#ff2a85) signage with volumetric distance fog.
Camera: Smooth forward flight with mouse/WASD tilt controls and 60fps lock.`
    },
    {
      id: 5,
      num: "06",
      title: "Holographic Bloom Ribbons",
      repo: "Postprocessing",
      fullRepo: "pmndrs/postprocessing",
      url: "https://github.com/pmndrs/postprocessing",
      stars: "3.2K",
      cat: "VFX",
      accent: "#ff2a85",
      tag: "Bloom · Chromatic VFX",
      role: "Cinema bloom, depth-of-field and chromatic aberration for 3D",
      cmd: "/kuro-studio holographic laser ribbons + cinema bloom & DOF postpass",
      log1: "→ Selective mipmap bloom + chromatic aberration shader wired",
      log2: "→ Sweeping 3D parametric ribbons locked to 60fps timeline",
      prompt: `Build a 3D holographic ribbon scene using Three.js + pmndrs/postprocessing.
Subject: 6 sweeping translucent silk-laser ribbons twisting along 3D Lissajous curves in pitch darkness.
Post-processing stack: Selective mipmap Bloom (luminanceThreshold 0.25), subtle ChromaticAberration, Vignette, and film grain.
Palette: Hot magenta (#ff2a85), cyan (#00e5ff), and liquid gold (#ffb800).`
    },
    {
      id: 6,
      num: "07",
      title: "60fps Frame Engine",
      repo: "HyperFrames",
      fullRepo: "heygen-com/hyperframes",
      url: "https://github.com/heygen-com/hyperframes",
      stars: "113.4K",
      cat: "MOTION",
      accent: "#ff9500",
      tag: "HTML -> 60fps Video",
      role: "Writes HTML, cuts scenes and exports smooth 60fps video",
      cmd: "/kuro-studio HTML-to-MP4 precision timeline engine with HyperFrames",
      log1: "→ Deterministic frame clock t=frame/60 mounted",
      log2: "→ Multi-track easing curves + beat markers synchronized",
      prompt: `Build a deterministic HTML/CSS/Canvas video sequence using HyperFrames (1080x1350, 60fps).
Visual: Dark studio timeline UI with flying orange playhead, springing keyframe diamonds, live cubic-bezier velocity curve, and beat-synced HUD telemetry.
Guarantee zero frame drops by driving all animations from a single time parameter t.`
    },
    {
      id: 7,
      num: "08",
      title: "Audio-Reactive Spectrum",
      repo: "FFmpeg",
      fullRepo: "FFmpeg/FFmpeg",
      url: "https://github.com/FFmpeg/FFmpeg",
      stars: "70.3K",
      cat: "PIPELINE",
      accent: "#00d4ff",
      tag: "Audio Sync · Render Pipe",
      role: "Stitches scenes, mixes sound and exports 4:5 & 9:16 cuts",
      cmd: "/kuro-studio radial harmonic equalizer + beat-locked FFmpeg AAC master",
      log1: "→ 64-band FFT spectrum + sub-bass shockwave rings active",
      log2: "→ H.264 yuv420p + AAC 192k +faststart pipeline ready",
      prompt: `Build an audio-reactive circular visualizer + FFmpeg mastering pipeline.
Visual: 64 radial frequency bars orbiting a pulsing sub-bass core with shockwave rings on kick transients.
Pipeline: Export 60fps PNG/raw frames piped directly into FFmpeg (libx264, yuv420p, -movflags +faststart) muxed with a synthesized 128 BPM dark synth track.`
    },
    {
      id: 8,
      num: "09",
      title: "Staggered Grid Matrix",
      repo: "Anime.js",
      fullRepo: "juliangarnier/anime",
      url: "https://github.com/juliangarnier/anime",
      stars: "76.5K",
      cat: "MOTION",
      accent: "#ff4d2e",
      tag: "Stagger · Elastic Grid",
      role: "Lightweight JS engine for staggered grids, springs and SVG",
      cmd: "/kuro-studio 3D staggered obsidian tile wave matrix with Anime.js",
      log1: "→ Radial stagger wave across 7x5 beveled tile grid",
      log2: "→ Spring elasticity + glowing peak elevation locked at 60fps",
      prompt: `Build a staggered 3D tile matrix animation using Anime.js.
Layout: 7x5 grid of matte-black beveled tiles that ripple outward from the center in radial waves, lifting on Z-axis and lighting up in electric vermilion (#ff4d2e) at wave crests.
Use spring physics (stiffness 180, damping 14) with seamless loop timing.`
    },
    {
      id: 9,
      num: "10",
      title: "Swarm Particle Vortex",
      repo: "PixiJS",
      fullRepo: "pixijs/pixijs",
      url: "https://github.com/pixijs/pixijs",
      stars: "49.3K",
      cat: "VFX",
      accent: "#ffb800",
      tag: "WebGL2 · Particle VFX",
      role: "Ultra-fast 2D WebGL renderer for particles, glow and FX",
      cmd: "/kuro-studio high-density spiral galaxy vortex in PixiJS WebGL2",
      log1: "→ 10,000 additive glow particles orbiting central singularity",
      log2: "→ Velocity-stretched motion trails running locked at 60fps",
      prompt: `Build a high-density particle vortex in PixiJS (WebGL2).
Effect: 5,000+ additive-blended sparks spiraling into a glowing singularity with gravitational acceleration and velocity-stretched tails.
Palette: Liquid gold (#ffb800), electric cyan (#00e5ff), and deep space black (#040408).`
    },
    {
      id: 10,
      num: "11",
      title: "Elastic Spring Morph",
      repo: "GSAP",
      fullRepo: "greensock/GSAP",
      url: "https://github.com/greensock/GSAP",
      stars: "33.0K",
      cat: "MOTION",
      accent: "#00ff88",
      tag: "Timelines · Smooth Ease",
      role: "Buttery easing, timelines and scroll-driven choreography",
      cmd: "/kuro-studio morphing UI cards + elastic overshoot timeline in GSAP",
      log1: "→ GSAP master timeline · expo.out + back.out overshoot active",
      log2: "→ Zero linear easing · weighted motion trails compiled",
      prompt: `Build a 10-second looping kinetic UI showcase using GSAP timelines.
Action: Glowing glassmorphic metric cards fan out from a single pill, snap into a precision bento grid with slight overshoot, pulse active telemetry, and collapse cleanly back into the pill.
Zero linear eases—use power4.out entrances and power3.in exits.`
    },
    {
      id: 11,
      num: "12",
      title: "Isometric Cyber Monolith",
      repo: "Babylon.js",
      fullRepo: "BabylonJS/Babylon.js",
      url: "https://github.com/BabylonJS/Babylon.js",
      stars: "26.8K",
      cat: "3D",
      accent: "#ff6b35",
      tag: "PBR · Isometric 3D",
      role: "Full web 3D engine with PBR materials, glow and physics",
      cmd: "/kuro-studio floating isometric obsidian monoliths + amber edge glow",
      log1: "→ Babylon.js GlowLayer + isometric orthographic camera active",
      log2: "→ Layered monolith stacks breathing on harmonic phase offsets",
      prompt: `Build an isometric 3D architectural monolith scene in Babylon.js.
Objects: 9 obsidian geometric monoliths arranged in a 3x3 isometric diamond, levitating on offset sine phases with glowing amber (#ff6b35) and cyan (#00e5ff) recessed light seams.
Camera: Locked isometric orthographic projection with crisp edge rim highlights.`
    },
    {
      id: 12,
      num: "13",
      title: "Sculpted Studio Light Rig",
      repo: "Blender",
      fullRepo: "blender/blender",
      url: "https://github.com/blender/blender",
      stars: "24.2K",
      cat: "3D",
      accent: "#f5a623",
      tag: "Python bpy · Cycles Rig",
      role: "Opus scripts heavy 3D modeling, lighting and rendering via Python",
      cmd: "/kuro-studio scripted Blender Python 3-point studio lighting + metal pedestal",
      log1: "→ bpy procedural metal pedestal + orbiting key/rim area lights",
      log2: "→ Soft contact shadows + high-contrast specular sweep ready",
      prompt: `Write a headless Blender Python (bpy) script to render a 6-second product turntable (1080x1350, 60fps).
Lighting: Strict 3-point studio rig—warm key area light orbiting slowly, sharp cool rim light cutting the silhouette, soft dark floor contact shadow. Keep the dark side dark.
Materials: Brushed anodized titanium with micro-roughness noise—no plastic clay look.`
    },
    {
      id: 13,
      num: "14",
      title: "TypeScript Node Graph",
      repo: "Motion Canvas",
      fullRepo: "motion-canvas/motion-canvas",
      url: "https://github.com/motion-canvas/motion-canvas",
      stars: "21.6K",
      cat: "MOTION",
      accent: "#38bdf8",
      tag: "TS Explainers · Pipes",
      role: "Scripted technical explainers and node animations in TypeScript",
      cmd: "/kuro-studio animated architecture node graph 'PROMPT -> CODE -> 60FPS'",
      log1: "→ Motion Canvas generator timeline · bezier signal packets flowing",
      log2: "→ Crisp vector typography + node activation pulses locked",
      prompt: `Build a scripted technical explainer in Motion Canvas (TypeScript).
Diagram: 4 dark precision nodes (PROMPT -> OPUS 5.6 -> SHADER -> 60FPS MP4) connected by glowing cubic bezier pipes with luminous data packets pulsing down the pipeline and illuminating each node on arrival.`
    },
    {
      id: 14,
      num: "15",
      title: "WebGPU Crystal Lattice",
      repo: "PlayCanvas",
      fullRepo: "playcanvas/engine",
      url: "https://github.com/playcanvas/engine",
      stars: "17.6K",
      cat: "ENGINE",
      accent: "#a855f7",
      tag: "WebGPU · Crystal Mesh",
      role: "WebGPU and WebGL2 real-time 3D engine for the browser",
      cmd: "/kuro-studio rotating WebGPU icosahedron crystal + inner plasma core",
      log1: "→ PlayCanvas WebGPU renderer · dual nested geodesic lattices",
      log2: "→ Vertex glow nodes + inner core energy refraction at 60fps",
      prompt: `Build a real-time 3D crystal lattice centerpiece in PlayCanvas.
Geometry: Counter-rotating outer wireframe icosahedron with glowing vertex nodes enclosing a bright pulsing energy core.
Lighting: Deep ultraviolet (#a855f7) and electric cyan (#00e5ff) additive glow against #050507 background.`
    },
    {
      id: 15,
      num: "16",
      title: "Camera Rig Keyframer",
      repo: "Theatre.js",
      fullRepo: "theatre-js/theatre",
      url: "https://github.com/theatre-js/theatre",
      stars: "13.4K",
      cat: "MOTION",
      accent: "#f43f5e",
      tag: "Keyframes · Camera Spline",
      role: "Keyframe motion design editor to direct 3D cameras by hand",
      cmd: "/kuro-studio 3D camera frustum sweeping along spline path in Theatre.js",
      log1: "→ Theatre.js studio sheet · 6-keyframe spline path active",
      log2: "→ Target lock tracking prism + HUD focal readout synced",
      prompt: `Build a Three.js scene directed with Theatre.js camera keyframes.
Visual: A glowing 3D wireframe camera frustum gliding along a luminous bezier spline path, always locked onto a rotating diamond prism at origin, with live focal length and frame telemetry.`
    },
    {
      id: 16,
      num: "17",
      title: "Iridescent Glass Sphere",
      repo: "Drei",
      fullRepo: "pmndrs/drei",
      url: "https://github.com/pmndrs/drei",
      stars: "10.3K",
      cat: "3D",
      accent: "#22d3ee",
      tag: "Transmission · Caustics",
      role: "Ready-made cameras, lights, glass shaders and helpers for R3F",
      cmd: "/kuro-studio iridescent MeshTransmissionMaterial orb + orbital rings in Drei",
      log1: "→ Drei MeshTransmissionMaterial + chromatic IOR dispersion active",
      log2: "→ Dual tilted gyroscope rings + aurora halo running at 60fps",
      prompt: `Build a luxury hero orb using React Three Fiber + Drei MeshTransmissionMaterial.
Subject: Floating iridescent glass sphere with internal prismatic refraction, surrounded by 3 tilted metallic gyroscope rings rotating on distinct axes.
Environment: Minimal dark studio with crisp specular catchlights.`
    },
    {
      id: 17,
      num: "18",
      title: "Volumetric Plasma Core",
      repo: "regl",
      fullRepo: "regl-project/regl",
      url: "https://github.com/regl-project/regl",
      stars: "5.6K",
      cat: "SHADER",
      accent: "#ff5500",
      tag: "Functional WebGL · Plasma",
      role: "Tiny functional WebGL layer for raw high-speed shader art",
      cmd: "/kuro-studio multi-octave interference plasma field in raw regl WebGL",
      log1: "→ regl stateless draw call · 5-octave trigonometric plasma active",
      log2: "→ Hot lava/magenta contour bands rendered at locked 60fps",
      prompt: `Build a full-bleed raw WebGL shader experiment using regl.
Math: Multi-octave trigonometric plasma interference mapped to a high-contrast molten palette (obsidian #050507, ember #ff3b1f, gold #ffb800, hot magenta #ff2a85) with crisp topographic contour lines.`
    }
  ];

  const SKILL_MD = `# kuroqnt Motion Studio DIRECTOR (CLAUDE OPUS 5.6)

You are the creative director and principal graphics engineer of a $15K motion, 3D, and shader studio.
Everything is built in pure code. Zero stock footage, zero video models, zero melted pixels.

## CORE WORKFLOW (NON-NEGOTIABLE)
1. **Brief first.** Before writing code, state: the single message, exact duration, visual palette, and the NEVER list.
2. **Contact sheet first.** Render 6 evenly spaced still frames into a contact sheet. Inspect composition, contrast, and typography before animating.
3. **Lock the look before motion.** If a frame looks flat or plastic, adjust lighting/materials first—never hide weak art direction behind faster movement.
4. **Timeline before code.** Define every beat with exact frame numbers at 60fps.
5. **Greybox 3D first.** Verify silhouette and camera framing before adding shaders or post-processing.
6. **Deterministic clock.** Drive every animation from a single time variable 't = frame / 60' so exports are 100% frame-accurate at 60fps.

## MOTION PHYSICS
- Entrances: ease-out 'cubic-bezier(0.16, 1, 0.3, 1)', 18–24 frames.
- Exits: ease-in 'cubic-bezier(0.7, 0, 0.84, 0)', 10–14 frames. Nothing lingers.
- Weight over smoothness: anticipation before major moves, subtle overshoot on landing.
- Hold readable headlines still for at least 1.0s. Text never jitters while being read.
- Something moves on Frame 0. Never open on black.

## LIGHTING & MATERIALS
- One dominant key light, one razor-sharp rim light, soft contact shadow. Keep the dark sides dark.
- Avoid uniform ambient lighting and plastic clay materials. Use metallic roughness variation, Fresnel rim glow, and selective bloom.

## 18-REPO STACK ROUTING
- **3D Worlds & PBR**: Three.js, React Three Fiber, Drei, Babylon.js, Blender (bpy)
- **Raw Shaders & VFX**: LYGIA, regl, Postprocessing, PixiJS
- **Motion & Video as Code**: Remotion, HyperFrames, GSAP, Theatre.js, Motion Canvas, Anime.js
- **Real-Time Engines & Mastering**: Godot, PlayCanvas, FFmpeg (H.264 yuv420p + AAC +faststart)

## SOUND & SYNC
- Synthesize or align audio hits to exact frame numbers from the same beat config.
- Every major transition or reveal lands within 1 frame of a kick or transient.

## SELF-AUDIT BEFORE EXPORT
- Inspect a 12-frame contact sheet of the final MP4.
- Verify: zero blank frames, zero clipped copy, crisp contrast at mobile scale, smooth 60fps motion.
- Full breakdown & client playbook: https://x.com/kuroqnt/status/2136049540218093982
`;

  // ============================================================================
  // 18 PROCEDURAL 60FPS CANVAS RENDERERS (ZERO EXTERNAL ASSETS, ZERO WEBGL LIMITS)
  // ============================================================================
  function renderScene(id, ctx, w, h, t) {
    ctx.save();
    // Base obsidian background
    ctx.fillStyle = "#06060b";
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    const minD = Math.min(w, h);

    switch (id % 18) {
      case 0: { // 01 Liquid Chrome Torus Knot
        const bg = ctx.createRadialGradient(cx, cy, minD * 0.05, cx, cy, minD * 0.72);
        bg.addColorStop(0, "rgba(255,77,46,0.22)");
        bg.addColorStop(0.5, "rgba(0,229,255,0.08)");
        bg.addColorStop(1, "#050509");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const N = 130;
        const pts = [];
        const R = minD * 0.25;
        const rotY = t * 0.9;
        const rotX = t * 0.55 + 0.4;
        for (let i = 0; i < N; i++) {
          const u = (i / N) * Math.PI * 2;
          const p = 2, q = 3;
          const r = Math.cos(q * u) + 2.15;
          let x = r * Math.cos(p * u) * R * 0.42;
          let y = r * Math.sin(p * u) * R * 0.42;
          let z = -Math.sin(q * u) * R * 0.55;
          // rotate Y
          let x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
          let z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);
          // rotate X
          let y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
          let z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
          const scale = 320 / (320 + z2 + 120);
          pts.push({ sx: cx + x1 * scale * 1.35, sy: cy + y2 * scale * 1.35, z: z2, u, scale });
        }
        pts.sort((a, b) => b.z - a.z);
        for (let i = 0; i < pts.length; i++) {
          const pt = pts[i];
          const rad = minD * 0.046 * pt.scale * (0.85 + 0.25 * Math.sin(pt.u * 6 + t * 4));
          const g = ctx.createRadialGradient(
            pt.sx - rad * 0.35, pt.sy - rad * 0.35, rad * 0.08,
            pt.sx, pt.sy, rad
          );
          const rim = 0.5 + 0.5 * Math.sin(pt.u * 3 - t * 2);
          g.addColorStop(0, "#ffffff");
          g.addColorStop(0.28, rim > 0.5 ? "#d8f6ff" : "#ffd6cc");
          g.addColorStop(0.65, rim > 0.5 ? "#1b4965" : "#6b1d14");
          g.addColorStop(0.92, rim > 0.5 ? "#00e5ff" : "#ff4d2e");
          g.addColorStop(1, "rgba(5,5,9,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }

      case 1: { // 02 Raymarched Neon Warp Tunnel
        const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, minD * 0.75);
        bg.addColorStop(0, "#190a2e");
        bg.addColorStop(1, "#04040a");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = "lighter";
        const rings = 18;
        for (let i = 0; i < rings; i++) {
          const prog = ((i / rings) + t * 0.55) % 1;
          const depth = Math.pow(prog, 2.3);
          const rx = depth * w * 0.78 + 8;
          const ry = depth * h * 0.78 + 8;
          const angle = t * 0.6 + (1 - prog) * 1.4;
          const ox = Math.cos(t * 1.7 + prog * 3) * (1 - prog) * minD * 0.08;
          const oy = Math.sin(t * 1.3 + prog * 3) * (1 - prog) * minD * 0.08;
          const hue = (190 + prog * 140 + t * 40) % 360;
          ctx.save();
          ctx.translate(cx + ox, cy + oy);
          ctx.rotate(angle);
          ctx.strokeStyle = `hsla(${hue}, 100%, 62%, ${Math.min(1, prog * 1.4)})`;
          ctx.lineWidth = Math.max(1.2, depth * 5.5);
          ctx.beginPath();
          const sides = 6;
          for (let s = 0; s <= sides; s++) {
            const a = (s / sides) * Math.PI * 2;
            const px = Math.cos(a) * rx;
            const py = Math.sin(a) * ry;
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.restore();
        }
        // Warp rays
        for (let r = 0; r < 12; r++) {
          const a = (r / 12) * Math.PI * 2 + t * 0.3;
          ctx.strokeStyle = r % 2 === 0 ? "rgba(0,229,255,0.28)" : "rgba(255,42,133,0.22)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * minD * 0.04, cy + Math.sin(a) * minD * 0.04);
          ctx.lineTo(cx + Math.cos(a) * minD * 0.85, cy + Math.sin(a) * minD * 0.85);
          ctx.stroke();
        }
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 2: { // 03 Particle Wave Terrain
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#09061a");
        bg.addColorStop(0.5, "#11092b");
        bg.addColorStop(1, "#05050a");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = "lighter";
        const cols = 26, rows = 20;
        for (let r = rows - 1; r >= 0; r--) {
          const zn = r / rows;
          const persp = 0.25 + zn * 1.15;
          for (let c = 0; c < cols; c++) {
            const xn = (c / (cols - 1)) * 2 - 1;
            const wave =
              Math.sin(xn * 4.5 + t * 2.6 + zn * 5.0) * 0.55 +
              Math.cos(xn * 2.8 - t * 1.9 + zn * 6.5) * 0.45;
            const sx = cx + xn * w * 0.56 * persp;
            const sy = h * 0.24 + zn * h * 0.68 - wave * minD * 0.11 * persp;
            const energy = (wave + 1) * 0.5;
            const rad = (1.2 + energy * 2.8) * persp;
            const hue = 245 - energy * 75;
            ctx.fillStyle = `hsla(${hue}, 95%, ${52 + energy * 38}%, ${0.25 + zn * 0.72})`;
            ctx.beginPath();
            ctx.arc(sx, sy, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 3: { // 04 Kinetic Brutalist Launch Spot
        ctx.fillStyle = "#060609";
        ctx.fillRect(0, 0, w, h);
        // Subtle red glow sweep
        const sweep = ctx.createRadialGradient(
          cx + Math.sin(t * 2) * w * 0.25, cy, 10, cx, cy, minD * 0.7
        );
        sweep.addColorStop(0, "rgba(255,59,31,0.35)");
        sweep.addColorStop(1, "rgba(6,6,9,0)");
        ctx.fillStyle = sweep;
        ctx.fillRect(0, 0, w, h);

        // Scanline grid
        ctx.strokeStyle = "rgba(255,255,255,0.05)";
        ctx.lineWidth = 1;
        for (let y = 0; y < h; y += Math.max(18, Math.floor(h / 14))) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        const beat = Math.floor(t * 1.1) % 3;
        const frac = (t * 1.1) % 1;
        const ease = 1 - Math.pow(1 - Math.min(1, frac * 3.2), 3);
        const words = [
          ["$15K", "AGENCY", "#ff3b1f"],
          ["PURE", "CODE", "#ffffff"],
          ["OPUS 5.6", "60 FPS", "#00ffa3"]
        ][beat];

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const fs = Math.floor(minD * 0.21);
        ctx.font = `900 ${fs}px system-ui, -apple-system, sans-serif`;

        // Kinetic offset entrance
        const off = (1 - ease) * minD * 0.14;
        ctx.fillStyle = "#ffffff";
        ctx.fillText(words[0], cx - off, cy - fs * 0.56);

        // Accent pill bar behind word 2
        const bw = w * 0.74 * ease;
        ctx.fillStyle = words[2];
        ctx.fillRect(cx - bw / 2, cy + fs * 0.08, bw, fs * 1.05);
        ctx.fillStyle = "#050507";
        ctx.fillText(words[1], cx + off, cy + fs * 0.62);

        // Frame counter top right
        ctx.font = `700 ${Math.max(10, Math.floor(minD * 0.042))}px monospace`;
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.textAlign = "left";
        const fnum = String(Math.floor(t * 60) % 900).padStart(3, "0");
        ctx.fillText(`FRM ${fnum}/900 · 60FPS`, w * 0.07, h * 0.13);
        break;
      }

      case 4: { // 05 Procedural Cyber City
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#050611");
        sky.addColorStop(0.54, "#160a2e");
        sky.addColorStop(0.58, "#ff2a85");
        sky.addColorStop(0.62, "#080914");
        sky.addColorStop(1, "#04050a");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        const horiz = h * 0.56;
        // Glowing retro-cyber sun
        const sun = ctx.createRadialGradient(cx, horiz - minD * 0.06, 2, cx, horiz - minD * 0.06, minD * 0.24);
        sun.addColorStop(0, "#fff2a6");
        sun.addColorStop(0.45, "#ff3b6b");
        sun.addColorStop(1, "rgba(255,42,133,0)");
        ctx.fillStyle = sun;
        ctx.beginPath();
        ctx.arc(cx, horiz - minD * 0.06, minD * 0.24, 0, Math.PI * 2);
        ctx.fill();

        // Moving perspective road/grid below horizon
        ctx.strokeStyle = "rgba(0,255,163,0.45)";
        ctx.lineWidth = 1.2;
        for (let i = -8; i <= 8; i++) {
          ctx.beginPath();
          ctx.moveTo(cx + i * w * 0.03, horiz);
          ctx.lineTo(cx + i * w * 0.22, h);
          ctx.stroke();
        }
        for (let j = 0; j < 10; j++) {
          const p = ((j / 10) + t * 0.65) % 1;
          const y = horiz + Math.pow(p, 2.2) * (h - horiz);
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        // Flying skyline skyscrapers left & right
        for (let side of [-1, 1]) {
          for (let b = 0; b < 7; b++) {
            const prog = ((b / 7) + t * 0.35) % 1;
            const z = Math.pow(prog, 1.8);
            const bx = cx + side * (w * 0.08 + z * w * 0.44);
            const bw = (w * 0.05 + z * w * 0.14);
            const bh = (h * 0.14 + ((b * 37) % 100) / 100 * h * 0.24) * (0.4 + z * 0.9);
            const by = horiz + z * (h - horiz) * 0.65 - bh;
            ctx.fillStyle = "#0a0c18";
            ctx.strokeStyle = b % 2 === 0 ? "rgba(0,255,163,0.85)" : "rgba(255,42,133,0.85)";
            ctx.lineWidth = 1.5;
            ctx.fillRect(bx - bw / 2, by, bw, bh);
            ctx.strokeRect(bx - bw / 2, by, bw, bh);
            // Emissive window strips
            ctx.fillStyle = b % 2 === 0 ? "rgba(0,255,163,0.45)" : "rgba(0,229,255,0.45)";
            for (let wy = by + 8; wy < by + bh - 8; wy += Math.max(8, bh / 7)) {
              ctx.fillRect(bx - bw * 0.32, wy, bw * 0.64, 2.5);
            }
          }
        }
        break;
      }

      case 5: { // 06 Holographic Bloom Ribbons
        ctx.fillStyle = "#05050a";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        const colors = ["#ff2a85", "#00e5ff", "#ffb800", "#8b5cf6", "#00ffa3"];
        for (let r = 0; r < 5; r++) {
          ctx.beginPath();
          const phase = r * 1.15;
          for (let i = 0; i <= 80; i++) {
            const p = i / 80;
            const x = p * w;
            const y = cy +
              Math.sin(p * Math.PI * 3.2 + t * 2.4 + phase) * h * 0.22 +
              Math.cos(p * Math.PI * 5.0 - t * 1.7 + phase) * h * 0.09;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = colors[r];
          ctx.lineWidth = minD * 0.038;
          ctx.globalAlpha = 0.22;
          ctx.stroke();
          ctx.lineWidth = minD * 0.011;
          ctx.globalAlpha = 0.92;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 6: { // 07 60fps Frame Engine (HyperFrames Timeline HUD)
        ctx.fillStyle = "#08080e";
        ctx.fillRect(0, 0, w, h);
        // Subtle grid
        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        for (let x = 0; x < w; x += w / 8) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        // Bezier velocity curve top half
        ctx.strokeStyle = "#ff9500";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const p = i / 60;
          const x = w * 0.08 + p * w * 0.84;
          const v = Math.sin(p * Math.PI * 2 + t * 2.5) * 0.5 + 0.5;
          const y = h * 0.16 + (1 - Math.pow(v, 1.5)) * h * 0.24;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        // 4 timeline tracks
        const tracks = ["#ff4d2e", "#00e5ff", "#a855f7", "#00ffa3"];
        for (let k = 0; k < 4; k++) {
          const ty = h * 0.5 + k * h * 0.11;
          ctx.fillStyle = "rgba(255,255,255,0.05)";
          ctx.fillRect(w * 0.08, ty, w * 0.84, h * 0.07);
          const bx = w * 0.1 + ((k * 0.18 + Math.sin(t * 1.4 + k) * 0.06 + 0.08) * w * 0.55);
          const bw = w * (0.24 + (k % 2) * 0.14);
          ctx.fillStyle = tracks[k];
          ctx.globalAlpha = 0.85;
          ctx.fillRect(bx, ty + 2, bw, h * 0.07 - 4);
          ctx.globalAlpha = 1;
        }
        // Flying playhead
        const px = w * 0.08 + ((t * 0.35) % 1) * w * 0.84;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(px, h * 0.1); ctx.lineTo(px, h * 0.94); ctx.stroke();
        ctx.fillStyle = "#ff4d2e";
        ctx.beginPath(); ctx.arc(px, h * 0.1, 6, 0, Math.PI * 2); ctx.fill();
        break;
      }

      case 7: { // 08 Audio-Reactive Spectrum
        ctx.fillStyle = "#05060b";
        ctx.fillRect(0, 0, w, h);
        const pulse = Math.pow(Math.sin(t * 6.6) * 0.5 + 0.5, 3);
        const coreR = minD * (0.14 + pulse * 0.04);
        const glow = ctx.createRadialGradient(cx, cy, coreR * 0.2, cx, cy, minD * 0.48);
        glow.addColorStop(0, "rgba(0,212,255,0.65)");
        glow.addColorStop(0.5, "rgba(255,42,133,0.18)");
        glow.addColorStop(1, "rgba(5,6,11,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        const bars = 48;
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < bars; i++) {
          const a = (i / bars) * Math.PI * 2 - Math.PI / 2;
          const amp = (0.25 + 0.75 * Math.abs(Math.sin(i * 0.45 + t * 5.2) * Math.cos(i * 0.22 - t * 3.1))) * (0.7 + pulse * 0.55);
          const r1 = coreR + 6;
          const r2 = r1 + amp * minD * 0.25;
          ctx.strokeStyle = i % 2 === 0 ? "#00e5ff" : "#ff2a85";
          ctx.lineWidth = Math.max(2, minD * 0.012);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
          ctx.stroke();
        }
        // Shockwave ring
        const sw = ((t * 1.1) % 1);
        ctx.strokeStyle = `rgba(0,229,255,${(1 - sw) * 0.65})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR + sw * minD * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 8: { // 09 Staggered Grid Matrix (Anime.js)
        ctx.fillStyle = "#06060a";
        ctx.fillRect(0, 0, w, h);
        const cols = 7, rows = 5;
        const padX = w * 0.1, padY = h * 0.14;
        const cw = (w - padX * 2) / cols;
        const ch = (h - padY * 2) / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const dist = Math.hypot(c - (cols - 1) / 2, r - (rows - 1) / 2);
            const wave = Math.sin(dist * 1.15 - t * 4.2) * 0.5 + 0.5;
            const elev = Math.pow(wave, 2.2);
            const x = padX + c * cw + cw * 0.12;
            const y = padY + r * ch + ch * 0.12 - elev * ch * 0.34;
            const tw = cw * 0.76, th = ch * 0.76;
            ctx.fillStyle = elev > 0.55
              ? `rgba(255, 77, 46, ${0.35 + elev * 0.65})`
              : `rgba(28, 30, 44, ${0.75 + elev * 0.25})`;
            ctx.strokeStyle = elev > 0.55 ? "#ff9b85" : "rgba(255,255,255,0.12)";
            ctx.lineWidth = 1.4;
            ctx.fillRect(x, y, tw, th);
            ctx.strokeRect(x, y, tw, th);
          }
        }
        break;
      }

      case 9: { // 10 Swarm Particle Vortex (PixiJS)
        ctx.fillStyle = "#040409";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        const N = 160;
        for (let i = 0; i < N; i++) {
          const arm = i % 3;
          const p = ((i / N) + t * 0.18) % 1;
          const rad = (1 - p) * minD * 0.45 + 6;
          const ang = p * 8.5 + arm * (Math.PI * 2 / 3) - t * 1.6;
          const x = cx + Math.cos(ang) * rad;
          const y = cy + Math.sin(ang) * rad * 0.78;
          const x2 = cx + Math.cos(ang - 0.18) * (rad + 5);
          const y2 = cy + Math.sin(ang - 0.18) * (rad + 5) * 0.78;
          ctx.strokeStyle = arm === 0 ? "#ffb800" : arm === 1 ? "#00e5ff" : "#ff4d2e";
          ctx.lineWidth = 1.5 + (1 - p) * 2.5;
          ctx.globalAlpha = Math.sin(p * Math.PI);
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
        }
        const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, minD * 0.16);
        core.addColorStop(0, "#ffffff");
        core.addColorStop(0.4, "#ffb800");
        core.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = core;
        ctx.beginPath(); ctx.arc(cx, cy, minD * 0.16, 0, Math.PI * 2); ctx.fill();
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 10: { // 11 Elastic Spring Morph (GSAP)
        ctx.fillStyle = "#06080d";
        ctx.fillRect(0, 0, w, h);
        const phase = (t * 0.85) % 2;
        const spread = phase < 1
          ? 1 - Math.pow(1 - phase, 4)
          : Math.pow(2 - phase, 3);
        const cards = [
          { dx: -1, dy: -1, c: "#00ff88" },
          { dx: 1, dy: -1, c: "#00e5ff" },
          { dx: -1, dy: 1, c: "#ff4d2e" },
          { dx: 1, dy: 1, c: "#a855f7" }
        ];
        const cw = w * 0.34, ch = h * 0.28;
        for (const cd of cards) {
          const x = cx + cd.dx * w * 0.2 * spread - cw / 2;
          const y = cy + cd.dy * h * 0.19 * spread - ch / 2;
          ctx.fillStyle = "rgba(18,20,30,0.9)";
          ctx.strokeStyle = cd.c;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(x, y, cw, ch, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = cd.c;
          ctx.fillRect(x + cw * 0.12, y + ch * 0.25, cw * 0.55, 5);
          ctx.fillStyle = "rgba(255,255,255,0.28)";
          ctx.fillRect(x + cw * 0.12, y + ch * 0.55, cw * 0.72, 4);
        }
        break;
      }

      case 11: { // 12 Isometric Cyber Monolith (Babylon.js)
        ctx.fillStyle = "#06060b";
        ctx.fillRect(0, 0, w, h);
        const s = minD * 0.11;
        for (let gx = -1; gx <= 1; gx++) {
          for (let gy = -1; gy <= 1; gy++) {
            const lift = Math.sin(t * 2.8 + gx * 1.1 + gy * 1.3) * s * 0.55;
            const ix = cx + (gx - gy) * s * 1.08;
            const iy = cy + (gx + gy) * s * 0.58 - lift;
            const bh = s * 1.45;
            // Top face
            ctx.fillStyle = (gx === 0 && gy === 0) ? "#ff6b35" : "#1b1d2e";
            ctx.strokeStyle = (gx === 0 && gy === 0) ? "#ffd166" : "rgba(0,229,255,0.5)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(ix, iy - s * 0.55);
            ctx.lineTo(ix + s * 0.95, iy);
            ctx.lineTo(ix, iy + s * 0.55);
            ctx.lineTo(ix - s * 0.95, iy);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Left face
            ctx.fillStyle = "#10121f";
            ctx.beginPath();
            ctx.moveTo(ix - s * 0.95, iy);
            ctx.lineTo(ix, iy + s * 0.55);
            ctx.lineTo(ix, iy + s * 0.55 + bh);
            ctx.lineTo(ix - s * 0.95, iy + bh);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Right face
            ctx.fillStyle = "#090a13";
            ctx.beginPath();
            ctx.moveTo(ix + s * 0.95, iy);
            ctx.lineTo(ix, iy + s * 0.55);
            ctx.lineTo(ix, iy + s * 0.55 + bh);
            ctx.lineTo(ix + s * 0.95, iy + bh);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
          }
        }
        break;
      }

      case 12: { // 13 Sculpted Studio Light Rig (Blender)
        ctx.fillStyle = "#050508";
        ctx.fillRect(0, 0, w, h);
        const lx = cx + Math.cos(t * 1.6) * w * 0.34;
        const ly = cy - h * 0.25 + Math.sin(t * 1.6) * h * 0.1;
        // Key light cone
        const cone = ctx.createRadialGradient(lx, ly, 4, cx, cy, minD * 0.65);
        cone.addColorStop(0, "rgba(245,166,35,0.55)");
        cone.addColorStop(0.5, "rgba(245,166,35,0.12)");
        cone.addColorStop(1, "rgba(5,5,8,0)");
        ctx.fillStyle = cone;
        ctx.fillRect(0, 0, w, h);
        // Sculpted metallic cylinder/pedestal
        const pw = minD * 0.36, ph = minD * 0.36;
        const grad = ctx.createLinearGradient(cx - pw / 2, cy, cx + pw / 2, cy);
        const spec = 0.5 + Math.cos(t * 1.6) * 0.32;
        grad.addColorStop(0, "#0b0c12");
        grad.addColorStop(Math.max(0.05, spec - 0.15), "#2e3142");
        grad.addColorStop(Math.min(0.95, Math.max(0.06, spec)), "#fff3d1");
        grad.addColorStop(Math.min(0.99, spec + 0.18), "#3a2510");
        grad.addColorStop(1, "#00e5ff");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy + minD * 0.04, minD * 0.22, 0, Math.PI * 2);
        ctx.fill();
        // Orbiting light indicator
        ctx.fillStyle = "#ffe082";
        ctx.beginPath(); ctx.arc(lx, ly, 6, 0, Math.PI * 2); ctx.fill();
        break;
      }

      case 13: { // 14 TypeScript Node Graph (Motion Canvas)
        ctx.fillStyle = "#060810";
        ctx.fillRect(0, 0, w, h);
        const nodes = [
          { x: w * 0.18, y: cy, l: "PROMPT", c: "#ff4d2e" },
          { x: w * 0.5, y: h * 0.3, l: "OPUS 5.6", c: "#38bdf8" },
          { x: w * 0.5, y: h * 0.7, l: "SHADER", c: "#a855f7" },
          { x: w * 0.82, y: cy, l: "60FPS", c: "#00ffa3" }
        ];
        const edges = [[0, 1], [0, 2], [1, 3], [2, 3]];
        for (let e = 0; e < edges.length; e++) {
          const a = nodes[edges[e][0]], b = nodes[edges[e][1]];
          ctx.strokeStyle = "rgba(56,189,248,0.32)";
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          const p = (t * 0.9 + e * 0.25) % 1;
          const px = a.x + (b.x - a.x) * p;
          const py = a.y + (b.y - a.y) * p;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        for (const n of nodes) {
          const nw = w * 0.24, nh = h * 0.16;
          ctx.fillStyle = "#0f1424";
          ctx.strokeStyle = n.c;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(n.x - nw / 2, n.y - nh / 2, nw, nh, 8); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 ${Math.max(9, Math.floor(minD * 0.052))}px monospace`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(n.l, n.x, n.y);
        }
        break;
      }

      case 14: { // 15 WebGPU Crystal Lattice (PlayCanvas)
        ctx.fillStyle = "#060410";
        ctx.fillRect(0, 0, w, h);
        const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, minD * 0.45);
        bg.addColorStop(0, "rgba(168,85,247,0.5)");
        bg.addColorStop(1, "rgba(6,4,16,0)");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        // Project 3D octahedron/icosahedron vertices
        const phi = 1.618;
        const raw = [
          [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
          [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
          [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
        ];
        const aY = t * 1.1, aX = t * 0.7;
        const proj = raw.map(([x, y, z]) => {
          const x1 = x * Math.cos(aY) + z * Math.sin(aY);
          const z1 = -x * Math.sin(aY) + z * Math.cos(aY);
          const y2 = y * Math.cos(aX) - z1 * Math.sin(aX);
          const z2 = y * Math.sin(aX) + z1 * Math.cos(aX);
          const s = minD * 0.16 * (3.5 / (3.5 + z2));
          return { x: cx + x1 * s, y: cy + y2 * s, z: z2 };
        });
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "rgba(0,229,255,0.65)";
        ctx.lineWidth = 1.5;
        for (let i = 0; i < proj.length; i++) {
          for (let j = i + 1; j < proj.length; j++) {
            const d = Math.hypot(raw[i][0] - raw[j][0], raw[i][1] - raw[j][1], raw[i][2] - raw[j][2]);
            if (d < 2.1) {
              ctx.beginPath(); ctx.moveTo(proj[i].x, proj[i].y); ctx.lineTo(proj[j].x, proj[j].y); ctx.stroke();
            }
          }
          ctx.fillStyle = "#e879f9";
          ctx.beginPath(); ctx.arc(proj[i].x, proj[i].y, 3.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 15: { // 16 Camera Rig Keyframer (Theatre.js)
        ctx.fillStyle = "#08060c";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(244,63,94,0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const a = (i / 60) * Math.PI * 2;
          const x = cx + Math.cos(a) * w * 0.36;
          const y = cy + Math.sin(a * 2) * h * 0.22;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const ca = t * 1.4;
        const camX = cx + Math.cos(ca) * w * 0.36;
        const camY = cy + Math.sin(ca * 2) * h * 0.22;
        ctx.strokeStyle = "rgba(0,229,255,0.45)";
        ctx.fillStyle = "rgba(0,229,255,0.14)";
        ctx.beginPath();
        ctx.moveTo(camX, camY);
        ctx.lineTo(cx - minD * 0.14, cy - minD * 0.12);
        ctx.lineTo(cx + minD * 0.14, cy + minD * 0.12);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 1.2);
        const s = minD * 0.11;
        ctx.strokeRect(-s, -s, s * 2, s * 2);
        ctx.restore();
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath(); ctx.arc(camX, camY, 6, 0, Math.PI * 2); ctx.fill();
        break;
      }

      case 16: { // 17 Iridescent Glass Sphere (Drei)
        ctx.fillStyle = "#05070e";
        ctx.fillRect(0, 0, w, h);
        const R = minD * 0.26;
        const orb = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.32, R * 0.05, cx, cy, R);
        orb.addColorStop(0, "#ffffff");
        orb.addColorStop(0.28, "#67e8f9");
        orb.addColorStop(0.62, "#6366f1");
        orb.addColorStop(0.88, "#ec4899");
        orb.addColorStop(1, "rgba(5,7,14,0)");
        ctx.fillStyle = orb;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
        ctx.globalCompositeOperation = "lighter";
        for (let r = 0; r < 3; r++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (0.7 + r * 0.35) + r * 1.1);
          ctx.strokeStyle = r === 0 ? "#22d3ee" : r === 1 ? "#f472b6" : "#a78bfa";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(0, 0, R * (1.28 + r * 0.15), R * 0.38, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.globalCompositeOperation = "source-over";
        break;
      }

      case 17: { // 18 Volumetric Plasma Core (regl)
        ctx.fillStyle = "#06040a";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        const blobs = [
          { f1: 1.3, f2: 0.9, c: "rgba(255,59,31,0.62)" },
          { f1: -1.1, f2: 1.4, c: "rgba(255,42,133,0.55)" },
          { f1: 0.8, f2: -1.2, c: "rgba(255,184,0,0.48)" },
          { f1: -0.9, f2: -0.8, c: "rgba(139,92,246,0.52)" }
        ];
        for (let i = 0; i < blobs.length; i++) {
          const b = blobs[i];
          const bx = cx + Math.sin(t * b.f1 + i * 1.5) * w * 0.26;
          const by = cy + Math.cos(t * b.f2 + i * 1.9) * h * 0.24;
          const br = minD * (0.36 + 0.08 * Math.sin(t * 2.5 + i));
          const g = ctx.createRadialGradient(bx, by, 4, bx, by, br);
          g.addColorStop(0, b.c);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = "rgba(255,255,255,0.26)";
        ctx.lineWidth = 1.2;
        for (let k = 1; k <= 5; k++) {
          ctx.beginPath();
          const rad = minD * (0.08 * k);
          for (let a = 0; a <= 64; a++) {
            const ang = (a / 64) * Math.PI * 2;
            const wobble = Math.sin(ang * 4 + t * 3 + k) * minD * 0.035;
            const px = cx + Math.cos(ang) * (rad + wobble);
            const py = cy + Math.sin(ang) * (rad + wobble);
            if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.globalCompositeOperation = "source-over";
        break;
      }
    }
    ctx.restore();
  }

  return { SCENES, SKILL_MD, renderScene };
})();
