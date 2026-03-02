import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Scene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    // Position camera a bit back
    camera.position.z = 8;
    camera.position.y = 0;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Add canvas to DOM
    mountRef.current.appendChild(renderer.domElement);

    // OBJECT
    // Realistic metallic rotating object
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 128, 32);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 1,
      roughness: 0.1,
      wireframe: false,
    });
    
    // Add subtle neon glow to the edges if possible or just use a dark theme lighting
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // LIGHTING
    // Ambient light - very low
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Dramatic Spotlight 1 (Neon Red)
    const spotLightRed = new THREE.SpotLight(0xff2a2a, 50);
    spotLightRed.position.set(-5, 5, 5);
    spotLightRed.angle = Math.PI / 4;
    spotLightRed.penumbra = 0.5;
    scene.add(spotLightRed);

    // Dramatic Spotlight 2 (Electric Blue)
    const spotLightBlue = new THREE.SpotLight(0x00d2ff, 50);
    spotLightBlue.position.set(5, -5, 5);
    spotLightBlue.angle = Math.PI / 4;
    spotLightBlue.penumbra = 0.5;
    scene.add(spotLightBlue);

    // Fill light
    const pointLight = new THREE.PointLight(0xffffff, 5);
    pointLight.position.set(0, 5, 2);
    scene.add(pointLight);

    // PARALLAX & INTERACTION
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - windowHalfX);
      mouseY = (event.clientY - windowHalfY);
    };
    
    document.addEventListener('mousemove', onDocumentMouseMove);

    // RESIZE
    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onWindowResize);

    // ANIMATION LOOP
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate object
      mesh.rotation.x += 0.005;
      mesh.rotation.y += 0.005;

      // Mouse Parallax effect
      targetX = mouseX * 0.001;
      targetY = mouseY * 0.001;

      mesh.rotation.y += 0.05 * (targetX - mesh.rotation.y);
      mesh.rotation.x += 0.05 * (targetY - mesh.rotation.x);

      // Camera parallax
      camera.position.x += (mouseX * 0.002 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.002 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      window.removeEventListener('resize', onWindowResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      cancelAnimationFrame(animationFrameId);
      
      // Cleanup Three.js resources
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none' // allow clicking through to lower layers if needed
      }}
    />
  );
};

export default Scene3D;
