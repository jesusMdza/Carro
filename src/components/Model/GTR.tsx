import * as THREE from 'three'
import { useLoader } from '@react-three/fiber'
import { useMemo } from 'react'
import { MTLLoader, OBJLoader } from 'three/examples/jsm/Addons.js'

export default function GTR(props: { color: string }) {
  const { color } = props
  const materials = useLoader(MTLLoader, './public/MTL/GTR.mtl')

  const obj = useLoader(OBJLoader, './public//OBJ/GTR.obj', (loader) => {
    materials.preload()
    loader.setMaterials(materials)
  })

  const coloredObj = useMemo(() => {
    const clone = obj.clone()
    // clone.traverse((child) => {
    //   if (child instanceof THREE.Mesh) {
    //     child.material = new THREE.MeshStandardMaterial({ color })
    //     materia
    //   }
    // })
    return clone
  }, [obj, color])

  return <primitive object={coloredObj} />
}
