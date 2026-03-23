import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated, Platform } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

// Cow Component - Animated SVG
function CowSVG({ animatedValue }: { animatedValue: Animated.Value }) {
  const bounce = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -5, 0],
  });

  const tailWag = animatedValue.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['0deg', '10deg', '0deg', '-10deg', '0deg'],
  });

  return (
    <AnimatedSvg width="160" height="160" viewBox="0 0 160 160" style={{ transform: [{ translateY: bounce }] }}>
      {/* Body */}
      <Ellipse cx="80" cy="85" rx="45" ry="30" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
      {/* Spots */}
      <Ellipse cx="65" cy="80" rx="12" ry="8" fill="#1a1a1a" />
      <Ellipse cx="95" cy="90" rx="10" ry="6" fill="#1a1a1a" />
      {/* Head */}
      <Ellipse cx="125" cy="70" rx="22" ry="18" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
      {/* Nose */}
      <Ellipse cx="140" cy="75" rx="8" ry="6" fill="#ffb6c1" />
      {/* Eyes */}
      <Circle cx="132" cy="65" r="3" fill="#1a1a1a" />
      {/* Ears */}
      <Ellipse cx="115" cy="55" rx="8" ry="4" fill="#ffffff" transform="rotate(-20 115 55)" />
      <Ellipse cx="115" cy="85" rx="8" ry="4" fill="#ffffff" transform="rotate(20 115 85)" />
      {/* Horns */}
      <Path d="M115 50 Q110 40 105 45" stroke="#c0c0c0" strokeWidth="3" fill="none" />
      <Path d="M115 90 Q110 100 105 95" stroke="#c0c0c0" strokeWidth="3" fill="none" />
      {/* Legs */}
      <Rect x="50" y="105" width="8" height="25" rx="2" fill="#ffffff" stroke="#e0e0e0" />
      <Rect x="70" y="105" width="8" height="25" rx="2" fill="#ffffff" stroke="#e0e0e0" />
      <Rect x="90" y="105" width="8" height="25" rx="2" fill="#ffffff" stroke="#e0e0e0" />
      <Rect x="105" y="105" width="8" height="25" rx="2" fill="#ffffff" stroke="#e0e0e0" />
      {/* Tail */}
      <Animated.View style={{ transform: [{ rotate: tailWag }], transformOrigin: '35px 75px' }}>
        <Path d="M35 75 Q25 70 20 80" stroke="#ffffff" strokeWidth="4" fill="none" />
        <Circle cx="18" cy="82" r="5" fill="#1a1a1a" />
      </Animated.View>
    </AnimatedSvg>
  );
}

// Chicken Component - Animated SVG
function ChickenSVG({ animatedValue }: { animatedValue: Animated.Value }) {
  const rotate = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['-5deg', '5deg', '-5deg'],
  });

  const bob = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -3, 0],
  });

  return (
    <AnimatedSvg width="160" height="160" viewBox="0 0 160 160" style={{ transform: [{ rotate }, { translateY: bob }] }}>
      {/* Body */}
      <Ellipse cx="80" cy="90" rx="35" ry="28" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
      {/* Head */}
      <Circle cx="105" cy="65" r="18" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
      {/* Beak */}
      <Path d="M118 62 L128 65 L118 68 Z" fill="#ffa500" />
      {/* Comb */}
      <Path d="M100 48 Q105 40 110 48 Q115 40 120 48" stroke="#ff0000" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Eye */}
      <Circle cx="110" cy="62" r="3" fill="#1a1a1a" />
      {/* Wattle */}
      <Ellipse cx="115" cy="75" rx="5" ry="7" fill="#ff0000" />
      {/* Wing */}
      <Ellipse cx="75" cy="90" rx="15" ry="10" fill="#f5f5f5" />
      {/* Tail */}
      <Path d="M50 75 Q35 60 40 50 Q45 60 50 70" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
      <Path d="M52 80 Q38 70 42 58" fill="#ffffff" stroke="#e0e0e0" strokeWidth="2" />
      {/* Legs */}
      <Path d="M70 115 L70 130" stroke="#ffa500" strokeWidth="3" />
      <Path d="M85 115 L85 130" stroke="#ffa500" strokeWidth="3" />
      <Path d="M65 130 L75 130" stroke="#ffa500" strokeWidth="3" />
      <Path d="M80 130 L90 130" stroke="#ffa500" strokeWidth="3" />
    </AnimatedSvg>
  );
}

