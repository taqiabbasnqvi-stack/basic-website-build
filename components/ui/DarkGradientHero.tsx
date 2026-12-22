'use client';

import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Color, Vec2, Triangle } from 'ogl';

const vertexShader = /* glsl */ `
  attribute vec3 position;
  attribute vec2 uv;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uMouseVel;

  varying vec2 vUv;

  // --- NOISE FUNCTIONS ---
  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  // Value Noise
  float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  // Fractal Brownian Motion (for clouds/fog)
  float fbm(vec2 st) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(st);
      st *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    // 1. Setup Coordinates
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    
    // Correct Aspect Ratio
    vec2 uvRatio = uv;
    uvRatio.x *= uResolution.x / uResolution.y;
    
    // Mouse Coordinate
    vec2 mouseRatio = uMouse;
    mouseRatio.x *= uResolution.x / uResolution.y;

    // 2. The "Zooming Out" / Tunnel Effect
    // We distort the UVs slightly to look like a fisheye lens
    vec2 center = vec2(0.5 * (uResolution.x / uResolution.y), 0.5);
    float distToCenter = length(uvRatio - center);
    
    // Parallax movement: The fog moves slowly towards the center
    // giving the illusion that we are floating backwards.
    vec2 movingUV = uvRatio * 0.5; // Scale down
    movingUV -= center; // center coords
    movingUV *= (1.0 + 0.05 * sin(uTime * 0.2)); // Breathing zoom
    movingUV += center;

    // 3. Generate Atmospheric Fog (The Dark Gradient)
    float fog = fbm(movingUV * 3.0 + uTime * 0.1); // Base cloud
    float fog2 = fbm(movingUV * 6.0 - uTime * 0.15); // Detail cloud
    
    // Combine noise layers
    float clouds = mix(fog, fog2, 0.5);

    // 4. The Mouse "Lantern" (Glow Gradient)
    float distToMouse = distance(uvRatio, mouseRatio);
    // Dynamic glow size based on velocity (faster = larger trail)
    float glowSize = 0.3 + (uMouseVel * 0.005); 
    float mouseGlow = 1.0 - smoothstep(0.0, glowSize, distToMouse);
    
    // 5. Color Palette (Dark Mode / Cyberpunk)
    vec3 deepBlack = vec3(0.02, 0.02, 0.05); // Almost black background
    vec3 purpleFog = vec3(0.15, 0.05, 0.25); // Deep nebula purple
    vec3 blueGlow = vec3(0.0, 0.4, 0.9);     // Electric blue (Mouse)
    vec3 accent = vec3(0.4, 0.0, 0.8);       // Secondary highlight

    // Mix Background based on clouds
    vec3 finalColor = mix(deepBlack, purpleFog, clouds);
    
    // Add the "Zoom" vignette darkening
    finalColor *= 1.2 - (distToCenter * 1.5); 

    // Add Mouse Glow Interaction
    // We use "screen" or "add" logic here to light it up
    finalColor += mouseGlow * blueGlow * 0.8; 
    
    // Interaction: Mouse disrupts the fog color slightly
    finalColor += mouseGlow * clouds * accent * 1.5;

    // 6. Dithering / Film Grain
    // Crucial for Dark Gradients to prevent banding!
    float grain = random(uv * uTime) * 0.06;
    finalColor += grain;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export default function DarkGradientHero() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Physics State
    const mouseRef = useRef({ x: 0.5, y: 0.5 });
    const mouseLerpRef = useRef({ x: 0.5, y: 0.5 });
    const velocityRef = useRef(0);

    useEffect(() => {
        if (!containerRef.current) return;

        const renderer = new Renderer({ alpha: false, dpr: 1 }); // DPR 1 for performance + gritty look
        const gl = renderer.gl;
        const container = containerRef.current;

        container.appendChild(gl.canvas);

        // Geometry: Triangle is slightly more efficient than Plane for fullscreen
        const geometry = new Triangle(gl);

        const program = new Program(gl, {
            vertex: vertexShader,
            fragment: fragmentShader,
            uniforms: {
                uTime: { value: 0 },
                uResolution: { value: new Vec2(window.innerWidth, window.innerHeight) },
                uMouse: { value: new Vec2(0.5, 0.5) },
                uMouseVel: { value: 0 },
            },
        });

        const mesh = new Mesh(gl, { geometry, program });

        // Resize
        function resize() {
            if (!container) return;
            renderer.setSize(window.innerWidth, window.innerHeight);
            program.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
        }
        window.addEventListener('resize', resize);
        resize();

        // Mouse Tracking
        function onMouseMove(e: MouseEvent) {
            const x = e.clientX / window.innerWidth;
            const y = 1.0 - (e.clientY / window.innerHeight);
            mouseRef.current = { x, y };
        }
        window.addEventListener('mousemove', onMouseMove);

        // Animation Loop
        let animationId: number;
        function update(t: number) {
            animationId = requestAnimationFrame(update);
            const time = t * 0.001;

            // Smooth Mouse Movement (Lerp)
            mouseLerpRef.current.x += (mouseRef.current.x - mouseLerpRef.current.x) * 0.08;
            mouseLerpRef.current.y += (mouseRef.current.y - mouseLerpRef.current.y) * 0.08;

            // Calculate Velocity
            const dx = mouseRef.current.x - mouseLerpRef.current.x;
            const dy = mouseRef.current.y - mouseLerpRef.current.y;
            const vel = Math.sqrt(dx * dx + dy * dy) * 50.0;
            velocityRef.current += (vel - velocityRef.current) * 0.1;

            // Update Uniforms
            program.uniforms.uTime.value = time;
            program.uniforms.uMouse.value.set(mouseLerpRef.current.x, mouseLerpRef.current.y);
            program.uniforms.uMouseVel.value = velocityRef.current;

            renderer.render({ scene: mesh });
        }
        animationId = requestAnimationFrame(update);

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(animationId);
            if (container && container.contains(gl.canvas)) {
                container.removeChild(gl.canvas);
            }
        };
    }, []);

    return (
        <main className="relative w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-indigo-500 selection:text-white">

            {/* WEBGL LAYER */}
            <div
                ref={containerRef}
                className="absolute inset-0 z-0"
            />

            {/* UI LAYER - Glassmorphism & Depth */}
            <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none p-6">

                {/* Top Navigation */}
                <nav className="absolute top-0 left-0 w-full p-8 flex justify-between items-center opacity-60 mix-blend-screen pointer-events-auto">
                    <div className="text-xl font-bold tracking-tighter">CRAZYAHH.PK</div>
                    <div className="hidden md:flex gap-[22px] text-xs uppercase tracking-widest">
                        <a href="#work" className="hover:text-cyan-400 transition-colors">Manifesto</a>
                        <a href="#process" className="font-raleway hover:text-cyan-400 transition-colors">PROCESS</a>
                        <a href="#pricing" className="font-raleway hover:text-cyan-400 transition-colors">PRICING</a>
                    </div>
                </nav>

                {/* Main Hero Card */}
                <div className="relative max-w-4xl w-full">
                    {/* Blur / Glass Backdrop */}
                    <div className="absolute -inset-8 bg-gradient-to-b from-white/5 to-white/0 rounded-3xl blur-2xl opacity-20"></div>

                    <div className="relative flex flex-col items-center text-center space-y-8">

                        {/* Tagline */}
                        <div className="px-4 py-1 rounded-full border border-white/10 bg-black/30 backdrop-blur-md text-xs uppercase tracking-[0.2em] text-cyan-200">
                            SEE YOUR SITE BEFORE PAYING
                        </div>

                        {/* Headline with Gradient Text */}
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9]">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                                WEBSITES
                            </span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-white/50 blur-[1px] hover:blur-none transition-all duration-500">
                                THAT SELL
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="max-w-md text-white/50 text-sm md:text-base leading-relaxed">
                            We design and launch fast, mobile-first business websites built to turn visitors into inquiries and paying clients—zero tech headaches, live in 7–10 days.
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-4 pt-4 pointer-events-auto">
                            <a href="/contact" className="group relative px-8 py-3 bg-white text-black font-semibold rounded-full overflow-hidden">
                                <div className="absolute inset-0 w-full h-full bg-[#3b30bc] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                                <span className="relative z-10 font-outfit text-right group-hover:text-white transition-colors duration-300">Get A Free Preview</span>
                            </a>
                            <a href="#work" className="px-8 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors backdrop-blur-md">
                                View Our Work
                            </a>
                        </div>

                    </div>
                </div>

                {/* Bottom Status */}
                <div className="absolute bottom-8 w-full px-8 flex justify-between text-[10px] uppercase tracking-widest text-white/30 font-mono">
                    <div className="flex gap-4">
                        <span>MOBILE-READY • FAST LOAD</span>
                    </div>
                    <div>
                        <span>SCROLL TO SEE WORK ↓</span>
                    </div>
                </div>

            </div>

            <div className="absolute inset-x-0 bottom-0 z-20 h-48 pointer-events-none bg-gradient-to-b from-transparent to-black"></div>

            {/* Decorative Vignette Overlay (CSS) */}
            <div className="absolute inset-0 pointer-events-none z-20 bg-radial-gradient-center from-transparent to-black/80"></div>

        </main>
    );
}
