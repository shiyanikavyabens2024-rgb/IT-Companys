import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeHeroScene() {
  const mountRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let animationId;

    try {
      const width = container.clientWidth || 520;
      const height = container.clientHeight || 480;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 6.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Core Wireframe Icosahedron (Electric Blue / Cyan)
      const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.65,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      // Inner Glowing Octahedron (Purple)
      const innerGeo = new THREE.OctahedronGeometry(0.95, 0);
      const innerMat = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x2563eb,
        emissiveIntensity: 0.75,
        roughness: 0.25,
        metalness: 0.85,
        transparent: true,
        opacity: 0.85,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(innerMesh);

      // Orbital Ring 1 (Electric Blue)
      const ringGeo1 = new THREE.TorusGeometry(2.25, 0.025, 16, 100);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x2563eb,
        transparent: true,
        opacity: 0.7,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 3;
      ring1.rotation.y = Math.PI / 6;
      group.add(ring1);

      // Orbital Ring 2 (Purple)
      const ringGeo2 = new THREE.TorusGeometry(2.65, 0.018, 16, 100);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.55,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 4;
      ring2.rotation.y = -Math.PI / 5;
      group.add(ring2);

      // Floating Orbiting Data Nodes
      const nodes = [];
      const nodeGeo = new THREE.SphereGeometry(0.07, 16, 16);
      const nodeColors = [0x22d3ee, 0x8b5cf6, 0x2563eb, 0xffffff];
      for (let i = 0; i < 14; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: nodeColors[i % nodeColors.length],
        });
        const node = new THREE.Mesh(nodeGeo, mat);
        const angle = (i / 14) * Math.PI * 2;
        const radius = 2.1 + (i % 3) * 0.38;
        node.userData = {
          angle,
          radius,
          speed: 0.004 + (i % 4) * 0.0018,
          yOffset: ((i % 5) - 2) * 0.35,
        };
        group.add(node);
        nodes.push(node);
      }

      // Particle Cloud
      const count = 180;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x22d3ee,
        size: 0.04,
        transparent: true,
        opacity: 0.75,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Lights
      const ambient = new THREE.AmbientLight(0xffffff, 0.8);
      const point1 = new THREE.PointLight(0x22d3ee, 3, 20);
      point1.position.set(4, 3, 4);
      const point2 = new THREE.PointLight(0x8b5cf6, 3, 20);
      point2.position.set(-4, -3, 3);
      scene.add(ambient, point1, point2);

      // Mouse parallax
      let targetX = 0;
      let targetY = 0;
      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetX = nx * 0.55;
        targetY = -ny * 0.45;
      };
      container.addEventListener("pointermove", onPointerMove);

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 520;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        coreMesh.rotation.y += 0.0045;
        coreMesh.rotation.x += 0.002;
        innerMesh.rotation.y -= 0.007;
        innerMesh.rotation.z += 0.003;
        ring1.rotation.z += 0.004;
        ring2.rotation.z -= 0.0035;
        particles.rotation.y += 0.0008;

        nodes.forEach((n) => {
          n.userData.angle += n.userData.speed;
          n.position.x = Math.cos(n.userData.angle) * n.userData.radius;
          n.position.z = Math.sin(n.userData.angle) * n.userData.radius;
          n.position.y = n.userData.yOffset + Math.sin(n.userData.angle * 2) * 0.22;
        });

        group.rotation.y += (targetX - group.rotation.y) * 0.05;
        group.rotation.x += (targetY - group.rotation.x) * 0.05;

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationId);
        container.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        coreGeo.dispose();
        coreMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        nodeGeo.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#111A35]/70 text-sm text-[#CBD5E1]">
        Interactive 3D Tech Core
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />;
}
