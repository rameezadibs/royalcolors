/* eslint-disable react-hooks/immutability -- Three.js cameras and renderer DOM are intentionally mutable external objects. */
"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { ROYAL_SERVICES } from "@/data/services";
import { createServiceFaceTexture } from "./faceTextures";
import { FaceDiorama } from "./SpectrumFaces";

const FACE_COUNT = 8;
const STEP_ANGLE = Math.PI / 4;
const APOTHEM = 1.06;
const CIRCUMRADIUS = APOTHEM / Math.cos(Math.PI / 8);
const BAY_HEIGHT = 1.86;
const BAY_WIDTH = 2 * APOTHEM * Math.tan(Math.PI / 8) - 0.055;
const AUTO_SPEED = (Math.PI * 2) / 40;

export interface RoyalSpectrumSceneProps {
  selectedIndex: number;
  targetRequestVersion: number;
  isPaused: boolean;
  prefersReducedMotion: boolean;
  onFrontFaceChange: (index: number) => void;
  onSceneReady: () => void;
  onWebglFallback: () => void;
}

const RoyalSpectrumObject: React.FC<RoyalSpectrumSceneProps> = ({
  selectedIndex, targetRequestVersion, isPaused, prefersReducedMotion,
  onFrontFaceChange, onSceneReady, onWebglFallback,
}) => {
  const { gl, camera, size } = useThree();
  const totemRef = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const controller = useRef({ angle: -0.22, target: null as number | null, dragging: false, idle: 0, front: 0 });
  const callbacks = useRef({ onSceneReady, onWebglFallback });
  useLayoutEffect(() => { callbacks.current = { onSceneReady, onWebglFallback }; });

  const textures = useMemo(() => ROYAL_SERVICES.map((_, i) =>
    createServiceFaceTexture(i, Math.min(gl.capabilities.getMaxAnisotropy(), 4))), [gl]);
  useEffect(() => () => textures.forEach(texture => texture.dispose()), [textures]);

  // Measure actual geometry, center its origin, and fit its complete Y-rotation envelope.
  useLayoutEffect(() => {
    const model = modelRef.current;
    if (!model || !(camera instanceof THREE.PerspectiveCamera)) return;
    const pivot = totemRef.current!;
    const angle = pivot.rotation.y;
    pivot.rotation.y = 0;
    model.position.set(0, 0, 0);
    model.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    model.position.copy(center).multiplyScalar(-1);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    let radius = 0;
    const point = new THREE.Vector3();
    model.traverse(child => {
      if (!(child instanceof THREE.Mesh)) return;
      const positions = child.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        point.fromBufferAttribute(positions, i).applyMatrix4(child.matrixWorld).sub(center);
        radius = Math.max(radius, Math.hypot(point.x, point.z));
      }
    });
    pivot.rotation.y = angle;
    const halfHeight = (box.max.y - box.min.y) / 2;
    const elevation = 0.10;
    const verticalExtent = halfHeight * Math.cos(elevation) + radius * Math.sin(elevation);
    const depth = radius * Math.cos(elevation) + halfHeight * Math.sin(elevation);
    const v = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const aspect = Math.max(size.width / Math.max(size.height, 1), 0.1);
    // 80% maximum width and 86% stage height; controls occupy a separate track.
    let low = depth + 0.1;
    let high = Math.max(radius / (v * aspect * 0.80), verticalExtent / (v * 0.86)) + depth;
    // Fit the swept cylinder, rather than its overly conservative enclosing cube.
    for (let iteration = 0; iteration < 32; iteration++) {
      const distance = (low + high) / 2;
      let fits = true;
      for (let i = 0; i < 128; i++) {
        const theta = i * Math.PI * 2 / 128;
        const x = radius * Math.sin(theta);
        const z = radius * Math.cos(theta);
        for (const y of [-halfHeight, halfHeight]) {
          const viewY = y * Math.cos(elevation) - z * Math.sin(elevation);
          const viewZ = y * Math.sin(elevation) + z * Math.cos(elevation);
          if (Math.abs(x / ((distance - viewZ) * v * aspect)) > 0.80 ||
              Math.abs(viewY / ((distance - viewZ) * v)) > 0.86) fits = false;
        }
      }
      if (fits) high = distance; else low = distance;
    }
    const distance = high;
    camera.position.set(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance);
    camera.near = Math.max(0.01, distance - sphere.radius * 2);
    camera.far = distance + sphere.radius * 4 + 10;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  useEffect(() => {
    if (!targetRequestVersion) return;
    const state = controller.current;
    const target = -selectedIndex * STEP_ANGLE;
    state.target = state.angle + Math.atan2(Math.sin(target - state.angle), Math.cos(target - state.angle));
    state.idle = 6;
  }, [selectedIndex, targetRequestVersion]);

  useEffect(() => {
    const canvas = gl.domElement;
    let pointer: number | null = null;
    let lastX = 0;
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = event.pointerId;
      lastX = event.clientX;
      controller.current.dragging = true;
      controller.current.target = null;
      canvas.setPointerCapture(pointer);
      canvas.style.cursor = "grabbing";
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      controller.current.angle += (event.clientX - lastX) / Math.max(canvas.clientWidth, 1) * Math.PI * 2;
      lastX = event.clientX;
    };
    const up = () => {
      pointer = null;
      controller.current.dragging = false;
      controller.current.idle = 6;
      canvas.style.cursor = "grab";
    };
    const lost = (event: Event) => { event.preventDefault(); up(); callbacks.current.onWebglFallback(); };
    const restored = () => { callbacks.current.onSceneReady(); };
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("lostpointercapture", up);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    callbacks.current.onSceneReady();
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("lostpointercapture", up);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, [gl]);

  useFrame((_, rawDelta) => {
    const state = controller.current;
    const delta = Math.min(rawDelta, 0.1);
    if (!state.dragging) {
      if (state.target !== null) {
        state.angle = prefersReducedMotion ? state.target : THREE.MathUtils.damp(state.angle, state.target, 8, delta);
        if (Math.abs(state.target - state.angle) < 0.001) {
          state.angle = state.target;
          state.target = null;
          state.idle = 6;
        }
      } else if (state.idle > 0) state.idle = Math.max(0, state.idle - delta);
      else if (!isPaused && !prefersReducedMotion) state.angle -= AUTO_SPEED * delta;
    }
    if (totemRef.current) totemRef.current.rotation.y = state.angle;
    const front = THREE.MathUtils.euclideanModulo(Math.round(-state.angle / STEP_ANGLE), FACE_COUNT);
    if (state.target === null && front !== state.front) {
      state.front = front;
      onFrontFaceChange(front);
    }
  });

  const cornerAngles = useMemo(
    () => Array.from({ length: FACE_COUNT }, (_, i) => (i + 0.5) * STEP_ANGLE),
    []
  );

  const activeAccent = ROYAL_SERVICES[selectedIndex]?.accent ?? "#F5D83D";

  return (
    <group>
      <group ref={totemRef}>
        <group ref={modelRef}>
        {/* Inner structural anodized core */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[APOTHEM - 0.10, APOTHEM - 0.10, BAY_HEIGHT + 0.04, 8]} />
          <meshStandardMaterial color="#1B1B1F" roughness={0.42} metalness={0.32} />
        </mesh>

        {/* Sculptural chamfered crown with brushed champagne-silver trim */}
        <group position={[0, BAY_HEIGHT / 2 + 0.07, 0]} rotation={[0, Math.PI / 8, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[CIRCUMRADIUS * 0.88, CIRCUMRADIUS * 1.0, 0.11, 8]} />
            <meshStandardMaterial color="#1E1E22" roughness={0.34} metalness={0.45} />
          </mesh>
          {/* Top inset satin porcelain cap */}
          <mesh position={[0, 0.058, 0]} receiveShadow>
            <cylinderGeometry args={[CIRCUMRADIUS * 0.82, CIRCUMRADIUS * 0.86, 0.014, 8]} />
            <meshStandardMaterial color="#ECEAE3" roughness={0.45} metalness={0.08} />
          </mesh>
          {/* Brushed metallic chamfer ring */}
          <mesh position={[0, -0.056, 0]}>
            <cylinderGeometry args={[CIRCUMRADIUS * 1.006, CIRCUMRADIUS * 1.006, 0.018, 8]} />
            <meshStandardMaterial color="#D4D0C8" roughness={0.22} metalness={0.82} />
          </mesh>
        </group>

        {/* Sculptural stepped exhibition plinth */}
        <group position={[0, -BAY_HEIGHT / 2 - 0.095, 0]} rotation={[0, Math.PI / 8, 0]}>
          <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[CIRCUMRADIUS * 1.01, CIRCUMRADIUS * 1.07, 0.08, 8]} />
            <meshStandardMaterial color="#1C1C20" roughness={0.36} metalness={0.4} />
          </mesh>
          {/* Active service colour indicator ring */}
          <mesh position={[0, 0.012, 0]}>
            <cylinderGeometry args={[CIRCUMRADIUS * 1.055, CIRCUMRADIUS * 1.055, 0.016, 8]} />
            <meshStandardMaterial color={activeAccent} roughness={0.3} />
          </mesh>
          {/* Brushed metallic gallery skirt */}
          <mesh position={[0, -0.012, 0]}>
            <cylinderGeometry args={[CIRCUMRADIUS * 1.09, CIRCUMRADIUS * 1.11, 0.028, 8]} />
            <meshStandardMaterial color="#D4D0C8" roughness={0.24} metalness={0.8} />
          </mesh>
          <mesh position={[0, -0.065, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[CIRCUMRADIUS * 1.11, CIRCUMRADIUS * 1.16, 0.09, 8]} />
            <meshStandardMaterial color="#141417" roughness={0.42} metalness={0.3} />
          </mesh>
        </group>

        {/* 8 Bevelled vertical corner mullions with brushed silver reveal */}
        {cornerAngles.map((angle, idx) => (
          <group
            key={idx}
            position={[
              Math.sin(angle) * (CIRCUMRADIUS - 0.01),
              0,
              Math.cos(angle) * (CIRCUMRADIUS - 0.01),
            ]}
            rotation={[0, angle, 0]}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.040, BAY_HEIGHT + 0.05, 0.040]} />
              <meshStandardMaterial color="#18181B" roughness={0.34} metalness={0.42} />
            </mesh>
            {/* Slim brushed outer edge highlight */}
            <mesh position={[0, 0, 0.037]}>
              <boxGeometry args={[0.008, BAY_HEIGHT + 0.02, 0.004]} />
              <meshStandardMaterial color="#CBC7BE" roughness={0.26} metalness={0.78} />
            </mesh>
          </group>
        ))}

        {/* 8 Recessed Gallery Specimen Bays */}
        {ROYAL_SERVICES.map((service, idx) => {
          const angle = idx * STEP_ANGLE;
          const x = Math.sin(angle) * (APOTHEM - 0.025);
          const z = Math.cos(angle) * (APOTHEM - 0.025);

          return (
            <group key={service.id} position={[x, 0, z]} rotation={[0, angle, 0]}>
              {/* Matte carbon bay caps */}
              <mesh position={[0, BAY_HEIGHT / 2 - 0.018, 0.042]} castShadow>
                <boxGeometry args={[BAY_WIDTH + 0.04, 0.046, 0.084]} />
                <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.3} />
              </mesh>
              <mesh position={[0, -BAY_HEIGHT / 2 + 0.018, 0.042]} castShadow>
                <boxGeometry args={[BAY_WIDTH + 0.04, 0.046, 0.084]} />
                <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.3} />
              </mesh>

              {/* Coloured precision accent blades */}
              <mesh position={[0, BAY_HEIGHT / 2 - 0.045, 0.078]}>
                <boxGeometry args={[BAY_WIDTH - 0.01, 0.014, 0.016]} />
                <meshStandardMaterial color={service.accent} roughness={0.28} />
              </mesh>
              <mesh position={[0, -BAY_HEIGHT / 2 + 0.045, 0.078]}>
                <boxGeometry args={[BAY_WIDTH - 0.01, 0.014, 0.016]} />
                <meshStandardMaterial color={service.accent} roughness={0.28} />
              </mesh>

              {/* Subtle satin porcelain side trims framing each bay */}
              <mesh position={[-BAY_WIDTH / 2 + 0.008, 0, 0.032]}>
                <boxGeometry args={[0.016, BAY_HEIGHT - 0.1, 0.055]} />
                <meshStandardMaterial color="#E7E5DE" roughness={0.5} />
              </mesh>
              <mesh position={[BAY_WIDTH / 2 - 0.008, 0, 0.032]}>
                <boxGeometry args={[0.016, BAY_HEIGHT - 0.1, 0.055]} />
                <meshStandardMaterial color="#E7E5DE" roughness={0.5} />
              </mesh>

              {/* High-resolution printed specimen backdrop */}
              <mesh position={[0, 0, 0.005]} receiveShadow>
                <planeGeometry args={[BAY_WIDTH - 0.032, BAY_HEIGHT - 0.11]} />
                <meshStandardMaterial
                  map={textures[idx]}
                  roughness={0.58}
                  metalness={0.04}
                />
              </mesh>

              {/* Real physical 3D miniature diorama */}
              <group position={[0, 0.14, 0.035]} scale={[1.06, 1.20, 1]}><FaceDiorama index={idx} accent={service.accent} /></group>
            </group>
          );
        })}
        </group>
      </group>
    </group>
  );
};


