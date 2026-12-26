"use client";
import { Suspense } from "react";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF, Html } from "@react-three/drei";

function Car({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export default function CarViewer({ url, image, alt }: { url?: string | null; image: string; alt: string }) {
  if (!url) {
    return (
      <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-surface border border-line/60 shadow-soft">
        <Image src={image} alt={alt} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div className="aspect-[16/10] rounded-[2rem] overflow-hidden bg-surface border border-line/60 shadow-soft">
      <Canvas camera={{ position: [4, 2, 5], fov: 40 }} dpr={[1, 2]}>
        <Suspense fallback={<Html center><span className="text-sm text-muted">Loading 3D?</span></Html>}>
          <Stage environment="city" intensity={0.6}>
            <Car url={url} />
          </Stage>
        </Suspense>
        <OrbitControls autoRotate enablePan={false} />
      </Canvas>
    </div>
  );
}
