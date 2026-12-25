// kuroqnt Motion Studio — 18 Verified Dec 2026 Open-Source Repos (588K+ ★)
window.KURO_STUDIO = (() => {
  const SCENES = [
    {
      num: "01",
      id: "gsplat-lite",
      cat: "3DGS",
      title: "3DGS Bubble Portals",
      repo: "Gaussian Splat Lite 2.0",
      fullRepo: "WilliamLiu-1997/Gaussian-Splat-Lite",
      url: "https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite",
      stars: "1.2K",
      tag: "WebGPU · Portals",
      clip: "./clips/gsplat-lite.mp4",
      poster: "./clips/gsplat-lite.jpg",
      role: "Walk through live volumetric portals between 3D Gaussian Splat scenes in WebGPU with programmable per-splat shader modifiers.",
      prompt: "Using WilliamLiu-1997/Gaussian-Splat-Lite with WebGPU, build a 60fps 3DGS portal transition scene: stream two photorealistic Gaussian splat environments, attach a spherical portal shader modifier with refractive rim distortion, and animate a smooth camera fly-through from scene A into scene B at 1080p60."
    },
    {
      num: "02",
      id: "lichtfeld",
      cat: "3DGS",
      title: "5M-Splat LiDAR Worlds",
      repo: "LichtFeld Studio",
      fullRepo: "MrNeRF/LichtFeld-Studio",
      url: "https://github.com/MrNeRF/LichtFeld-Studio",
      stars: "4.3K",
      tag: "Local GPU · 5M Splats",
      clip: "./clips/lichtfeld.mp4",
      poster: "./clips/lichtfeld.jpg",
      role: "Train, inspect, edit, and export 5M-splat photorealistic 3D Gaussian Splat worlds 100% locally on a single GPU.",
      prompt: "Automate MrNeRF/LichtFeld-Studio via CLI and Python scripting: ingest a raw camera/LiDAR capture folder, train a 5M-splat photorealistic 3DGS scene locally, prune floating artifacts, keyframe a smooth 6-second cinema dolly arc, and export a 60fps 4K ProRes/MP4 flythrough."
    },
    {
      num: "03",
      id: "spark",
      cat: "3DGS",
      title: "Real-Time 3DGS Water",
      repo: "SparkJS",
      fullRepo: "sparkjsdev/spark",
      url: "https://github.com/sparkjsdev/spark",
      stars: "4.2K",
      tag: "World Labs · Three.js",
      clip: "./clips/spark.mp4",
      poster: "./clips/spark.jpg",
      role: "World Labs' next-gen 3D Gaussian Splatting renderer for Three.js with real-time dynamic splat physics and custom GPU sorting.",
      prompt: "Set up sparkjsdev/spark inside a Vite + Three.js project to render a real-time dynamic 3DGS water tank with floating rigid-body interaction, caustic light refraction, and 60fps GPU splat sorting. Export a clean 1080p60 showcase orbit."
    },
    {
      num: "04",
      id: "genesis",
      cat: "PHYSICS",
      title: "4D Soft-Body & Robotics",
      repo: "Genesis",
      fullRepo: "Genesis-Embodied-AI/genesis-world",
      url: "https://github.com/Genesis-Embodied-AI/genesis-world",
      stars: "30.5K",
      tag: "43M FPS · MPM/FEM",
      clip: "./clips/genesis.mp4",
      poster: "./clips/genesis.jpg",
      role: "Universal 4D physics engine simulating liquids, soft-body bubbles, cloth, fire, and robotic arms at up to 43M FPS.",
      prompt: "Write a Genesis-Embodied-AI/genesis-world Python scene with dual robotic grippers compressing a translucent iridescent MPM soft-body sphere under studio rim lighting. Render 360 frames at 60fps using Genesis's raytraced camera pipeline and encode to lossless MP4."
    },
    {
      num: "05",
      id: "warp",
      cat: "PHYSICS",
      title: "GPU Hydraulic Destruction",
      repo: "NVIDIA Warp",
      fullRepo: "NVIDIA/warp",
      url: "https://github.com/NVIDIA/warp",
      stars: "7.5K",
      tag: "CUDA · Fracture Sim",
      clip: "./clips/warp.mp4",
      poster: "./clips/warp.jpg",
      role: "NVIDIA's Python-to-CUDA simulation kernel framework for real-time metal buckling, brittle fracture, and MPM destruction.",
      prompt: "Build an NVIDIA/warp GPU simulation comparing plastic buckling (aluminum can), cell-wall collapse (copper honeycomb), and brittle fracture (porcelain vase) under a synchronized hydraulic press. Export Alembic caches + camera-locked 1080p60 split-screen render."
    },
    {
      num: "06",
      id: "taichi",
      cat: "PHYSICS",
      title: "Bioluminescent GPU Fluid",
      repo: "Taichi",
      fullRepo: "taichi-dev/taichi",
      url: "https://github.com/taichi-dev/taichi",
      stars: "28.5K",
      tag: "MLS-MPM · Vulkan",
      clip: "./clips/taichi.mp4",
      poster: "./clips/taichi.jpg",
      role: "Write high-performance GPU smoke, fluid, snow, and glowing particle simulations directly in Python with zero C++ boilerplate.",
      prompt: "Using taichi-dev/taichi MLS-MPM solver on GPU, simulate 500K bioluminescent fluid particles splashing over a glowing Stanford bunny mesh on a pure black studio stage. Render with volumetric emission bloom at 60fps."
    },
    {
      num: "07",
      id: "trellis",
      cat: "AI 3D",
      title: "Single-Image to PBR 3D",
      repo: "Microsoft TRELLIS",
      fullRepo: "microsoft/TRELLIS",
      url: "https://github.com/microsoft/TRELLIS",
      stars: "14.7K",
      tag: "SLAT · Mesh + Splat",
      clip: "./clips/trellis.mp4",
      poster: "./clips/trellis.jpg",
      role: "Convert a single concept image into structured 3D latents exporting clean PBR meshes, radiance fields, and Gaussian splats.",
      prompt: "Run microsoft/TRELLIS inference on a hero concept image to generate both a high-res textured GLB mesh and a 3DGS asset. Load the resulting mesh into a dark 3-point studio turntable with wireframe + heatmap diagnostic passes."
    },
    {
      num: "08",
      id: "hunyuan3d",
      cat: "AI 3D",
      title: "Neural Character Sculpting",
      repo: "Hunyuan3D-2",
      fullRepo: "Tencent-Hunyuan/Hunyuan3D-2",
      url: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
      stars: "16.1K",
      tag: "DiT 3D · PBR Paint",
      clip: "./clips/hunyuan3d.mp4",
      poster: "./clips/hunyuan3d.jpg",
      role: "Generate high-resolution metallic characters, armor, and studio-ready PBR textures from text or reference frames.",
      prompt: "Use Tencent-Hunyuan/Hunyuan3D-2 shape + paint pipeline to generate a brushed-titanium sci-fi character bust with 4K metallic/roughness PBR maps, then auto-light it with dual rim lights and render a 5-second slow-push hero reveal."
    },
    {
      num: "09",
      id: "wan22",
      cat: "CINEMA",
      title: "Open-Source AI Cinema",
      repo: "Wan2.2",
      fullRepo: "Wan-Video/Wan2.2",
      url: "https://github.com/Wan-Video/Wan2.2",
      stars: "20.8K",
      tag: "MoE Video · 1080p",
      clip: "./clips/wan22.mp4",
      poster: "./clips/wan22.jpg",
      role: "Flagship open-source MoE video foundation model for cinematic camera motion, metallic reflections, and zero-artifact lighting.",
      prompt: "Configure Wan-Video/Wan2.2 I2V pipeline with a 3D keyframe anchor: lock camera dolly speed, enforce high-contrast studio rim lighting and realistic specular reflections, and output a 5-second 1080p cinema shot with zero temporal flicker."
    },
    {
      num: "10",
      id: "framepack",
      cat: "CINEMA",
      title: "6GB GPU Long-Form Motion",
      repo: "FramePack",
      fullRepo: "lllyasviel/FramePack",
      url: "https://github.com/lllyasviel/FramePack",
      stars: "17.6K",
      tag: "6GB VRAM · 60s Clips",
      clip: "./clips/framepack.mp4",
      poster: "./clips/framepack.jpg",
      role: "Pack input context frames so long, temporally coherent AI motion videos run smoothly even on a single 6GB laptop GPU.",
      prompt: "Run lllyasviel/FramePack in bidirectional progressive sampling mode to extend a dark bioluminescent macro shot into a seamless 15-second 60fps loop with smooth organic flow and zero drift."
    },
    {
      num: "11",
      id: "ltx-video",
      cat: "CINEMA",
      title: "Real-Time Volumetric VFX",
      repo: "LTX-Video",
      fullRepo: "Lightricks/LTX-Video",
      url: "https://github.com/Lightricks/LTX-Video",
      stars: "11.8K",
      tag: "Real-Time DiT · VFX",
      clip: "./clips/ltx-video.mp4",
      poster: "./clips/ltx-video.jpg",
      role: "Generate volumetric smoke plumes, explosions, and cinema shots faster than real-time playback with keyframe conditioning.",
      prompt: "Run Lightricks/LTX-Video with start/end keyframe conditioning to synthesize a high-contrast volumetric white smoke plume rising on a pure #000000 alpha-ready plate for compositing over 3D titles."
    },
    {
      num: "12",
      id: "comfyui",
      cat: "CINEMA",
      title: "Node-Based AI VFX Studio",
      repo: "ComfyUI",
      fullRepo: "Comfy-Org/ComfyUI",
      url: "https://github.com/Comfy-Org/ComfyUI",
      stars: "153.0K",
      tag: "Graph Engine · API",
      clip: "./clips/comfyui.mp4",
      poster: "./clips/comfyui.jpg",
      role: "The fastest local node-graph engine chaining 3D depth passes, ControlNet, Wan2.2, LTX-Video, and upscaling into one API.",
      prompt: "Export a headless Comfy-Org/ComfyUI workflow JSON that takes a Blender depth + normal pass, runs photorealistic texture/lighting synthesis with temporal consistency, upscales to 4K, and triggers automatically from Claude Code via the ComfyUI API."
    },
    {
      num: "13",
      id: "hyperframes",
      cat: "MOTION",
      title: "HTML-to-Broadcast MP4",
      repo: "HyperFrames",
      fullRepo: "heygen-com/hyperframes",
      url: "https://github.com/heygen-com/hyperframes",
      stars: "113.8K",
      tag: "HTML/CSS → MP4",
      clip: "./clips/hyperframes.mp4",
      poster: "./clips/hyperframes.jpg",
      role: "Write pure HTML, CSS, SVG, and WebGL compositions — HyperFrames renders frame-accurate 60fps MP4 launch videos with audio.",
      prompt: "Scaffold a heygen-com/hyperframes project for a 20-second dark SaaS launch commercial: build staggered kinetic typography, glassmorphic UI cards, spring camera zooms, and beat-synced transitions, then render a crisp 1080p60 MP4."
    },
    {
      num: "14",
      id: "remotion",
      cat: "MOTION",
      title: "Programmatic React Motion",
      repo: "Remotion",
      fullRepo: "remotion-dev/remotion",
      url: "https://github.com/remotion-dev/remotion",
      stars: "81.5K",
      tag: "React · Spring Physics",
      clip: "./clips/remotion.mp4",
      poster: "./clips/remotion.jpg",
      role: "Build data-driven product teasers, 3D WebGL sequences, and kinetic brand reels in React with deterministic frame rendering.",
      prompt: "Create a remotion-dev/remotion 1080x1350 60fps composition using spring() physics, Three.js viewport embeds, and synchronized audio waveforms. Render 100% deterministically via npx remotion render."
    },
    {
      num: "15",
      id: "motion-canvas",
      cat: "MOTION",
      title: "Procedural Vector Cinema",
      repo: "Motion Canvas",
      fullRepo: "motion-canvas/motion-canvas",
      url: "https://github.com/motion-canvas/motion-canvas",
      stars: "21.7K",
      tag: "TypeScript · Timeline",
      clip: "./clips/motion-canvas.mp4",
      poster: "./clips/motion-canvas.jpg",
      role: "Generator-based TypeScript animation engine with live visual timeline scrubbing for crisp technical breakdowns and UI demos.",
      prompt: "Build a motion-canvas/motion-canvas TypeScript scene animating an AI agent architecture diagram: morphing vector nodes, glowing data packets along cubic Bezier splines, and smooth camera rack-focus transitions at 60fps."
    },
    {
      num: "16",
      id: "manim",
      cat: "MOTION",
      title: "3D Math & Shader Explainers",
      repo: "Manim Community",
      fullRepo: "ManimCommunity/manim",
      url: "https://github.com/ManimCommunity/manim",
      stars: "44.9K",
      tag: "Python · OpenGL 3D",
      clip: "./clips/manim.mp4",
      poster: "./clips/manim.jpg",
      role: "Precision programmatic 3D surfaces, vector fields, and dark-mode explainer animations rendered cleanly via OpenGL.",
      prompt: "Write a ManimCommunity/manim ThreeDScene rendering a glowing parametric manifold morphing in real time with dynamic camera orbit, crisp monospace annotations, and smooth rate_functions at 1080p60."
    },
    {
      num: "17",
      id: "effekseer",
      cat: "VFX",
      title: "AAA Particle & Volumetric VFX",
      repo: "Effekseer",
      fullRepo: "effekseer/Effekseer",
      url: "https://github.com/effekseer/Effekseer",
      stars: "2.9K",
      tag: "VFX Runtime · WebGL",
      clip: "./clips/effekseer.mp4",
      poster: "./clips/effekseer.jpg",
      role: "Open-source AAA particle, sword-slash, wind-foliage, and volumetric distortion VFX engine with WebGL/Three.js runtime.",
      prompt: "Generate an effekseer/Effekseer volumetric particle emitter with wind turbulence, ember trails, and heat-haze distortion, then mount it via EffekseerForWebGL inside a dark Three.js hero scene at 60fps."
    },
    {
      num: "18",
      id: "theatre",
      cat: "VFX",
      title: "WebGL Keyframe Cinema",
      repo: "Theatre.js",
      fullRepo: "theatre-js/theatre",
      url: "https://github.com/theatre-js/theatre",
      stars: "13.4K",
      tag: "Graph Editor · Camera",
      clip: "./clips/theatre.mp4",
      poster: "./clips/theatre.jpg",
      role: "Cinema-grade keyframe graph editor and camera choreography studio for Three.js, WebGPU, and interactive 3D worlds.",
      prompt: "Wire theatre-js/theatre into a dark atmospheric 3D street scene: bind camera position, focal length, volumetric fog density, and lantern intensity to a Theatre.js sheet with custom Bezier easing curves for a 10-second cinema dolly shot."
    }
  ];

  const SKILL_MD = `---
name: kuroqnt-opus56-motion-studio
description: Turn Claude Opus 5.6 + Claude Code into a full 3D, 3DGS, GPU physics, AI cinema, and programmatic motion studio using 18 verified open-source GitHub repos (588K+ stars).
---

# kuroqnt Motion Studio — Opus 5.6 Director SKILL.md

You are the Creative Director & Lead Graphics Engineer for a zero-agency, code-first 3D & motion production pipeline powered by Claude Opus 5.6.

## Core Rules
1. Never ship generic templates, stock footage, or flat 2D filler. Every frame must have real 3D depth, volumetric lighting, physical motion, or crisp kinetic typography.
2. Pick the right open-source stack from the 18 verified repos below for the job:
   - **3DGS & Real-Time Worlds:** Gaussian Splat Lite 2.0 (WilliamLiu-1997/Gaussian-Splat-Lite), LichtFeld Studio (MrNeRF/LichtFeld-Studio), SparkJS (sparkjsdev/spark)
   - **GPU Physics & Destruction:** Genesis (Genesis-Embodied-AI/genesis-world), NVIDIA Warp (NVIDIA/warp), Taichi (taichi-dev/taichi)
   - **AI 3D Asset Generation:** Microsoft TRELLIS (microsoft/TRELLIS), Hunyuan3D-2 (Tencent-Hunyuan/Hunyuan3D-2)
   - **AI Cinema & VFX Compositing:** Wan2.2 (Wan-Video/Wan2.2), FramePack (lllyasviel/FramePack), LTX-Video (Lightricks/LTX-Video), ComfyUI (Comfy-Org/ComfyUI)
   - **Code-to-Video & Motion Graphics:** HyperFrames (heygen-com/hyperframes), Remotion (remotion-dev/remotion), Motion Canvas (motion-canvas/motion-canvas), Manim (ManimCommunity/manim)
   - **VFX & Camera Choreography:** Effekseer (effekseer/Effekseer), Theatre.js (theatre-js/theatre)

## 5-Layer Production Pipeline
1. **Asset & World Layer:** Generate hero 3D meshes (TRELLIS / Hunyuan3D-2) or capture/stream 5M-splat worlds (LichtFeld / Gaussian Splat Lite 2.0 / SparkJS).
2. **Physics & Simulation Layer:** Run real MPM/FEM fluid, cloth, soft-body, or fracture simulations (Genesis / NVIDIA Warp / Taichi).
3. **Cinema & VFX Layer:** Add volumetric smoke, particles, and AI cinema shots (LTX-Video / Wan2.2 / FramePack / ComfyUI / Effekseer).
4. **Choreography & Motion Layer:** Animate camera splines, spring UI cards, and kinetic typography (Theatre.js / HyperFrames / Remotion / Motion Canvas / Manim).
5. **Deterministic Master Export:** Always render 60fps H.264 yuv420p (-movflags +faststart) with beat-synced audio and verify frames visually before delivery.
`;

  return { SCENES, SKILL_MD };
})();
