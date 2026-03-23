import { Animated, Easing, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// GSAP-like animation utilities
export const animations = {
  // Fade in animation
  fadeIn: (value: Animated.Value, duration = 800, delay = 0) => {
    return Animated.timing(value, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    });
  },

  // Fade out animation
  fadeOut: (value: Animated.Value, duration = 400) => {
    return Animated.timing(value, {
      toValue: 0,
      duration,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    });
  },

  // Slide in from bottom
  slideUp: (value: Animated.Value, _distance = 100, duration = 800, delay = 0) => {
    return Animated.timing(value, {
      toValue: 0,
      duration,
      delay,
      easing: Easing.out(Easing.back(1.2)),
      useNativeDriver: true,
    });
  },

  // Slide in from left
  slideInLeft: (value: Animated.Value, duration = 600, delay = 0) => {
    return Animated.timing(value, {
      toValue: 0,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
  },

  // Scale animation
  scale: (value: Animated.Value, toValue = 1, duration = 400, delay = 0) => {
    return Animated.timing(value, {
      toValue,
      duration,
      delay,
      easing: Easing.out(Easing.back(1.5)),
      useNativeDriver: true,
    });
  },

  // Pulse animation (continuous)
  pulse: (value: Animated.Value, min = 0.9, max = 1.1, duration = 1000) => {
    return Animated.loop(
      Animated.sequence([
        Animated.timing(value, {
          toValue: max,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: min,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
  },

  // Shake animation
  shake: (value: Animated.Value, intensity = 10) => {
    return Animated.sequence([
      Animated.timing(value, { toValue: -intensity, duration: 50, useNativeDriver: true }),
      Animated.timing(value, { toValue: intensity, duration: 50, useNativeDriver: true }),
      Animated.timing(value, { toValue: -intensity, duration: 50, useNativeDriver: true }),
      Animated.timing(value, { toValue: intensity, duration: 50, useNativeDriver: true }),
      Animated.timing(value, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]);
  },

  // Bounce animation
  bounce: (value: Animated.Value, _height = 50, _duration = 1000) => {
    return Animated.spring(value, {
      toValue: 0,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    });
  },

  // Neon glow pulse
  glow: (value: Animated.Value, duration = 1500) => {
    return Animated.loop(
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(value, {
          toValue: 0.3,
          duration: duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
  },

  // Stagger children animation
  stagger: (values: Animated.Value[], staggerDelay = 100, duration = 400) => {
    return Animated.stagger(staggerDelay, 
      values.map(v => 
        Animated.timing(v, {
          toValue: 1,
          duration,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        })
      )
    );
  },

  // Rotate animation
  rotate: (value: Animated.Value, toValue = 1, duration = 1000) => {
    return Animated.timing(value, {
      toValue,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    });
  },

  // Parallax scroll effect
  parallax: (scrollY: Animated.Value, inputRange: number[], outputRange: number[]) => {
    return scrollY.interpolate({
      inputRange,
      outputRange,
      extrapolate: 'clamp',
    });
  },
};

// Create animation values helper
export const createAnimationValues = (count: number): Animated.Value[] => {
  return Array.from({ length: count }, () => new Animated.Value(0));
};

// Hook for scroll animation
export const useScrollAnimation = () => {
  const scrollY = new Animated.Value(0);

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true }
  );

  return { scrollY, handleScroll };
};

// Page transition animations
export const pageTransitions = {
  // Slide from right
  slideFromRight: {
    initial: { transform: [{ translateX: width }] },
    animate: { transform: [{ translateX: 0 }] },
    exit: { transform: [{ translateX: -width }] },
  },
  
  // Fade in
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  
  // Scale up
  scale: {
    initial: { transform: [{ scale: 0.9 }], opacity: 0 },
    animate: { transform: [{ scale: 1 }], opacity: 1 },
    exit: { transform: [{ scale: 0.9 }], opacity: 0 },
  },
};

// Card hover animation (web-like effect for mobile)
export const cardHover = (scaleValue: Animated.Value, glowValue: Animated.Value) => {
  return {
    onPressIn: () => {
      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 0.98,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(glowValue, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    },
    onPressOut: () => {
      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(glowValue, {
          toValue: 0.3,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    },
  };
};

// Loading animation
export const useLoadingAnimation = () => {
  const rotation = new Animated.Value(0);
  const opacity = new Animated.Value(0.5);

  Animated.loop(
    Animated.parallel([
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.5,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ])
  ).start();

  const rotateInterpolate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return { rotation: rotateInterpolate, opacity };
};

// Progress bar animation
export const animateProgress = (value: Animated.Value, toValue: number, duration = 1000) => {
  return Animated.timing(value, {
    toValue,
    duration,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  });
};

// Typewriter text animation
export const typewriter = (value: Animated.Value, text: string, speed = 50) => {
  const chars = text.split('');
  const animations = chars.map((_, i) =>
    Animated.timing(value, {
      toValue: i + 1,
      duration: speed,
      useNativeDriver: true,
    })
  );
  return Animated.sequence(animations);
};

// Neon flicker effect
export const neonFlicker = (value: Animated.Value) => {
  const flickerSequence = [
    { toValue: 1, duration: 100 },
    { toValue: 0.3, duration: 50 },
    { toValue: 1, duration: 100 },
    { toValue: 0.5, duration: 50 },
    { toValue: 1, duration: 200 },
    { toValue: 0.8, duration: 100 },
    { toValue: 1, duration: 100 },
  ];

  return Animated.loop(
    Animated.sequence(
      flickerSequence.map(({ toValue, duration }) =>
        Animated.timing(value, {
          toValue,
          duration,
          useNativeDriver: true,
        })
      )
    )
  );
};

// Number counter animation
export const countUp = (value: Animated.Value, toValue: number, duration = 1000) => {
  return Animated.timing(value, {
    toValue,
    duration,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  });
};

// Wave animation for multiple items
export const wave = (values: Animated.Value[], waveDelay = 100) => {
  return Animated.stagger(
    waveDelay,
    values.map((v) =>
      Animated.sequence([
        Animated.timing(v, {
          toValue: -10,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(v, {
          toValue: 0,
          duration: 200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    )
  );
};

// Magnetic button effect
export const magneticEffect = (translateX: Animated.Value, translateY: Animated.Value, x: number, y: number) => {
  return Animated.parallel([
    Animated.spring(translateX, {
      toValue: x * 0.3,
      friction: 5,
      useNativeDriver: true,
    }),
    Animated.spring(translateY, {
      toValue: y * 0.3,
      friction: 5,
      useNativeDriver: true,
    }),
  ]);
};

// Ripple effect for buttons
export const ripple = (scale: Animated.Value, opacity: Animated.Value) => {
  return Animated.sequence([
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 0,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0.3,
        duration: 0,
        useNativeDriver: true,
      }),
    ]),
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 2,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]),
  ]);
};

export default animations;
