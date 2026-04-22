// src/components/3d/Scene.jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
// ДОДАНО: Імпорт інструментів для світіння (Bloom)
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useStore } from '../../store/useStore';
import PCBuild from './PCBuild';

export default function Scene() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [5, 3, 5], fov: 45 }}>
        {/* Освітлення */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        {/* Environment дає красиві відблиски (HDRI) */}
        <Environment preset="city" />

        {/* Наша збірка ПК */}
        <PCBuild />

        {/* Тінь під об'єктом */}
        <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />

        {/* Управління камерою */}
        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />

        {/* Ефекти постобробки (Світіння) */}
        <EffectComposer>
          <Bloom intensity={1.5} luminanceThreshold={1} luminanceSmoothing={0.9} height={300} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}