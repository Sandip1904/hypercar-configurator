import React, { Suspense, memo, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { ContactShadows, Float, PerspectiveCamera, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import { usePaintMaterial, useTrimMaterial, useWheelMaterial } from '../Materials/MaterialLibrary.jsx';
import SceneEnvironment from '../Environment/SceneEnvironment.jsx';
import SceneLighting from '../Lighting/SceneLighting.jsx';
import CameraRig from '../Camera/CameraRig.jsx';
import HotspotLayer from '../Hotspots/HotspotLayer.jsx';

const wheelOffsets = [
  { key: 'fl', position: [1.72, 0.42, 1.14], front: true, side: 1 },
  { key: 'fr', position: [1.72, 0.42, -1.14], front: true, side: -1 },
  { key: 'rl', position: [-1.62, 0.42, 1.2], front: false, side: 1 },
  { key: 'rr', position: [-1.62, 0.42, -1.2], front: false, side: -1 }
];

function WheelAssembly({ position, front, side, size, wheelMaterial, caliperColor, wheelStyle, steerAngle, rpm }) {
  const wheelRef = useRef(null);
  const discRef = useRef(null);
  const spokeCount = useMemo(() => {
    if (wheelStyle.includes('Apex')) return 8;
    if (wheelStyle.includes('Monoblock')) return 6;
    if (wheelStyle.includes('Heritage')) return 12;
    return 10;
  }, [wheelStyle]);

  useFrame((_, delta) => {
    const speed = THREE.MathUtils.lerp(0.4, 10.5, rpm / 6800);
    if (wheelRef.current) {
      wheelRef.current.rotation.z -= delta * speed;
    }
    if (discRef.current) {
      discRef.current.rotation.z -= delta * speed * 0.45;
    }
  });

  return (
    <group position={position} rotation={[0, front ? THREE.MathUtils.degToRad(steerAngle) : 0, 0]}>
      <group ref={wheelRef}>
        <mesh material={wheelMaterial} castShadow receiveShadow>
          <torusGeometry args={[0.42 + (size - 21) * 0.02, 0.12, 24, 42]} />
        </mesh>
        <mesh ref={discRef} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.1, 40, 1, false]} />
          <meshPhysicalMaterial color="#c9ced5" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.2, 32]} />
          <meshPhysicalMaterial color="#16181d" metalness={1} roughness={0.2} />
        </mesh>
        {Array.from({ length: spokeCount }).map((_, index) => {
          const angle = (Math.PI * 2 * index) / spokeCount;
          return (
            <mesh key={index} position={[Math.cos(angle) * 0.19, Math.sin(angle) * 0.19, 0]} rotation={[0, 0, angle]} material={wheelMaterial} castShadow>
              <boxGeometry args={[0.28, 0.045, 0.035]} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0, 0.03, 0.18 * side]} castShadow>
        <boxGeometry args={[0.13, 0.22, 0.12]} />
        <meshPhysicalMaterial color={caliperColor} metalness={0.3} roughness={0.2} emissive={caliperColor} emissiveIntensity={0.14} />
      </mesh>
      <mesh position={[0, -0.08, 0]} castShadow>
        <boxGeometry args={[0.12, 0.34, 0.06]} />
        <meshPhysicalMaterial color="#7e8694" metalness={0.65} roughness={0.35} />
      </mesh>
    </group>
  );
}

