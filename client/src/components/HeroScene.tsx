import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Box, Torus, Icosahedron } from '@react-three/drei';
import { useRef, Suspense, useState, useEffect } from 'react';
import { Mesh, Vector2, Vector3 } from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './ui/button';
import { Github, Mail, Linkedin } from 'lucide-react';

function Avatar3D({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const groupRef = useRef<any>(null);
  const headRef = useRef<Mesh>(null);
  const leftEyeRef = useRef<Mesh>(null);
  const rightEyeRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const targetRotationX = mousePosition.y * 0.3;
      const targetRotationY = mousePosition.x * 0.5;
      
      groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.05;

      const breathe = Math.sin(state.clock.elapsedTime * 2) * 0.02;
      groupRef.current.position.y = breathe;
    }

    if (leftEyeRef.current && rightEyeRef.current) {
      const eyeTargetX = mousePosition.x * 0.15;
      const eyeTargetY = mousePosition.y * 0.1;
      
      leftEyeRef.current.position.x = -0.25 + eyeTargetX;
      leftEyeRef.current.position.y = 0.15 + eyeTargetY;
      rightEyeRef.current.position.x = 0.25 + eyeTargetX;
      rightEyeRef.current.position.y = 0.15 + eyeTargetY;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <mesh ref={headRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.4} />
      </mesh>

      <mesh position={[0, -1.3, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 0.8, 32]} />
        <meshStandardMaterial color="#16213e" metalness={0.4} roughness={0.3} />
      </mesh>

      <mesh position={[0, -2.2, 0]}>
        <capsuleGeometry args={[0.7, 1.2, 16, 32]} />
        <meshStandardMaterial color="#0f3460" metalness={0.5} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.35, 0.85]}>
        <boxGeometry args={[0.5, 0.12, 0.1]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.5} />
      </mesh>

      <mesh ref={leftEyeRef} position={[-0.25, 0.15, 0.9]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.25, 0.15, 0.9]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} />
      </mesh>

      <Float speed={3} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[-1.8, 0.5, -0.5]}>
          <torusGeometry args={[0.3, 0.1, 16, 100]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.5} wireframe />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[1.8, -0.3, -0.3]}>
          <octahedronGeometry args={[0.25]} />
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.5} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingParticles() {
  const particles = useRef<any>(null);
  
  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y = state.clock.elapsedTime * 0.05;
      particles.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  const particlePositions = Array.from({ length: 50 }, () => [
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 20,
    (Math.random() - 0.5) * 20,
  ]);

  return (
    <group ref={particles}>
      {particlePositions.map((pos, i) => (
        <Float key={i} speed={1 + Math.random()} rotationIntensity={0.5} floatIntensity={1}>
          <mesh position={pos as [number, number, number]}>
            <sphereGeometry args={[0.03 + Math.random() * 0.05, 8, 8]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? "#06b6d4" : "#a855f7"} 
              emissive={i % 2 === 0 ? "#06b6d4" : "#a855f7"}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function FloatingGeometry() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={2} floatIntensity={2} position={[-5, 3, -3]}>
        <Icosahedron args={[0.8]}>
          <meshStandardMaterial color="#06b6d4" wireframe opacity={0.6} transparent />
        </Icosahedron>
      </Float>
      
      <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.5} position={[5, -2, -4]}>
        <Box args={[1, 1, 1]}>
          <meshStandardMaterial color="#a855f7" wireframe opacity={0.5} transparent />
        </Box>
      </Float>
      
      <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[-4, -3, -2]}>
        <Torus args={[0.6, 0.2, 16, 100]}>
          <meshStandardMaterial color="#c026d3" wireframe opacity={0.6} transparent />
        </Torus>
      </Float>
      
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.8} position={[4, 2, -3]}>
        <mesh>
          <dodecahedronGeometry args={[0.6]} />
          <meshStandardMaterial color="#22d3ee" wireframe opacity={0.5} transparent />
        </mesh>
      </Float>
    </>
  );
}

function Scene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const { camera } = useThree();
  
  useFrame(() => {
    camera.position.x += (mousePosition.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (mousePosition.y * 0.3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} color="#a855f7" intensity={0.8} />
      <pointLight position={[0, 5, 5]} color="#06b6d4" intensity={0.6} />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} color="#06b6d4" />
      
      <Avatar3D mousePosition={mousePosition} />
      <FloatingGeometry />
      <FloatingParticles />
    </>
  );
}

export default function HeroScene() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden" ref={containerRef}>
      <motion.div className="absolute inset-0" style={{ scale, opacity, y }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <Suspense fallback={null}>
            <Scene mousePosition={mousePosition} />
          </Suspense>
        </Canvas>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-mono font-bold glow-text">
              Sivakarthik B
            </h1>
          </motion.div>
          
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            AI-Enabled Full Stack Developer | B.Tech CSE @ Amrita Vishwa Vidyapeetham | 
            Passionate About ML, Problem-Solving & Building Impactful Tech
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('#projects')}
              data-testid="button-view-projects"
              className="neon-border text-lg px-8"
            >
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#contact')}
              data-testid="button-contact"
              className="glass-morphism text-lg px-8"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </motion.div>

          <motion.div
            className="flex gap-4 justify-center mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <Button variant="ghost" size="icon" asChild data-testid="link-github">
              <a href="https://github.com/sivakarthik-sk" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild data-testid="link-linkedin">
              <a href="https://www.linkedin.com/in/sivakarthik-baskar-068516329" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-7 h-12 border-2 border-primary rounded-full flex justify-center p-2">
          <motion.div 
            className="w-1.5 h-3 bg-primary rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