export const RoyalSpectrumScene: React.FC<RoyalSpectrumSceneProps> = ({
  selectedIndex, targetRequestVersion, isPaused, prefersReducedMotion,
  onFrontFaceChange, onSceneReady, onWebglFallback,
}) => {
  return (
    <div data-spectrum-scene className="h-full w-full touch-pan-y select-none"
      aria-label="Interactive 3D Royal Spectrum showcase. Drag horizontally to rotate 360 degrees.">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.36, 4.55], fov: 33, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <hemisphereLight args={["#FFFFFF", "#E6E1D6", 0.65]} />
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[4.5, 5.8, 5]}
          intensity={1.6}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={16}
          shadow-camera-left={-2.5}
          shadow-camera-right={2.5}
          shadow-camera-top={2.5}
          shadow-camera-bottom={-2.5}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-4.2, 2.4, 2.8]} intensity={0.7} color="#F2F7FB" />
        <directionalLight position={[0.5, 3.2, -4.2]} intensity={0.55} color="#FFFBF2" />

        <Environment resolution={128}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFFFFF"
              position={[0, 4, 3]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#FFF6E8"
              position={[5, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[5, 6, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.3}
              color="#EDF5FA"
              position={[-5, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[5, 6, 1]}
            />
          </group>
        </Environment>

        <RoyalSpectrumObject
          selectedIndex={selectedIndex}
          targetRequestVersion={targetRequestVersion}
          isPaused={isPaused}
          prefersReducedMotion={prefersReducedMotion}
          onFrontFaceChange={onFrontFaceChange}
          onSceneReady={onSceneReady}
          onWebglFallback={onWebglFallback}
        />

        <ContactShadows
          position={[0, -1.16, 0]}
          opacity={0.32}
          scale={5.4}
          blur={2.2}
          far={2.8}
          color="#121212"
        />
      </Canvas>
    </div>
  );
};