function EngineCore({ rpm, engineRunning }) {
  const crankRef = useRef(null);
  const turboRef = useRef(null);
  const fanLeftRef = useRef(null);
  const fanRightRef = useRef(null);
  const pistonRefs = useRef([]);
  const glowRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const engineSpeed = THREE.MathUtils.lerp(1.2, 18, rpm / 6800);
    if (crankRef.current) crankRef.current.rotation.x -= delta * engineSpeed;
    if (turboRef.current) turboRef.current.rotation.z += delta * engineSpeed * 2.8;
    if (fanLeftRef.current) fanLeftRef.current.rotation.z -= delta * engineSpeed * 0.8;
    if (fanRightRef.current) fanRightRef.current.rotation.z += delta * engineSpeed * 0.8;
    pistonRefs.current.forEach((ref, index) => {
      if (ref) ref.position.y = 0.14 + Math.sin(t * engineSpeed + index) * 0.08;
    });
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = engineRunning ? 0.2 + (rpm / 6800) * 1.4 : 0.02;
    }
  });

  return (
    <group position={[-1.05, 0.96, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.3, 0.28, 1.1]} />
        <meshPhysicalMaterial color="#15171d" metalness={0.55} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.96, 0.2, 0.8]} />
        <meshPhysicalMaterial color="#2b2f39" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh ref={crankRef} position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 1.05, 16]} />
        <meshPhysicalMaterial color="#bfc6d2" metalness={1} roughness={0.18} />
      </mesh>
      {[ -0.36, -0.12, 0.12, 0.36 ].map((z, index) => (
        <mesh key={z} ref={(element) => (pistonRefs.current[index] = element)} position={[0, 0.14, z]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.18, 18]} />
          <meshPhysicalMaterial color="#d8dce4" metalness={0.96} roughness={0.14} />
        </mesh>
      ))}
      <mesh ref={turboRef} position={[0.42, 0.18, -0.42]} castShadow>
        <torusGeometry args={[0.12, 0.04, 18, 32]} />
        <meshPhysicalMaterial color="#aeb6c5" metalness={1} roughness={0.2} />
      </mesh>
      <group position={[-0.5, 0.25, 0]}>
        <mesh ref={fanLeftRef} position={[0, 0, 0.35]} castShadow>
          <torusGeometry args={[0.11, 0.018, 12, 24]} />
          <meshPhysicalMaterial color="#767e8b" metalness={0.92} roughness={0.24} />
        </mesh>
        <mesh ref={fanRightRef} position={[0, 0, -0.35]} castShadow>
          <torusGeometry args={[0.11, 0.018, 12, 24]} />
          <meshPhysicalMaterial color="#767e8b" metalness={0.92} roughness={0.24} />
        </mesh>
      </group>
      <mesh ref={glowRef} position={[-0.64, -0.02, 0.3]} castShadow>
        <sphereGeometry args={[0.08, 18, 18]} />
        <meshPhysicalMaterial color="#ff7a3d" emissive="#ff4c27" emissiveIntensity={0.08} roughness={0.2} />
      </mesh>
      <mesh position={[-0.64, -0.02, -0.3]} castShadow>
        <sphereGeometry args={[0.08, 18, 18]} />
        <meshPhysicalMaterial color="#ff7a3d" emissive="#ff4c27" emissiveIntensity={engineRunning ? 0.4 : 0.05} roughness={0.2} />
      </mesh>
    </group>
  );
}

