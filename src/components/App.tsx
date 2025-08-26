import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { DDSLoader } from 'three/examples/jsm/Addons.js'
import { Suspense, useState } from 'react'
import GTR from './Model/GTR'

THREE.DefaultLoadingManager.addHandler(/\.dds$/i, new DDSLoader())

export default function App() {
  const [color, setColor] = useState('red')

  return (
    <div className="w-screen h-screen bg-red-50">
      <div>
        <button className="p-1 bg-sky-500/50" onClick={() => setColor('blue')}>
          Blue
        </button>
        <button className="p-1 bg-sky-500/50" onClick={() => setColor('green')}>
          Green
        </button>
        <button className="p-1 bg-sky-500/50" onClick={() => setColor('red')}>
          Red
        </button>
      </div>
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={3} />
        <Suspense fallback={null}>
          <GTR color={color} />
          <OrbitControls />
        </Suspense>
      </Canvas>
    </div>
  )
}
