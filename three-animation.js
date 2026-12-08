
/* ==========================================
   VAISHNAVI & KEDAR
   THREE.JS CINEMATIC BACKGROUND
========================================== */

import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("weddingCanvas");

if (canvas) {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        65,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );

    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    // PARTICLES
    const particleCount = window.innerWidth < 768 ? 450 : 1000;

    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {

        positions[i * 3] = (Math.random() - 0.5) * 45;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 25;

        colors[i * 3] = 0.75;
        colors[i * 3 + 1] = 0.68;
        colors[i * 3 + 2] = 0.48;

    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
    );

    const material = new THREE.PointsMaterial({
        size: 0.085,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles = new THREE.Points(
        geometry,
        material
    );

    scene.add(particles);

    // MOUSE MOVEMENT
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("pointermove", (event) => {

        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.6;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.6;

    }, { passive: true });

    // ANIMATION
    const clock = new THREE.Clock();

    let animationFrame;

    function animate() {

        animationFrame = requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        particles.rotation.y = elapsed * 0.025 + mouseX * 0.15;
        particles.rotation.x = elapsed * 0.012 + mouseY * 0.15;

        particles.position.y = Math.sin(elapsed * 0.3) * 0.4;

        renderer.render(scene, camera);

    }

    animate();

    // RESPONSIVE RESIZE
    window.addEventListener("resize", () => {

        camera.aspect = window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );

    });

    // CLEANUP
    window.addEventListener("pagehide", () => {
        cancelAnimationFrame(animationFrame);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
    });

}
