import React from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF ,useTexture} from '@react-three/drei';
import * as THREE from 'three';
import { reinhardToneMapping, sample, texture } from 'three/tsl';



const Dog = () => {
    const model = useGLTF('/models/dog.drc.glb');
    useThree(({ camera, gl }) => {
        camera.position.z = 0.55;
        gl.toneMapping=reinhardToneMapping;
        gl.outputColorSpace = THREE.SRGBColorSpace;
    });

    // const textures = useTexture({
    //     normalMap: '/dog_normals.jpg',
    //     sampleMatCap: '/matcap/mat-2.png'
    // },(texture)=>{
    //         texture.flipY = false
    //         texture.colorSpace = THREE.SRGBColorSpace
    // })

    const [
        normalMap,
        sampleMatCap
     ]= (useTexture(["/dog_normals.jpg","/matcap/mat-2.png"])).map((texture)=>{
        texture.flipY = false
        texture.colorSpace = THREE.SRGBColorSpace
        return texture;
    })

    model.scene.traverse((child) => {
        if (child.name.includes('DOG')) {
           child.material= new THREE.MeshMatcapMaterial({
                normalMap: normalMap,
                matcap: sampleMatCap    
            
            });
        }
    });


    return (
        <>
            <primitive object={model.scene} position={[0.25, -0.53, 0]} rotation={[0, Math.PI/3.9,0]} />
            <directionalLight position={[0, 5, 5]} intensity={1.0} />
            <OrbitControls />
        </>
    );
}

export default Dog;
