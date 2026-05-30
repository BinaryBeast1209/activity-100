import React, { useState, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function App() {
  const [bossHealth, setBossHealth] = useState(100);
  const [phase, setPhase] = useState(1);
  const [playerCombo, setPlayerCombo] = useState(0);

  useEffect(() => {
    if (bossHealth <= 0) {
      alert('You win!');
    } else if (bossHealth <= 33) {
      setPhase(3);
    } else if (bossHealth <= 66) {
      setPhase(2);
    }
  }, [bossHealth]);

  const handleAttack = () => {
    setBossHealth(bossHealth - 10);
    setPlayerCombo(playerCombo + 1);
  };

  return (
    <div>
      <Canvas>
        <OrbitControls />
        <ambientLight />
        <pointLight position={[10, 10, 10]} />
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color={0x00ff00} />
        </mesh>
      </Canvas>
      <div>
        <p>Boss Health: {bossHealth}</p>
        <p>Phase: {phase}</p>
        <p>Player Combo: {playerCombo}</p>
        <button onClick={handleAttack}>Attack</button>
      </div>
    </div>
  );
}

export default App;