function CockpitInterior({ seatColor, stitchColor, steerAngle, ambientLights, dashboardMode }) {
  const steeringRef = useRef(null);

  useFrame(() => {
    if (steeringRef.current) {
      steeringRef.current.rotation.z = THREE.MathUtils.degToRad(-steerAngle * 0.7);
    }
  });

  return (
    <group>
      <mesh position={[0.1, 0.74, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.12, 1.35]} />
        <meshPhysicalMaterial color="#171a20" metalness={0.25} roughness={0.75} />
      </mesh>
      {[-0.42, 0.42].map((z) => (
        <group key={z} position={[-0.15, 0.96, z]}>
          <mesh castShadow>
            <boxGeometry args={[0.5, 0.72, 0.42]} />
            <meshPhysicalMaterial color={seatColor} roughness={0.78} metalness={0.08} sheen={0.3} sheenColor={new THREE.Color(stitchColor)} />
          </mesh>
          <mesh position={[0.04, 0.36, 0]} castShadow>
            <boxGeometry args={[0.44, 0.34, 0.38]} />
            <meshPhysicalMaterial color={seatColor} roughness={0.82} metalness={0.04} />
          </mesh>
          <mesh position={[0.22, 0.05, 0]} castShadow>
            <boxGeometry args={[0.05, 0.8, 0.02]} />
            <meshPhysicalMaterial color={stitchColor} emissive={stitchColor} emissiveIntensity={0.06} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.95, 1.02, 0]} castShadow>
        <boxGeometry args={[0.62, 0.16, 1.12]} />
        <meshPhysicalMaterial color="#15181d" metalness={0.35} roughness={0.5} />
      </mesh>
      <mesh position={[1.08, 1.05, 0]} castShadow>
        <boxGeometry args={[0.18, 0.2, 0.82]} />
        <meshPhysicalMaterial color="#0d1015" metalness={0.45} roughness={0.2} />
      </mesh>
      <group ref={steeringRef} position={[0.86, 1.02, 0.36]}>
        <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.18, 0.03, 18, 42]} />
          <meshPhysicalMaterial color="#0e1117" roughness={0.48} metalness={0.38} />
        </mesh>
        <mesh position={[0, -0.02, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.2, 16]} />
          <meshPhysicalMaterial color="#bcc6d0" metalness={1} roughness={0.2} />
        </mesh>
      </group>
      <mesh position={[1.06, 1.16, 0]} castShadow>
        <boxGeometry args={[0.22, 0.14, 0.6]} />
        <meshPhysicalMaterial color={dashboardMode === 'Qualify' ? '#ff6e63' : dashboardMode === 'Corsa' ? '#ffb347' : '#79b8ff'} emissive={dashboardMode === 'Qualify' ? '#ff3d32' : dashboardMode === 'Corsa' ? '#ffb347' : '#4da2ff'} emissiveIntensity={0.8} roughness={0.2} metalness={0.15} />
      </mesh>
      <mesh position={[1.28, 0.66, 0.22]} castShadow>
        <boxGeometry args={[0.05, 0.18, 0.05]} />
        <meshPhysicalMaterial color="#b7c2d0" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[1.28, 0.66, -0.22]} castShadow>
        <boxGeometry args={[0.05, 0.18, 0.05]} />
        <meshPhysicalMaterial color="#b7c2d0" metalness={1} roughness={0.2} />
      </mesh>
      {ambientLights ? (
        <>
          <mesh position={[0.28, 1.08, 0.64]}>
            <boxGeometry args={[1.2, 0.02, 0.02]} />
            <meshPhysicalMaterial color="#4db2ff" emissive="#4db2ff" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0.28, 1.08, -0.64]}>
            <boxGeometry args={[1.2, 0.02, 0.02]} />
            <meshPhysicalMaterial color="#4db2ff" emissive="#4db2ff" emissiveIntensity={1.2} />
          </mesh>
        </>
      ) : null}
    </group>
  );
}

