"use client";

import { useEffect, useRef } from "react";
import type { Mesh } from "three";

/**
 * Interactive 3D core: three nested metal rings spinning on separate axes,
 * plus two thin orbital lines. Plain three.js (no react-three-fiber), loaded
 * lazily on the client so the server bundle stays clean.
 *
 * Interaction: pointer parallax + drag to spin (with inertia). The loop pauses
 * when the element is offscreen or the tab is hidden, and all motion is
 * disabled for `prefers-reduced-motion`.
 */
export function Scene3D({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed || !host) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

      camera.position.set(0, 0, 6.2);

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setClearAlpha(0);
      renderer.setPixelRatio(Math.max(Math.min(window.devicePixelRatio || 1, 2), 2));
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      // Soft studio environment so the faceted core gets real reflections
      // instead of blown-out specular triangles (no external HDR needed).
      const { RoomEnvironment } = await import(
        "three/examples/jsm/environments/RoomEnvironment.js"
      );
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      scene.environmentIntensity = 0.5;

      const group = new THREE.Group();
      // View the ring cluster along a body diagonal so no ring sits face-on
      group.rotation.set(0.62, 0.8, 0.18);
      scene.add(group);
      const scaleTarget = new THREE.Vector3(1, 1, 1);
      group.scale.setScalar(1.38);

      // Three nested rings (gyroscope), each precessing on its own axis
      const linkGeometry = new THREE.TorusGeometry(0.92, 0.088, 28, 120);
      const linkMaterial = new THREE.MeshStandardMaterial({
        color: 0xc6c8c5,
        roughness: 0.15,
        metalness: 0.96,
        envMapIntensity: 1.0,
        emissive: 0x101112,
        emissiveIntensity: 0.55,
      });

      const links: Mesh[] = [];
      const linkSetup = [
        { scale: 1.0, rot: [0.34, 0, 0.22] as [number, number, number] },
        { scale: 0.86, rot: [Math.PI / 2 + 0.22, 0.3, 0] as [number, number, number] },
        { scale: 0.72, rot: [0.18, Math.PI / 2, Math.PI / 3] as [number, number, number] },
      ];
      for (const setup of linkSetup) {
        const link = new THREE.Mesh(linkGeometry, linkMaterial);
        link.scale.setScalar(setup.scale);
        link.rotation.set(...setup.rot);
        group.add(link);
        links.push(link);
      }

      // Lighting: cool key, blue bounce, pale rim
      scene.add(new THREE.AmbientLight(0x30393d, 0.9));

      const key = new THREE.DirectionalLight(0xd6ecff, 0.8);
      key.position.set(2.4, 2.6, 3);
      scene.add(key);

      const bounce = new THREE.PointLight(0x8f9599, 5, 12, 2);
      bounce.position.set(-2.2, -1.6, 1.6);
      scene.add(bounce);

      const rim = new THREE.DirectionalLight(0xb9c3c7, 1.3);
      rim.position.set(-2.5, 1.2, -3);
      scene.add(rim);

      const backGlow = new THREE.PointLight(0xd8dcd8, 8, 9, 2);
      backGlow.position.set(0.6, -0.4, -2.4);
      scene.add(backGlow);

      // ---- Sizing -----------------------------------------------------
      const resize = () => {
        const { clientWidth, clientHeight } = host;
        if (!clientWidth || !clientHeight) return;
        renderer.setSize(clientWidth, clientHeight, false);
        const aspect = clientWidth / clientHeight;
        camera.aspect = aspect;
        // Pull the camera back on tall/narrow viewports so the core keeps
        // clear of the arch curve instead of being clipped by it.
        camera.position.z = aspect < 1 ? 7.1 : 6.2;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // ---- Pointer interaction ---------------------------------------
      const pointer = { x: 0, y: 0 }; // -1..1 target
      const current = { x: 0, y: 0 }; // eased
      const spin = { x: 0, y: 0 }; // drag velocity
      let dragging = false;
      let hovering = false;
      let last = { x: 0, y: 0 };

      const onPointerMove = (event: PointerEvent) => {
        const rect = host.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        if (dragging) {
          spin.y += (event.clientX - last.x) * 0.006;
          spin.x += (event.clientY - last.y) * 0.006;
          last = { x: event.clientX, y: event.clientY };
        }
      };
      const onPointerEnter = () => {
        hovering = true;
      };
      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        last = { x: event.clientX, y: event.clientY };
        host.style.cursor = "grabbing";
      };
      const onPointerUp = () => {
        dragging = false;
        host.style.cursor = "grab";
      };
      const onPointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
        dragging = false;
        hovering = false;
        host.style.cursor = "grab";
      };

      host.style.cursor = "grab";
      host.style.touchAction = "pan-y";
      host.addEventListener("pointerenter", onPointerEnter);
      host.addEventListener("pointermove", onPointerMove);
      host.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
      host.addEventListener("pointerleave", onPointerLeave);

      // ---- Render loop (paused when offscreen / hidden) ----------------
      let visible = true;
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
        },
        { threshold: 0 },
      );
      io.observe(host);

      let frame = 0;
      let running = false;
      let t = 0;

      const tick = () => {
        if (!running) return;
        frame = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;

        t += 0.008;

        // inertia decay
        spin.x *= 0.94;
        spin.y *= 0.94;

        current.x += (pointer.x - current.x) * 0.045;
        current.y += (pointer.y - current.y) * 0.045;

        if (!reduceMotion) {
          group.rotation.y += 0.0022 + spin.y;
          group.rotation.x = 0.62 + current.y * 0.2 + spin.x;
          group.position.y = Math.sin(t) * 0.05;

          // Precession: tilt each ring on an axis that is actually visible,
          // spinning a torus about its own axis would look static.
          links[0].rotation.y = Math.sin(t * 0.8) * 0.7;
          links[1].rotation.z = Math.sin(t * 0.62 + 1.1) * 0.7;
          links[2].rotation.x = Math.sin(t * 0.74 + 2.2) * 0.7;

        }
        group.rotation.z = 0.18 - current.x * 0.1;

        const targetScale = hovering ? 1.44 : 1.38;
        scaleTarget.setScalar(targetScale);
        group.scale.lerp(scaleTarget, 0.06);

        renderer.render(scene, camera);
      };

      const start = () => {
        if (running) return;
        running = true;
        frame = requestAnimationFrame(tick);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(frame);
      };

      const onVisibility = () => {
        if (document.hidden) stop();
        else if (visible) start();
      };
      document.addEventListener("visibilitychange", onVisibility);
      start();

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        host.removeEventListener("pointerenter", onPointerEnter);
        host.removeEventListener("pointermove", onPointerMove);
        host.removeEventListener("pointerdown", onPointerDown);
        host.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("pointerup", onPointerUp);

        linkGeometry.dispose();
        linkMaterial.dispose();
        envTexture.dispose();
        pmrem.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      };
    })().catch((error) => {
      // WebGL unavailable: the arch panel stays as a flat monogram, no crash.
      console.warn("Scene3D disabled:", error);
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={className}
      role="img"
      aria-label="Interactive 3D object, drag to rotate"
    />
  );
}
