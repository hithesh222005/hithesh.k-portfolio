import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Globe, Shield, RefreshCw, Zap, Radio, Layers, Activity, Lock, AlertCircle, Eye } from 'lucide-react';

interface ThreatPoint {
  name: string;
  lat: number;
  lng: number;
  status: 'PROTECTED' | 'MONITORED' | 'THREAT_BLOCKED';
  ip: string;
}

const LOCATIONS: ThreatPoint[] = [
  { name: 'SOC Primary (India)', lat: 13.0827, lng: 80.2707, status: 'PROTECTED', ip: '103.21.244.11' },
  { name: 'US East Security Node', lat: 40.7128, lng: -74.006, status: 'PROTECTED', ip: '198.51.100.42' },
  { name: 'EU Frankfurt Gateway', lat: 50.1109, lng: 8.6821, status: 'MONITORED', ip: '185.220.101.5' },
  { name: 'Asia Tokyo SOC', lat: 35.6762, lng: 139.6503, status: 'PROTECTED', ip: '203.0.113.88' },
  { name: 'London SIEM Relay', lat: 51.5074, lng: -0.1278, status: 'THREAT_BLOCKED', ip: '195.154.122.9' },
  { name: 'Sydney Perimeter Defense', lat: -33.8688, lng: 151.2093, status: 'MONITORED', ip: '139.130.4.5' },
  { name: 'Singapore Security Core', lat: 1.3521, lng: 103.8198, status: 'PROTECTED', ip: '118.200.1.88' }
];