function HyperCarModel() {
  const paintColor = useConfiguratorStore((state) => state.paintColor);
  const accentColor = useConfiguratorStore((state) => state.accentColor);
  const secondaryColor = useConfiguratorStore((state) => state.secondaryColor);
  const finish = useConfiguratorStore((state) => state.finish);
  const wheelStyle = useConfiguratorStore((state) => state.wheelStyle);
  const wheelSize = useConfiguratorStore((state) => state.wheelSize);
  const wheelColor = useConfiguratorStore((state) => state.wheelColor);
  const caliperColor = useConfiguratorStore((state) => state.caliperColor);
  const hoodOpen = useConfiguratorStore((state) => state.hoodOpen);
  const trunkOpen = useConfiguratorStore((state) => state.trunkOpen);
  const doors = useConfiguratorStore((state) => state.doors);
  const headlights = useConfiguratorStore((state) => state.headlights);
  const drl = useConfiguratorStore((state) => state.drl);
  const brakeLights = useConfiguratorStore((state) => state.brakeLights);
  const hazards = useConfiguratorStore((state) => state.hazards);
  const ambientLights = useConfiguratorStore((state) => state.ambientLights);
  const spoilerDeployed = useConfiguratorStore((state) => state.spoilerDeployed);
  const engineRunning = useConfiguratorStore((state) => state.engineRunning);
  const rpm = useConfiguratorStore((state) => state.rpm);
  const steerAngle = useConfiguratorStore((state) => state.steerAngle);
  const twoTone = useConfiguratorStore((state) => state.twoTone);
  const seatColor = useConfiguratorStore((state) => state.seatColor);
  const stitchColor = useConfiguratorStore((state) => state.stitchColor);
  const dashboardMode = useConfiguratorStore((state) => state.dashboardMode);

  const carRef = useRef(null);
  const spoilerRef = useRef(null);
  const hoodRef = useRef(null);
  const trunkRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const indicatorRefs = useRef([]);
  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#9ec4ff',
        transmission: 0.82,
        thickness: 0.2,
        roughness: 0.02,
        metalness: 0.1,
        transparent: true,
        opacity: 0.55,
        envMapIntensity: 1.4
      }),
    []
  );
  const paintMaterial = usePaintMaterial(paintColor, finish);
  const accentMaterial = useTrimMaterial(twoTone ? accentColor : paintColor);
  const carbonMaterial = useTrimMaterial('#101216');
  const metalMaterial = useTrimMaterial(secondaryColor);
  const wheelMaterial = useWheelMaterial(wheelColor);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    if (carRef.current) {
      const bounce = engineRunning ? Math.sin(time * 8) * 0.006 + Math.sin(time * 2.5) * 0.012 : 0;
      carRef.current.position.y = bounce;
      carRef.current.rotation.z = engineRunning ? Math.sin(time * 5) * 0.002 : 0;
    }
    if (spoilerRef.current) {
      spoilerRef.current.position.y = THREE.MathUtils.lerp(spoilerRef.current.position.y, spoilerDeployed ? 1.38 : 1.15, 0.08);
      spoilerRef.current.rotation.z = THREE.MathUtils.lerp(spoilerRef.current.rotation.z, spoilerDeployed ? -0.12 : 0, 0.08);
    }
    if (hoodRef.current) hoodRef.current.rotation.z = THREE.MathUtils.lerp(hoodRef.current.rotation.z, hoodOpen ? -0.95 : 0, 0.12);
    if (trunkRef.current) trunkRef.current.rotation.z = THREE.MathUtils.lerp(trunkRef.current.rotation.z, trunkOpen ? 0.8 : 0, 0.12);
    if (leftDoorRef.current) leftDoorRef.current.rotation.x = THREE.MathUtils.lerp(leftDoorRef.current.rotation.x, doors.driver ? -1.08 : 0, 0.12);
    if (rightDoorRef.current) rightDoorRef.current.rotation.x = THREE.MathUtils.lerp(rightDoorRef.current.rotation.x, doors.passenger ? 1.08 : 0, 0.12);
    const blink = hazards ? (Math.sin(time * 10.5) > 0 ? 1.2 : 0.08) : 0.08;
    indicatorRefs.current.forEach((mesh) => {
      if (mesh) mesh.material.emissiveIntensity = blink;
    });
  });

  return (
    <group ref={carRef} position={[0, 0.18, 0]}>
      <Float floatIntensity={0.08} rotationIntensity={0.08} speed={1.6}>
        <group>
          <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[7.2, 64]} />
            <meshStandardMaterial color="#07090d" roughness={0.92} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.62, 0]} castShadow receiveShadow material={paintMaterial}>
            <boxGeometry args={[4.5, 0.36, 1.84]} />
          </mesh>
          <mesh position={[0.26, 0.95, 0]} castShadow receiveShadow material={paintMaterial}>
            <boxGeometry args={[2.3, 0.42, 1.5]} />
          </mesh>
          <mesh position={[1.9, 0.58, 0]} rotation={[0, 0, -0.12]} castShadow material={paintMaterial}>
            <boxGeometry args={[1.25, 0.18, 1.45]} />
          </mesh>
          <mesh position={[-1.85, 0.63, 0]} rotation={[0, 0, 0.1]} castShadow material={paintMaterial}>
            <boxGeometry args={[1.3, 0.26, 1.52]} />
          </mesh>
          <mesh position={[0.2, 1.15, 0]} castShadow material={glassMaterial}>
            <boxGeometry args={[1.72, 0.48, 1.16]} />
          </mesh>
          <mesh position={[1.1, 1.08, 0]} rotation={[0, 0, -0.18]} castShadow material={glassMaterial}>
            <boxGeometry args={[0.88, 0.34, 1.04]} />
          </mesh>
          <mesh position={[-1.1, 1.06, 0]} rotation={[0, 0, 0.18]} castShadow material={glassMaterial}>
            <boxGeometry args={[1.05, 0.22, 1.1]} />
          </mesh>
          <mesh position={[0, 0.48, 0.95]} castShadow material={accentMaterial}>
            <boxGeometry args={[3.2, 0.08, 0.12]} />
          </mesh>
          <mesh position={[0, 0.48, -0.95]} castShadow material={accentMaterial}>
            <boxGeometry args={[3.2, 0.08, 0.12]} />
          </mesh>
          <mesh position={[0.92, 0.8, 0]} castShadow material={metalMaterial}>
            <boxGeometry args={[0.16, 0.16, 1.28]} />
          </mesh>
          <mesh position={[0.1, 0.62, 0]} castShadow material={carbonMaterial}>
            <boxGeometry args={[4.75, 0.06, 0.2]} />
          </mesh>
          <mesh position={[2.26, 0.48, 0]} castShadow material={carbonMaterial}>
            <boxGeometry args={[0.38, 0.08, 1.62]} />
          </mesh>
          <mesh position={[-2.24, 0.48, 0]} castShadow material={carbonMaterial}>
            <boxGeometry args={[0.34, 0.16, 1.68]} />
          </mesh>
          <mesh position={[-2.28, 0.34, 0]} castShadow material={carbonMaterial}>
            <boxGeometry args={[0.28, 0.2, 1.42]} />
          </mesh>
          <mesh position={[2.02, 0.86, 0.9]} castShadow material={paintMaterial}>
            <sphereGeometry args={[0.32, 24, 24]} />
          </mesh>
          <mesh position={[2.02, 0.86, -0.9]} castShadow material={paintMaterial}>
            <sphereGeometry args={[0.32, 24, 24]} />
          </mesh>
          <mesh position={[-1.62, 0.88, 1.02]} castShadow material={paintMaterial}>
            <sphereGeometry args={[0.38, 24, 24]} />
          </mesh>
          <mesh position={[-1.62, 0.88, -1.02]} castShadow material={paintMaterial}>
            <sphereGeometry args={[0.38, 24, 24]} />
          </mesh>
          <group ref={hoodRef} position={[1.18, 0.92, 0]}>
            <mesh position={[0.44, -0.12, 0]} castShadow material={paintMaterial}>
              <boxGeometry args={[1.48, 0.1, 1.44]} />
            </mesh>
            <mesh position={[0.38, -0.02, 0]} castShadow material={accentMaterial}>
              <boxGeometry args={[0.7, 0.03, 0.16]} />
            </mesh>
          </group>
          <group ref={trunkRef} position={[-1.42, 0.98, 0]}>
            <mesh position={[-0.46, -0.12, 0]} castShadow material={paintMaterial}>
              <boxGeometry args={[1.3, 0.1, 1.35]} />
            </mesh>
            {trunkOpen ? (
              <mesh position={[-0.4, -0.4, 0]} castShadow>
                <boxGeometry args={[0.92, 0.22, 0.82]} />
                <meshPhysicalMaterial color="#11151c" metalness={0.18} roughness={0.82} emissive="#ffffff" emissiveIntensity={0.06} />
              </mesh>
            ) : null}
          </group>
          <group ref={leftDoorRef} position={[0.28, 1.05, 0.78]}>
            <mesh position={[0.08, -0.2, 0.23]} castShadow material={paintMaterial}>
              <boxGeometry args={[1.25, 0.28, 0.1]} />
            </mesh>
            <mesh position={[0.08, -0.01, 0.12]} castShadow material={glassMaterial}>
              <boxGeometry args={[0.92, 0.18, 0.05]} />
            </mesh>
          </group>
          <group ref={rightDoorRef} position={[0.28, 1.05, -0.78]}>
            <mesh position={[0.08, -0.2, -0.23]} castShadow material={paintMaterial}>
              <boxGeometry args={[1.25, 0.28, 0.1]} />
            </mesh>
            <mesh position={[0.08, -0.01, -0.12]} castShadow material={glassMaterial}>
              <boxGeometry args={[0.92, 0.18, 0.05]} />
            </mesh>
          </group>
          <group ref={spoilerRef} position={[-2.1, 1.15, 0]}>
            <mesh castShadow material={carbonMaterial}>
              <boxGeometry args={[0.18, 0.08, 1.42]} />
            </mesh>
            <mesh position={[0.02, 0.16, 0]} castShadow material={metalMaterial}>
              <boxGeometry args={[0.05, 0.2, 1.16]} />
            </mesh>
          </group>
          <mesh position={[2.28, 0.82, 0.64]} castShadow>
            <boxGeometry args={[0.2, 0.06, 0.2]} />
            <meshPhysicalMaterial color="#eaf2ff" emissive="#d7e8ff" emissiveIntensity={headlights ? 1.3 : drl ? 0.32 : 0.02} />
          </mesh>
          <mesh position={[2.28, 0.82, -0.64]} castShadow>
            <boxGeometry args={[0.2, 0.06, 0.2]} />
            <meshPhysicalMaterial color="#eaf2ff" emissive="#d7e8ff" emissiveIntensity={headlights ? 1.3 : drl ? 0.32 : 0.02} />
          </mesh>
          <mesh ref={(element) => (indicatorRefs.current[0] = element)} position={[2.18, 0.76, 0.95]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.14]} />
            <meshPhysicalMaterial color="#ffc464" emissive="#ffb347" emissiveIntensity={0.08} />
          </mesh>
          <mesh ref={(element) => (indicatorRefs.current[1] = element)} position={[2.18, 0.76, -0.95]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.14]} />
            <meshPhysicalMaterial color="#ffc464" emissive="#ffb347" emissiveIntensity={0.08} />
          </mesh>
          <mesh position={[-2.22, 0.74, 0.72]} castShadow>
            <boxGeometry args={[0.08, 0.06, 0.28]} />
            <meshPhysicalMaterial color="#ff554d" emissive="#ff554d" emissiveIntensity={brakeLights ? 1.8 : 0.22} />
          </mesh>
          <mesh position={[-2.22, 0.74, -0.72]} castShadow>
            <boxGeometry args={[0.08, 0.06, 0.28]} />
            <meshPhysicalMaterial color="#ff554d" emissive="#ff554d" emissiveIntensity={brakeLights ? 1.8 : 0.22} />
          </mesh>
          <mesh ref={(element) => (indicatorRefs.current[2] = element)} position={[-2.12, 0.68, 0.95]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.12]} />
            <meshPhysicalMaterial color="#ffc464" emissive="#ffb347" emissiveIntensity={0.08} />
          </mesh>
          <mesh ref={(element) => (indicatorRefs.current[3] = element)} position={[-2.12, 0.68, -0.95]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.12]} />
            <meshPhysicalMaterial color="#ffc464" emissive="#ffb347" emissiveIntensity={0.08} />
          </mesh>
          <CockpitInterior
            seatColor={seatColor}
            stitchColor={stitchColor}
            steerAngle={steerAngle}
            ambientLights={ambientLights}
            dashboardMode={dashboardMode}
          />
          <EngineCore rpm={rpm} engineRunning={engineRunning} />
          {wheelOffsets.map((wheel) => (
            <WheelAssembly
              key={wheel.key}
              position={wheel.position}
              front={wheel.front}
              side={wheel.side}
              size={wheelSize}
              wheelMaterial={wheelMaterial}
              caliperColor={caliperColor}
              wheelStyle={wheelStyle}
              steerAngle={steerAngle}
              rpm={rpm}
            />
          ))}
          <mesh position={[0.45, 0.42, 1.06]} castShadow material={metalMaterial}>
            <boxGeometry args={[2.8, 0.04, 0.06]} />
          </mesh>
          <mesh position={[0.45, 0.42, -1.06]} castShadow material={metalMaterial}>
            <boxGeometry args={[2.8, 0.04, 0.06]} />
          </mesh>
          <mesh position={[-0.6, 0.5, 1.03]} castShadow material={metalMaterial}>
            <boxGeometry args={[0.06, 0.24, 0.06]} />
          </mesh>
          <mesh position={[-0.6, 0.5, -1.03]} castShadow material={metalMaterial}>
            <boxGeometry args={[0.06, 0.24, 0.06]} />
          </mesh>
        </group>
      </Float>
      <Sparkles count={42} scale={[6, 2.4, 4]} size={2.2} speed={0.18} color="#ffffff" />
      <HotspotLayer />
    </group>
  );
}

const MemoHyperCarModel = memo(HyperCarModel);

function CarScene() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 750, borderRadius: 28, overflow: 'hidden' }}>
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <color attach="background" args={['#06070b']} />
          <fog attach="fog" args={['#06070b', 8, 18]} />
          <PerspectiveCamera makeDefault position={[7.4, 2.7, 7.8]} fov={40} />
          <SceneEnvironment />
          <SceneLighting />
          <MemoHyperCarModel />
          <ContactShadows position={[0, 0.17, 0]} opacity={0.72} scale={12} blur={2.6} far={5.5} />
          <CameraRig />
          <EffectComposer multisampling={4}>
            <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.3} intensity={0.75} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}

export default memo(CarScene);
