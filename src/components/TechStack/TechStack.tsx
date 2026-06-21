import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

/* Color-coded by the three pillars of the field.
   AI/ML = violet, Cloud = amber, Security = teal (matches the site accent). */
const AI = { bgColor: "#6d28d9", textColor: "#ffffff" };
const CLOUD = { bgColor: "#f59e0b", textColor: "#18181b" };
const SEC = { bgColor: "#0d9488", textColor: "#ffffff" };

export const techItems = [
  // AI / ML / LLM
  { text: "Python", ...AI },
  { text: "PyTorch", ...AI },
  { text: "TensorFlow", ...AI },
  { text: "LLMs", ...AI },
  { text: "RAG", ...AI },
  { text: "LangChain", ...AI },
  { text: "Hugging Face", ...AI },
  { text: "FAISS", ...AI },
  { text: "Pandas", ...AI },
  { text: "NumPy", ...AI },
  // Cloud / DevOps
  { text: "AWS", ...CLOUD },
  { text: "Docker", ...CLOUD },
  { text: "Linux", ...CLOUD },
  { text: "Git", ...CLOUD },
  // Cybersecurity
  { text: "Kali", ...SEC },
  { text: "Nmap", ...SEC },
  { text: "Burp Suite", ...SEC },
  { text: "Metasploit", ...SEC },
  { text: "Wireshark", ...SEC },
  { text: "Forensics", ...SEC },
  { text: "OSINT", ...SEC },
  { text: "Splunk", ...SEC },
  { text: "Pentest", ...SEC },
  { text: "Cryptography", ...SEC },
];

const createTextTexture = (text: string, bg: string, fg: string) => {
  const S = 1024; // high res so letters stay crisp on the sphere
  const canvas = document.createElement("canvas");
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // base color
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    // subtle depth: light top, darker edges
    const grad = ctx.createRadialGradient(
      S / 2,
      S * 0.42,
      S * 0.08,
      S / 2,
      S / 2,
      S * 0.72
    );
    grad.addColorStop(0, "rgba(255,255,255,0.14)");
    grad.addColorStop(1, "rgba(0,0,0,0.20)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const maxWidth = S * 0.66; // keep text on the readable front cap
    const maxHeight = S * 0.5;
    const fontFor = (px: number) =>
      `900 ${px}px "Inter", "Arial Black", Arial, sans-serif`;

    // wrap into lines by measured width for a given font size
    const wrap = (px: number) => {
      ctx.font = fontFor(px);
      const words = text.split(" ");
      const lines: string[] = [];
      let line = "";
      for (const w of words) {
        const test = line ? line + " " + w : w;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    };

    const fits = (px: number, ls: string[]) => {
      ctx.font = fontFor(px);
      const widest = Math.max(...ls.map((l) => ctx.measureText(l).width));
      const totalH = ls.length * px * 1.12;
      return widest <= maxWidth && totalH <= maxHeight;
    };

    // shrink-to-fit
    let fontSize = 300;
    let lines = wrap(fontSize);
    while (fontSize > 60) {
      lines = wrap(fontSize);
      if (fits(fontSize, lines)) break;
      fontSize -= 8;
    }

    ctx.font = fontFor(fontSize);
    ctx.fillStyle = fg;
    // soft shadow keeps letters legible over any base color / highlight
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = fontSize * 0.08;
    ctx.shadowOffsetY = fontSize * 0.03;

    const lineHeight = fontSize * 1.12;
    const startY = S / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, i) => ctx.fillText(line, S / 2, startY + i * lineHeight));
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

const sphereGeometry = new THREE.SphereGeometry(1, 40, 40);

const spheres = techItems.map(() => ({
  scale: [0.75, 1, 0.85, 0.95, 1.1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(10), r(10) - 10, r(10) - 5]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const workElem = document.getElementById("work");
      if (workElem) {
        const threshold = workElem.getBoundingClientRect().top;
        setIsActive(scrollY > threshold);
      }
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // glassy but not mirror-glossy, so highlights don't wash out the text
  const materials = useMemo(() => {
    return techItems.map(
      (tech) =>
        new THREE.MeshPhysicalMaterial({
          map: createTextTexture(tech.text, tech.bgColor, tech.textColor),
          metalness: 0.0,
          roughness: 0.45,
          clearcoat: 0.35,
          clearcoatRoughness: 0.5,
          envMapIntensity: 0.4,
        })
    );
  }, []);

  // re-render the labels once Inter has actually loaded, for crisp type
  useEffect(() => {
    let cancelled = false;
    const fonts = (document as any).fonts;
    if (fonts?.ready) {
      fonts.ready.then(() => {
        if (cancelled) return;
        materials.forEach((m, i) => {
          const tex = createTextTexture(
            techItems[i].text,
            techItems[i].bgColor,
            techItems[i].textColor
          );
          m.map?.dispose();
          m.map = tex;
          m.needsUpdate = true;
        });
      });
    }
    return () => {
      cancelled = true;
    };
  }, [materials]);

  return (
    <div className="techstack" id="skills" style={{ position: "relative", zIndex: 3 }}>
      <h2 style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 0, opacity: 0.15, pointerEvents: "none", fontSize: "clamp(3rem, 10vw, 150px)", textAlign: "center", width: "100%", textTransform: "uppercase", letterSpacing: "5px", color: "white", fontWeight: "900", whiteSpace: "nowrap" }}>
        MY TECHSTACK
      </h2>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => {
          state.gl.toneMappingExposure = 1.2;
          const maxAniso = state.gl.capabilities.getMaxAnisotropy();
          materials.forEach((m) => {
            if (m.map) {
              m.map.anisotropy = maxAniso;
              m.map.needsUpdate = true;
            }
          });
        }}
        className="tech-canvas"
      >
        <ambientLight intensity={1.8} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          intensity={2.5}
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2.5} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={materials[i % materials.length]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#000000" aoRadius={1} intensity={0.2} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;