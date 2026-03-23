import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated, Platform, Dimensions } from 'react-native';
import Svg, { Circle, Ellipse, Rect, Polygon } from 'react-native-svg';

const { width, height } = Dimensions.get('window');
// AnimatedSvg component for future use

// Animated Farm Scene using SVG for mobile
function MobileFarmScene({ animatedValue }: { animatedValue: Animated.Value }) {
  const landRotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '2deg'],
  });

  const barnBob = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -3, 0],
  });

  const crop1Bob = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -5, 0],
  });

  const crop2Bob = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -4, 0],
  });

  // Silo rotation animation placeholder

  const particleY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const particleOpacity = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.8, 0.3],
  });

  return (
    <View style={styles.mobileContainer}>
      <Svg width={width} height={height * 0.4} viewBox={`0 0 ${width} ${height * 0.4}`}>
        {/* Background gradient simulation */}
        <Rect x="0" y="0" width={width} height={height * 0.4} fill="#0a0a1a" />
        
        {/* Stars */}
        <Circle cx="30" cy="30" r="1.5" fill="#ffffff" opacity="0.8" />
        <Circle cx="80" cy="50" r="1" fill="#ffffff" opacity="0.6" />
        <Circle cx="150" cy="25" r="1.5" fill="#ffffff" opacity="0.7" />
        <Circle cx="220" cy="40" r="1" fill="#ffffff" opacity="0.5" />
        <Circle cx="300" cy="35" r="1.5" fill="#ffffff" opacity="0.8" />
        <Circle cx="350" cy="20" r="1" fill="#ffffff" opacity="0.6" />
        
        {/* Ground/Farmland */}
        <Animated.View style={{ transform: [{ rotate: landRotate }] }}>
          <Ellipse cx={width / 2} cy={height * 0.35} rx={width * 0.45} ry={60} fill="#2d5016" />
          <Ellipse cx={width / 2} cy={height * 0.35} rx={width * 0.4} ry={50} fill="#3d6b1f" />
        </Animated.View>

        {/* Animated Crops */}
        <Animated.View style={{ transform: [{ translateY: crop1Bob }] }}>
          <Polygon points={`${width * 0.25},${height * 0.32} ${width * 0.27},${height * 0.22} ${width * 0.29},${height * 0.32}`} fill="#00f5d4" />
          <Polygon points={`${width * 0.35},${height * 0.33} ${width * 0.37},${height * 0.23} ${width * 0.39},${height * 0.33}`} fill="#06ffa5" />
          <Polygon points={`${width * 0.45},${height * 0.31} ${width * 0.47},${height * 0.21} ${width * 0.49},${height * 0.31}`} fill="#ffbe0b" />
        </Animated.View>

        <Animated.View style={{ transform: [{ translateY: crop2Bob }] }}>
          <Polygon points={`${width * 0.55},${height * 0.33} ${width * 0.57},${height * 0.23} ${width * 0.59},${height * 0.33}`} fill="#fb5607" />
          <Polygon points={`${width * 0.65},${height * 0.32} ${width * 0.67},${height * 0.22} ${width * 0.69},${height * 0.32}`} fill="#ff006e" />
          <Polygon points={`${width * 0.75},${height * 0.34} ${width * 0.77},${height * 0.24} ${width * 0.79},${height * 0.34}`} fill="#00f5d4" />
        </Animated.View>

        {/* Silo */}
        <Animated.View style={{ transform: [{ translateY: barnBob }] }}>
          <Rect x={width * 0.15} y={height * 0.15} width="40" height="80" rx="5" fill="#c0c0c0" stroke="#a0a0a0" strokeWidth="2" />
          <Ellipse cx={width * 0.15 + 20} cy={height * 0.15} rx="20" ry="8" fill="#d0d0d0" stroke="#a0a0a0" strokeWidth="2" />
        </Animated.View>

        {/* Barn */}
        <Animated.View style={{ transform: [{ translateY: barnBob }] }}>
          <Rect x={width * 0.65} y={height * 0.18} width="60" height="50" fill="#8b0000" stroke="#5a0000" strokeWidth="2" />
          <Polygon points={`${width * 0.65},${height * 0.18} ${width * 0.65 + 30},${height * 0.08} ${width * 0.65 + 60},${height * 0.18}`} fill="#4a0000" />
          <Rect x={width * 0.72} y={height * 0.25} width="20" height="30" rx="2" fill="#2d1810" />
        </Animated.View>

        {/* Floating particles */}
        <Animated.View style={{ transform: [{ translateY: particleY }], opacity: particleOpacity }}>
          <Circle cx="50" cy="80" r="2" fill="#00f5d4" />
          <Circle cx="150" cy="120" r="2" fill="#ff006e" />
          <Circle cx="250" cy="60" r="2" fill="#00f5d4" />
          <Circle cx="320" cy="100" r="2" fill="#ff006e" />
        </Animated.View>
      </Svg>
    </View>
  );
}

