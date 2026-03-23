import React, { useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Star } from 'lucide-react-native';
import { neonColors } from '@/constants/colors';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { Product3D } from '@/components/3d/Product3D';
import { useAuth } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';
import { PixelIcon } from '@/components/pixel/PixelLogo';
import { useRouter } from 'expo-router';

const { width } = require('react-native').Dimensions.get('window');

interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  type3d: 'cube' | 'sphere' | 'pyramid';
  color3d: string;
}

export default function ProductsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { products, isLoading } = useProducts(user?.id);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    if (!user) router.replace('/auth/login');
  }, [user]);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  if (!user) return null;

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const productItems: ProductItem[] = products.map((p, i) => ({
    ...p,
    rating: 4 + Math.random(),
    type3d: (['cube', 'sphere', 'pyramid'] as const)[i % 3],
    color3d: [neonColors.primary, neonColors.secondary, neonColors.purple][i % 3],
  }));

  const renderItem = ({ item, index }: { item: ProductItem; index: number }) => (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [50 * (index + 1), 0] }) }],
      }}
    >
      <NeonCard style={styles.card} glowColor={item.color3d}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <View style={styles.categoryRow}>
            <PixelIcon icon="plant" size={16} color={item.color3d} />
            <Text style={[styles.productCategory, { color: item.color3d }]}>{item.description}</Text>
          </View>
          <View style={styles.ratingRow}>
            <Star size={12} color={neonColors.warning} fill={neonColors.warning} />
            <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
          </View>
          <TouchableOpacity style={styles.favoriteButton} onPress={() => toggleFavorite(item.id)}>
            <Heart size={20} color={favorites.includes(item.id) ? neonColors.danger : neonColors.text.secondary} fill={favorites.includes(item.id) ? neonColors.danger : 'transparent'} />
          </TouchableOpacity>
          <NeonButton title="View 3D" onPress={() => {}} variant="primary" size="medium" />
        </View>
        <View style={styles.preview3D}>
          <Product3D type={item.type3d} color={item.color3d} size={1.2} />
        </View>
      </NeonCard>
    </Animated.View>
  );

  return (
    <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <FlatList
          data={productItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.row}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, padding: 12 },
  list: { paddingBottom: 24 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  card: { width: (width - 36) / 2, padding: 12 },
  productInfo: { marginBottom: 8 },
  productName: { fontSize: 16, fontWeight: 'bold', color: neonColors.text.primary },
  categoryRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  productCategory: { fontSize: 12 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  ratingText: { marginLeft: 4, color: neonColors.text.secondary, fontSize: 12 },
  favoriteButton: { position: 'absolute', top: 8, right: 8 },
  preview3D: { width: '100%', height: 140, justifyContent: 'center', alignItems: 'center' },
});