"use client";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF, Html } from "@react-three/drei";

function Car({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export default function CarViewer({ url }: { url?: string | null }) {
  if (!url) {
    return (
      <div className="h-[480px] flex items-center justify-center bg-neutral-900 rounded-lg text-neutral-500 text-sm">
        No 3D model configured for this car.
      </div>
    );
  }
  return (
    <div className="h-[480px] rounded-lg overflow-hidden bg-neutral-900">
      <Canvas camera={{ position: [4, 2, 5], fov: 40 }} dpr={[1, 2]}>
        <Suspense fallback={<Html center>Loading 3D...</Html>}>
          <Stage environment="city" intensity={0.5}>
            <Car url={url} />
          </Stage>
        </Suspense>
        <OrbitControls autoRotate enablePan={false} />
      </Canvas>
    </div>
  );
}
