import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

function SceneEnvironment() {
  return (
    <Environment resolution={256} frames={1} background={false} blur={0.75} preset="warehouse">
      <group rotation={[0, Math.PI / 3, 0]}>
        <Lightformer intensity={3.2} position={[0, 8, 8]} rotation={[0, 0, 0]} scale={[14, 8, 1]} />
        <Lightformer intensity={2.4} position={[10, 4, 0]} rotation={[0, Math.PI / 2, 0]} scale={[10, 6, 1]} />
        <Lightformer intensity={2.2} position={[-10, 4, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[10, 6, 1]} />
        <Lightformer intensity={2.7} position={[0, 4, -10]} rotation={[0, Math.PI, 0]} scale={[12, 6, 1]} />
      </group>
    </Environment>
  );
}

export default SceneEnvironment;
