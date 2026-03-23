import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated, Platform } from 'react-native';
import Svg, { Circle, Ellipse, Rect, Polygon, Path } from 'react-native-svg';

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

// Animated Product Cube using SVG for mobile
function MobileProductCube({ animatedValue, color = '#00f5d4' }: { animatedValue: Animated.Value; color?: string }) {
  const rotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const bob = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -10, 0],
  });

  return (
    <AnimatedSvg width="150" height="150" viewBox="0 0 150 150" style={{ transform: [{ rotate }, { translateY: bob }] }}>
      {/* Front face */}
      <Rect x="45" y="50" width="60" height="60" fill={color} fillOpacity="0.4" stroke={color} strokeWidth="2" />
      {/* Top face */}
      <Polygon points="45,50 75,30 135,30 105,50" fill={color} fillOpacity="0.6" stroke={color} strokeWidth="2" />
      {/* Side face */}
      <Polygon points="105,50 135,30 135,90 105,110" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="2" />
      {/* Neon glow effect */}
      <Rect x="43" y="48" width="64" height="64" fill="none" stroke={color} strokeWidth="1" opacity="0.3" />
    </AnimatedSvg>
  );
}

// Animated Product Sphere using SVG for mobile
function MobileProductSphere({ animatedValue, color = '#ff006e' }: { animatedValue: Animated.Value; color?: string }) {
  const pulse = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.1, 1],
  });

  const rotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <AnimatedSvg width="150" height="150" viewBox="0 0 150 150" style={{ transform: [{ scale: pulse }] }}>
      {/* Outer glow */}
      <Circle cx="75" cy="75" r="50" fill={color} fillOpacity="0.2" />
      {/* Main sphere */}
      <Circle cx="75" cy="75" r="40" fill={color} fillOpacity="0.4" stroke={color} strokeWidth="2" />
      {/* Wireframe lines */}
      <Animated.View style={{ transform: [{ rotate }], transformOrigin: '75px 75px' }}>
        <Ellipse cx="75" cy="75" rx="40" ry="15" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
        <Ellipse cx="75" cy="75" rx="15" ry="40" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
      </Animated.View>
      {/* Highlight */}
      <Circle cx="60" cy="60" r="10" fill="#ffffff" fillOpacity="0.3" />
    </AnimatedSvg>
  );
}

// Animated Product Pyramid using SVG for mobile
function MobileProductPyramid({ animatedValue, color = '#fb5607' }: { animatedValue: Animated.Value; color?: string }) {
  const rotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const bob = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, -8, 0],
  });

  return (
    <AnimatedSvg width="150" height="150" viewBox="0 0 150 150" style={{ transform: [{ rotate }, { translateY: bob }] }}>
      {/* Base */}
      <Polygon points="40,100 110,100 125,85 55,85" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1" />
      {/* Front face */}
      <Polygon points="40,100 75,35 110,100" fill={color} fillOpacity="0.4" stroke={color} strokeWidth="2" />
      {/* Side face */}
      <Polygon points="110,100 75,35 125,85" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="2" />
      {/* Back edge */}
      <Path d="M75 35 L125 85" stroke={color} strokeWidth="1" opacity="0.5" />
      {/* Glow effect */}
      <Polygon points="38,102 75,33 112,102" fill="none" stroke={color} strokeWidth="1" opacity="0.3" />
    </AnimatedSvg>
  );
}

// Web 3D Component (Three.js) - Only used on web
function WebProduct3D({ type = 'cube', color = '#00f5d4', size = 1.5 }: { type?: 'cube' | 'sphere' | 'pyramid'; color?: string; size?: number }) {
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

  function ProductMesh() {
    const meshRef = React.useRef<any>(null);

    useFrame((state: any) => {
      if (meshRef.current) {
        meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
      }
    });

    const geometryType = {
      cube: <boxGeometry args={[size, size, size]} />,
      sphere: <sphereGeometry args={[1, 32, 32]} />,
      pyramid: <coneGeometry args={[0.8, 1.5, 4]} />,
    }[type];

    return (
      <mesh ref={meshRef}>
        {geometryType}
        <meshStandardMaterial color={color} transparent opacity={0.4} emissive={color} emissiveIntensity={0.3} />
      </mesh>
    );
  }

  return (
    <View style={styles.container}>
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} color={color} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ffffff" />
        <ProductMesh />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
      </Canvas>
    </View>
  );
}

interface Product3DProps {
  type?: 'cube' | 'sphere' | 'pyramid';
  color?: string;
  size?: number;
  style?: any;
}

export const Product3D: React.FC<Product3DProps> = ({ 
  type = 'cube', 
  color = '#00f5d4',
  size: _size = 1.5,
  style 
}) => {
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
    const ProductComponent = {
      cube: MobileProductCube,
      sphere: MobileProductSphere,
      pyramid: MobileProductPyramid,
    }[type];

    return (
      <View style={[styles.svgContainer, style]}>
        <ProductComponent animatedValue={animatedValue} color={color} />
      </View>
    );
  }

  // Web can use Three.js
  return <WebProduct3D type={type} color={color} />;
};

const styles = StyleSheet.create({
  container: {
    width: 150,
    height: 150,
    backgroundColor: 'transparent',
  },
  svgContainer: {
    width: 150,
    height: 150,
    backgroundColor: 'rgba(0, 245, 212, 0.05)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 245, 212, 0.2)',
  },
});

export default Product3D;
