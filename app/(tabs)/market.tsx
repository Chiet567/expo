import React, { useState, useEffect, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, StyleSheet, Dimensions, Animated, useColorScheme, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { X, Heart, Star, ShoppingCart } from 'lucide-react-native';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { Product3D } from '@/components/3d/Product3D';
import { neonColors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function MarketScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { user } = useAuth();
  const { products, isLoading } = useProducts(user?.id);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  export default function MarketScreen() {
    const { user } = useAuth();
    
    // ✅ الحل: استخدم useEffect للتحقق من المستخدم
    useEffect(() => {
      if (!user) {
        router.replace('/auth/login');
      }
    }, [user]);
  
   
    if (!user) {
      return null;
    }
  }
  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    setSelectedItem(null);
  };

  const renderProduct = ({ item, index }: { item: any; index: number }) => (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [50 * (index + 1), 0] }) }] }}>
      <NeonCard style={styles.marketCard} glowColor={item.color3d || neonColors.primary}>
        <TouchableOpacity onPress={() => setSelectedItem(item)}>
          <View style={{ alignItems: 'center' }}>
            <Product3D type={item.type3d || 'cube'} color={item.color3d || neonColors.primary} size={1.2} />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productCategory}>{item.category}</Text>
          </View>
          <View style={styles.actions}>
            <NeonButton title="View 3D" onPress={() => setSelectedItem(item)} variant="primary" size="medium" />
            <NeonButton title="Favorite" onPress={() => toggleFavorite(item.id)} variant="secondary" size="medium" />
          </View>
        </TouchableOpacity>
      </NeonCard>
    </Animated.View>
  );

  return (
    <LinearGradient colors={(isDark ? neonColors.gradient.dark : neonColors.gradient.light) as any} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Farm Market</Text>
          <TouchableOpacity>
            <ShoppingCart size={28} color={neonColors.primary} />
            {cartCount > 0 && <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{cartCount}</Text></View>}
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {['All', 'Vegetables', 'Fruits', 'Dairy', 'Meat', 'Grains'].map((cat) => (
            <TouchableOpacity key={cat} style={styles.categoryPill}>
              <Text style={styles.categoryPillText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        <Modal visible={!!selectedItem} transparent animationType="slide" onRequestClose={() => setSelectedItem(null)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedItem(null)}>
                <X size={24} color={neonColors.text.primary} />
              </TouchableOpacity>
              {selectedItem && (
                <>
                  <Product3D type={selectedItem.type3d || 'cube'} color={selectedItem.color3d || neonColors.primary} size={2} />
                  <Text style={styles.modalTitle}>{selectedItem.name}</Text>
                  <Text style={styles.modalCategory}>{selectedItem.category}</Text>
                  <Text style={styles.modalDescription}>{selectedItem.description}</Text>
                  <NeonButton title="Add to Cart" onPress={addToCart} variant="primary" size="large" />
                  <NeonButton title={favorites.includes(selectedItem.id) ? 'Remove Favorite' : 'Add Favorite'} onPress={() => toggleFavorite(selectedItem.id)} variant="secondary" size="large" />
                </>
              )}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, padding: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 28, fontWeight: 'bold', color: neonColors.text.primary },
  cartBadge: { position: 'absolute', top: -6, right: -6, backgroundColor: neonColors.danger, width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  cartBadgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  categoryPill: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: neonColors.surface, borderRadius: 20, marginRight: 8 },
  categoryPillText: { color: neonColors.text.primary, fontWeight: '600' },
  marketCard: { width: (Dimensions.get('window').width - 36) / 2, marginBottom: 12, padding: 12 },
  productName: { fontSize: 16, fontWeight: 'bold', color: neonColors.text.primary, marginTop: 8 },
  productCategory: { fontSize: 12, color: neonColors.text.secondary },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '90%', backgroundColor: neonColors.surface, borderRadius: 20, padding: 20 },
  closeButton: { position: 'absolute', top: 16, right: 16 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: neonColors.text.primary, marginTop: 12 },
  modalCategory: { fontSize: 14, color: neonColors.primary, marginTop: 4 },
  modalDescription: { fontSize: 14, color: neonColors.text.secondary, marginTop: 8 },
});