// Web 3D Component (Three.js) - Only used on web
function WebFarmScene() {
  const [ThreeComponents, setThreeComponents] = React.useState<any>(null);

  useEffect(() => {
    if (Platform.OS === 'web') {
      void Promise.all([
        import('@react-three/fiber'),
        import('@react-three/drei'),
        import('three'),
      ]).then(([fiber, drei, _THREE]) => {
        setThreeComponents({ fiber, drei, THREE: _THREE });
      });
    }
  }, []);

  if (!ThreeComponents) {
    return <View style={[styles.container, { backgroundColor: '#1a1a2e' }]} />;
  }

  const { Canvas, useFrame } = ThreeComponents.fiber;
  const { OrbitControls, Stars } = ThreeComponents.drei;

  function Scene() {
    const landRef = React.useRef<any>(null);
    const cropRef = React.useRef<any>(null);
    const barnRef = React.useRef<any>(null);

    useFrame((state: any) => {
      if (landRef.current) {
        landRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
      }
      if (cropRef.current) {
        cropRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
      }
      if (barnRef.current) {
        barnRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
      }
    });

    return (
      <>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f5d4" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff006e" />
        <directionalLight position={[0, 10, 5]} intensity={0.8} />
        
        <Stars radius={50} depth={50} count={500} factor={4} saturation={0.8} fade speed={1} />
        
        {/* Farm Land */}
        <mesh ref={landRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -1, 0]}>
          <planeGeometry args={[10, 10, 20, 20]} />
          <meshStandardMaterial color="#2d5016" roughness={0.8} metalness={0.2} />
        </mesh>

        {/* Crops */}
        <mesh ref={cropRef} position={[-1, 0, 0.5]}>
          <coneGeometry args={[0.15, 0.6, 8]} />
          <meshStandardMaterial color="#00f5d4" emissive="#00f5d4" emissiveIntensity={0.3} />
        </mesh>

        {/* Barn */}
        <group ref={barnRef} position={[2, -0.5, -1]}>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[1.2, 1, 1]} />
            <meshStandardMaterial color="#8b0000" />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <coneGeometry args={[1, 0.6, 4]} />
            <meshStandardMaterial color="#4a0000" />
          </mesh>
        </group>

        {/* Silo */}
        <mesh position={[-2, 0, -1]}>
          <cylinderGeometry args={[0.4, 0.4, 1.5, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.6} roughness={0.3} />
        </mesh>
      </>
    );
  }

  return (
    <View style={styles.container}>
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <Scene />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2} />
      </Canvas>
    </View>
  );
}

interface FarmSceneProps {
  style?: any;
}

export const FarmScene: React.FC<FarmSceneProps> = ({ style: _style }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  // Use simple SVG animation for native (more reliable on phones)
  if (Platform.OS !== 'web') {
    return <MobileFarmScene animatedValue={animatedValue} />;
  }

  // Web can use Three.js
  return <WebFarmScene />;
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height * 0.4,
    backgroundColor: 'transparent',
  },
  mobileContainer: {
    width: width,
    height: height * 0.4,
    backgroundColor: '#0a0a1a',
    overflow: 'hidden',
  },
});

export default FarmScene;
