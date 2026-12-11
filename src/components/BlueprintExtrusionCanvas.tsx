"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface BlueprintExtrusionCanvasProps {
  progress: number;
  onFallback: () => void;
}

interface WallSpec {
  x: number;
  z: number;
  w: number;
  d: number;
  heightFactor?: number;
}

const WALLS: WallSpec[] = [
  // Outer perimeter
  { x: 0, z: -2.1, w: 6.2, d: 0.14, heightFactor: 1 },
  { x: 0, z: 2.1, w: 6.2, d: 0.14, heightFactor: 1 },
  { x: -3.03, z: 0, w: 0.14, d: 4.2, heightFactor: 1 },
  { x: 3.03, z: 0, w: 0.14, d: 4.2, heightFactor: 1 },
  // Interior partitions matching Fig. 1 2D floor plan
  { x: -0.1, z: -0.6, w: 0.12, d: 3.0, heightFactor: 0.92 },
  { x: -1.8, z: 0.45, w: 2.35, d: 0.12, heightFactor: 0.92 },
  { x: 1.5, z: 0.1, w: 2.95, d: 0.12, heightFactor: 0.85 },
  // CAD workbench volume
  { x: 1.55, z: -1.1, w: 1.4, d: 0.75, heightFactor: 0.45 },
  { x: -1.65, z: -0.9, w: 1.3, d: 0.8, heightFactor: 0.42 },
];

export default function BlueprintExtrusionCanvas({
  progress,
  onFallback,
}: BlueprintExtrusionCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetProgressRef = useRef(progress);
  const currentProgressRef = useRef(progress);

  useEffect(() => {
    targetProgressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onFallback();
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 270;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 7.6, 0.01);
    camera.lookAt(0, 0, 0);

    // Subtle blueprint floor grid
    const grid = new THREE.GridHelper(8, 16, 0x1e40af, 0xcfc7b8);
    const gridMaterials = Array.isArray(grid.material)
      ? grid.material
      : [grid.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.45;
    });
    scene.add(grid);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xfff7ed, 0.7);
    dirLight.position.set(4, 8, 5);
    scene.add(dirLight);

    const group = new THREE.Group();
    scene.add(group);

    const fillMat = new THREE.MeshLambertMaterial({
      color: 0xece6d8,
      transparent: true,
      opacity: 0.88,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x1e40af,
    });

    const meshes: {
      mesh: THREE.Mesh;
      edges: THREE.LineSegments;
      factor: number;
    }[] = [];

    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const unitEdges = new THREE.EdgesGeometry(unitBox);

    WALLS.forEach((spec) => {
      const mesh = new THREE.Mesh(unitBox, fillMat);
      const edges = new THREE.LineSegments(unitEdges, edgeMat);
      const factor = spec.heightFactor ?? 1;

      mesh.position.set(spec.x, 0.02, spec.z);
      mesh.scale.set(spec.w, 0.04, spec.d);
      edges.position.copy(mesh.position);
      edges.scale.copy(mesh.scale);

      group.add(mesh);
      group.add(edges);
      meshes.push({ mesh, edges, factor });
    });

    // Vermilion door swing arc on floor
    const arcCurve = new THREE.EllipseCurve(
      -0.1,
      1.15,
      0.7,
      0.7,
      0,
      Math.PI / 2,
      false,
      0
    );
    const arcPoints = arcCurve
      .getPoints(20)
      .map((p) => new THREE.Vector3(p.x, 0.02, p.y));
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    const arcMat = new THREE.LineBasicMaterial({ color: 0xc43b1b });
    const arcLine = new THREE.Line(arcGeo, arcMat);
    group.add(arcLine);

    let rafId = 0;
    const renderFrame = () => {
      const target = targetProgressRef.current;
      const cur =
        currentProgressRef.current + (target - currentProgressRef.current) * 0.14;
      currentProgressRef.current = cur;

      // Extrude walls smoothly from 2D (0.04) to 3D architectural height
      meshes.forEach(({ mesh, edges, factor }) => {
        const h = 0.04 + cur * 1.45 * factor;
        mesh.scale.y = h;
        mesh.position.y = h / 2;
        edges.scale.y = h;
        edges.position.y = h / 2;
      });

      // Smoothly tilt from orthographic-like top-down 2D plan to 3D isometric angle
      const camY = 7.6 - cur * 2.4;
      const camZ = 0.05 + cur * 6.0;
      const camX = cur * 3.8;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(0, cur * 0.35, 0);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    observer.observe(container);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      unitBox.dispose();
      unitEdges.dispose();
      arcGeo.dispose();
      fillMat.dispose();
      edgeMat.dispose();
      arcMat.dispose();
      renderer.dispose();
    };
  }, [onFallback]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-label="Interactive 3D extruded floor plan model"
    />
  );
}