// Pig Component - Animated SVG
function PigSVG({ animatedValue }: { animatedValue: Animated.Value }) {
  const bounce = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -4, 0],
  });

  const tailWag = animatedValue.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['0deg', '15deg', '0deg', '-15deg', '0deg'],
  });

  return (
    <AnimatedSvg width="160" height="160" viewBox="0 0 160 160" style={{ transform: [{ translateY: bounce }] }}>
      {/* Body */}
      <Ellipse cx="75" cy="85" rx="45" ry="32" fill="#ffb6c1" stroke="#ff99aa" strokeWidth="2" />
      {/* Head */}
      <Ellipse cx="115" cy="75" rx="25" ry="22" fill="#ffb6c1" stroke="#ff99aa" strokeWidth="2" />
      {/* Snout */}
      <Ellipse cx="135" cy="78" rx="10" ry="8" fill="#ff69b4" />
      {/* Nostrils */}
      <Circle cx="132" cy="78" r="2" fill="#8b008b" />
      <Circle cx="138" cy="78" r="2" fill="#8b008b" />
      {/* Eyes */}
      <Circle cx="122" cy="68" r="3" fill="#1a1a1a" />
      <Circle cx="110" cy="70" r="3" fill="#1a1a1a" />
      {/* Ears */}
      <Path d="M100 55 L95 45 L105 52" fill="#ffb6c1" stroke="#ff99aa" strokeWidth="2" />
      <Path d="M95 95 L90 105 L100 98" fill="#ffb6c1" stroke="#ff99aa" strokeWidth="2" />
      {/* Legs */}
      <Rect x="50" y="110" width="8" height="20" rx="3" fill="#ffb6c1" />
      <Rect x="70" y="110" width="8" height="20" rx="3" fill="#ffb6c1" />
      <Rect x="85" y="110" width="8" height="20" rx="3" fill="#ffb6c1" />
      <Rect x="100" y="110" width="8" height="20" rx="3" fill="#ffb6c1" />
      {/* Tail - curly */}
      <Animated.View style={{ transform: [{ rotate: tailWag }], transformOrigin: '30px 80px' }}>
        <Path d="M30 80 Q20 75 22 85 Q24 95 18 90" stroke="#ffb6c1" strokeWidth="3" fill="none" />
      </Animated.View>
    </AnimatedSvg>
  );
}

// Sheep Component - Animated SVG
function SheepSVG({ animatedValue }: { animatedValue: Animated.Value }) {
  const rotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['-3deg', '3deg'],
  });

  return (
    <AnimatedSvg width="160" height="160" viewBox="0 0 160 160" style={{ transform: [{ rotate }] }}>
      {/* Fluffy body - multiple circles */}
      <Circle cx="60" cy="80" r="20" fill="#f5f5dc" stroke="#e8e8d0" strokeWidth="1" />
      <Circle cx="85" cy="70" r="22" fill="#f5f5dc" stroke="#e8e8d0" strokeWidth="1" />
      <Circle cx="85" cy="95" r="22" fill="#f5f5dc" stroke="#e8e8d0" strokeWidth="1" />
      <Circle cx="110" cy="80" r="20" fill="#f5f5dc" stroke="#e8e8d0" strokeWidth="1" />
      <Circle cx="75" cy="85" r="18" fill="#f5f5dc" />
      <Circle cx="95" cy="85" r="18" fill="#f5f5dc" />
      {/* Head */}
      <Ellipse cx="125" cy="75" rx="15" ry="18" fill="#1a1a1a" />
      {/* Eyes */}
      <Circle cx="130" cy="72" r="3" fill="#ffffff" />
      <Circle cx="120" cy="74" r="3" fill="#ffffff" />
      {/* Ears */}
      <Ellipse cx="115" cy="60" rx="8" ry="4" fill="#1a1a1a" transform="rotate(-30 115 60)" />
      <Ellipse cx="115" cy="90" rx="8" ry="4" fill="#1a1a1a" transform="rotate(30 115 90)" />
      {/* Legs */}
      <Rect x="55" y="105" width="6" height="25" rx="2" fill="#1a1a1a" />
      <Rect x="75" y="105" width="6" height="25" rx="2" fill="#1a1a1a" />
      <Rect x="95" y="105" width="6" height="25" rx="2" fill="#1a1a1a" />
      <Rect x="110" y="105" width="6" height="25" rx="2" fill="#1a1a1a" />
    </AnimatedSvg>
  );
}

// Web 3D Component (Three.js) - Only used on web
function WebAnimal3D({ type }: { type: 'cow' | 'chicken' | 'pig' | 'sheep' }) {
  // Lazy import Three.js only for web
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
  const { OrbitControls } = ThreeComponents.drei;

  // Simple 3D Animal based on type
  function AnimalMesh() {
    const meshRef = useRef<any>(null);
    
    useFrame((state: any) => {
      if (meshRef.current) {
        meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
        meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      }
    });

    const colorMap = {
      cow: '#ffffff',
      chicken: '#ffffff',
      pig: '#ffb6c1',
      sheep: '#f5f5dc',
    };

    return (
      <mesh ref={meshRef}>
        <boxGeometry args={[1.5, 1, 1]} />
        <meshStandardMaterial color={colorMap[type]} />
      </mesh>
    );
  }

  return (
    <View style={styles.container}>
      <Canvas camera={{ position: [2, 1, 3], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, 3, -5]} intensity={0.5} color="#00f5d4" />
        <AnimalMesh />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </View>
  );
}

// Main Component
interface Animal3DProps {
  type: 'cow' | 'chicken' | 'pig' | 'sheep';
  style?: any;
}

export const Animal3D: React.FC<Animal3DProps> = ({ type, style }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  // Use simple SVG animation for native (more reliable on phones)
  if (Platform.OS !== 'web') {
    const AnimalComponent = {
      cow: CowSVG,
      chicken: ChickenSVG,
      pig: PigSVG,
      sheep: SheepSVG,
    }[type];

    return (
      <View style={[styles.svgContainer, style]}>
        <AnimalComponent animatedValue={animatedValue} />
      </View>
    );
  }

  // Web can use Three.js
  return <WebAnimal3D type={type} />;
};

const styles = StyleSheet.create({
  container: {
    width: 180,
    height: 180,
    backgroundColor: 'transparent',
  },
  svgContainer: {
    width: 180,
    height: 180,
    backgroundColor: 'rgba(0, 245, 212, 0.05)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 245, 212, 0.2)',
  },
});

export default Animal3D;