export const Cyber3DGlobe: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<ThreatPoint | null>(LOCATIONS[0]);
  const [activeMode, setActiveMode] = useState<'GLOBE' | 'CORE' | 'STREAM'>('GLOBE');
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [firewallActive, setFirewallActive] = useState<boolean>(true);
  const [trafficCount, setTrafficCount] = useState<number>(14290);
  const [threatCount, setThreatCount] = useState<number>(342);

  // Live traffic ticker counter
  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficCount(prev => prev + Math.floor(Math.random() * 15) + 5);
      if (Math.random() > 0.7) {
        setThreatCount(prev => prev + 1);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Three.js 3D Scene setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0f19, 0.002);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Main Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Inner Glowing Wireframe Sphere
    const sphereRadius = 75;
    const sphereGeometry = new THREE.IcosahedronGeometry(sphereRadius, 3);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
    globeGroup.add(sphereMesh);

    // 2. Outer Holographic Atmosphere Ring / Grid
    const outerRadius = sphereRadius + 12;
    const ringGeo = new THREE.RingGeometry(outerRadius - 2, outerRadius + 2, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
      wireframe: true
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.5;
    globeGroup.add(ringMesh);

    // 3. Point Cloud Particles around Sphere
    const particlesCount = 1800;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    const colorCyan = new THREE.Color(0x06b6d4);
    const colorEmerald = new THREE.Color(0x10b981);

    for (let i = 0; i < particlesCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = sphereRadius + (Math.random() - 0.5) * 6;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const mixedColor = Math.random() > 0.4 ? colorCyan : colorEmerald;
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    const particleSystem = new THREE.Points(particlesGeometry, particlesMaterial);
    globeGroup.add(particleSystem);

    // 4. Convert Lat/Lng to 3D Coordinates
    const latLngToVector = (lat: number, lng: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);

      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);

      return new THREE.Vector3(x, y, z);
    };

    // 5. Add 3D Nodes for SOC Locations
    const nodeMeshes: THREE.Mesh[] = [];
    LOCATIONS.forEach(loc => {
      const pos = latLngToVector(loc.lat, loc.lng, sphereRadius + 2);
      const nodeGeo = new THREE.SphereGeometry(2.5, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: loc.status === 'PROTECTED' ? 0x06b6d4 : loc.status === 'THREAT_BLOCKED' ? 0xf43f5e : 0x10b981
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.copy(pos);
      globeGroup.add(nodeMesh);
      nodeMeshes.push(nodeMesh);

      // Pulse ring for node
      const pulseGeo = new THREE.RingGeometry(2.5, 5, 16);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: loc.status === 'PROTECTED' ? 0x06b6d4 : 0x10b981,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6
      });
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pulseMesh.position.copy(pos);
      pulseMesh.lookAt(0, 0, 0);
      globeGroup.add(pulseMesh);
    });

    // 6. Draw 3D Curved Attack/Packet Arcs between nodes
    const primaryPos = latLngToVector(LOCATIONS[0].lat, LOCATIONS[0].lng, sphereRadius + 2);

    LOCATIONS.slice(1).forEach(loc => {
      const targetPos = latLngToVector(loc.lat, loc.lng, sphereRadius + 2);
      const midPoint = primaryPos.clone().add(targetPos).multiplyScalar(0.5);
      const distance = primaryPos.distanceTo(targetPos);
      midPoint.normalize().multiplyScalar(sphereRadius + distance * 0.35);

      const curve = new THREE.QuadraticBezierCurve3(primaryPos, midPoint, targetPos);
      const points = curve.getPoints(50);
      const arcGeometry = new THREE.BufferGeometry().setFromPoints(points);

      const arcMaterial = new THREE.LineBasicMaterial({
        color: loc.status === 'THREAT_BLOCKED' ? 0xf43f5e : 0x06b6d4,
        transparent: true,
        opacity: 0.5
      });

      const arcLine = new THREE.Line(arcGeometry, arcMaterial);
      globeGroup.add(arcLine);
    });

    // 7. Ambient & Directional Lighting
    const light = new THREE.DirectionalLight(0xffffff, 1.5);
    light.position.set(100, 100, 100);
    scene.add(light);

    // Mouse Controls / Rotation
    let isMouseDown = false;
    let mouseX = 0;
    let mouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isMouseDown = true;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseUp = () => {
      isMouseDown = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isMouseDown) return;
      const deltaX = e.clientX - mouseX;
      const deltaY = e.clientY - mouseY;

      globeGroup.rotation.y += deltaX * 0.005;
      globeGroup.rotation.x += deltaY * 0.005;

      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (isRotating && !isMouseDown) {
        globeGroup.rotation.y += 0.003;
      }

      ringMesh.rotation.z = elapsedTime * 0.15;
      sphereMesh.rotation.y = elapsedTime * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isRotating]);

  return (
    <div className="w-full bg-[#131c2e] border border-cyan-500/30 rounded-2xl overflow-hidden shadow-2xl relative font-mono">
      {/* Top Interactive HUD Bar */}
      <div className="p-4 bg-[#0b0f19]/90 border-b border-cyan-500/20 flex flex-wrap items-center justify-between gap-4 relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
            <Globe className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-100">
              <span>3D CYBER THREAT OPERATIONS GLOBE</span>
              <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 rounded text-[10px] uppercase border border-cyan-500/30">
                WebGL 3D Core
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Interactive 3D spatial threat visualizer — Drag to orbit, click telemetry nodes
            </p>
          </div>
        </div>

        {/* Live Metrics Ticker */}
        <div className="flex items-center gap-4 text-xs">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#131c2e] border border-cyan-500/20 rounded-lg">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase">INSPECTED PACKETS</div>
              <div className="text-slate-100 font-bold">{trafficCount.toLocaleString()} p/s</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#131c2e] border border-cyan-500/20 rounded-lg">
            <Shield className="w-4 h-4 text-cyan-400" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase">INTERCEPTED THREATS</div>
              <div className="text-cyan-400 font-bold">{threatCount} Blocked</div>
            </div>
          </div>

          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`px-3 py-1.5 border rounded-lg text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
              isRotating
                ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                : 'bg-[#0b0f19] text-slate-400 border-slate-700'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
            <span>{isRotating ? 'AUTO ROTATE: ON' : 'PAUSED'}</span>
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Canvas Container */}
      <div className="relative w-full h-[460px] bg-[#0b0f19] overflow-hidden flex items-center justify-center">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        {/* The Three.js canvas mounts inside here */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Floating Node Information HUD Card */}
        {selectedNode && (
          <div className="absolute top-4 left-4 z-10 max-w-xs bg-[#131c2e]/95 border border-cyan-500/30 rounded-xl p-4 shadow-2xl backdrop-blur-md space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-100 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                {selectedNode.name}
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                selectedNode.status === 'PROTECTED' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                selectedNode.status === 'THREAT_BLOCKED' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}>
                {selectedNode.status}
              </span>
            </div>

            <div className="space-y-1 text-[11px] text-slate-300">
              <p><span className="text-slate-400">NODE IP:</span> {selectedNode.ip}</p>
              <p><span className="text-slate-400">LAT / LNG:</span> {selectedNode.lat}, {selectedNode.lng}</p>
              <p><span className="text-slate-400">LATENCY:</span> 18ms (Direct SOC Fiber)</p>
              <p><span className="text-slate-400">ACTIVE RULES:</span> Snort IDS / Suricata 7.0</p>
            </div>
          </div>
        )}

        {/* Quick Location Node Selection Buttons overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 bg-[#0b0f19]/80 backdrop-blur-md p-2.5 rounded-xl border border-cyan-500/20 text-[11px]">
          <span className="text-slate-400 flex items-center gap-1 font-bold">
            <Eye className="w-3.5 h-3.5 text-cyan-400" /> SELECT TELEMETRY NODE:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {LOCATIONS.map(node => (
              <button
                key={node.name}
                onClick={() => setSelectedNode(node)}
                className={`px-2.5 py-1 rounded transition-all font-medium ${
                  selectedNode?.name === node.name
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                    : 'bg-[#131c2e] text-slate-300 hover:text-cyan-400 border border-slate-800'
                }`}
              >
                {node.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
