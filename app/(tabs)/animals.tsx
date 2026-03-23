 import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Modal, Animated, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { X } from 'lucide-react-native';
import { neonColors } from '@/constants/colors';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonInput } from '@/components/ui/NeonInput';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useAuth } from '@/hooks/useAuth';
import { useAnimals } from '@/hooks/useAnimals';
import { Animal3D } from '@/components/3d/Animal3D';
import { PixelLogo, PixelIcon, FloatingPixels } from '@/components/pixel/PixelLogo';
import type { Animal } from '@/types';
import { useRouter } from 'expo-router';

const HEALTH_OPTIONS = ['excellent', 'good', 'fair', 'poor'] as const;

// 3D Animal Types
const ANIMAL_3D_TYPES: Record<string, 'cow' | 'chicken' | 'pig' | 'sheep'> = {
  cow: 'cow',
  chicken: 'chicken',
  pig: 'pig',
  sheep: 'sheep',
  cattle: 'cow',
  hen: 'chicken',
  hog: 'pig',
  lamb: 'sheep',
};

export default function AnimalsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { animals, isLoading, createAnimal, updateAnimal, deleteAnimal } = useAnimals(user?.id);
  const [modalVisible, setModalVisible] = useState(false);
  const [preview3D, setPreview3D] = useState<Animal | null>(null);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    health_status: 'good' as Animal['health_status'],
    notes: '',
    image_url: '',
  });

  // ✅ Navigate to login safely
  useEffect(() => {
    if (!user) {
      router.replace('/auth/login');
    }
  }, [user, router]);

  if (!user) {
    return null; // render فارغ إذا المستخدم غير موجود
  }

  const resetForm = () => {
    setFormData({
      name: '',
      species: '',
      breed: '',
      age: '',
      health_status: 'good',
      notes: '',
      image_url: '',
    });
    setEditingAnimal(null);
  };

  const handleOpenModal = (animal?: Animal) => {
    if (animal) {
      setEditingAnimal(animal);
      setFormData({
        name: animal.name,
        species: animal.species,
        breed: animal.breed,
        age: animal.age.toString(),
        health_status: animal.health_status,
        notes: animal.notes,
        image_url: animal.image_url || '',
      });
    } else {
      resetForm();
    }
    setModalVisible(true);
  };

  const handleSave = () => {
    const animalData = {
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      age: parseInt(formData.age) || 0,
      health_status: formData.health_status,
      notes: formData.notes,
      image_url: formData.image_url || null,
      user_id: user.id,
    };

    if (editingAnimal) {
      updateAnimal.mutate({ id: editingAnimal.id, ...animalData });
    } else {
      createAnimal.mutate(animalData);
    }
    setModalVisible(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    deleteAnimal.mutate(id);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setFormData({ ...formData, image_url: result.assets[0].uri });
    }
  };

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return neonColors.success;
      case 'good':
        return neonColors.info;
      case 'fair':
        return neonColors.warning;
      case 'poor':
        return neonColors.danger;
      default:
        return neonColors.text.secondary;
    }
  };
   const get3DAnimalType = (species: string): 'cow' | 'chicken' | 'pig' | 'sheep' => {
    const normalized = species.toLowerCase();
    return ANIMAL_3D_TYPES[normalized] || 'cow';
  };

  const renderAnimal = ({ item }: { item: Animal }) => {
    const animal3DType = get3DAnimalType(item.species);

    return (
      <Animated.View style={{ opacity: 1, transform: [{ scale: 1 }] }}>
        <NeonCard style={styles.animalCard} glowColor={getHealthColor(item.health_status)}>
          <TouchableOpacity onPress={() => setPreview3D(item)}>
            <View style={styles.animal3DContainer}>
              <Animal3D type={animal3DType} />
              <View style={styles.view3DOverlay}>
                <Text style={styles.view3DText}>Tap to view 3D</Text>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.animalInfo}>
            <View style={styles.animalHeader}>
              <View>
                <Text style={styles.animalName}>{item.name}</Text>
                <Text style={styles.animalBreed}>
                  {item.breed} {item.species}
                </Text>
              </View>
              <View style={[styles.healthBadge, { backgroundColor: getHealthColor(item.health_status) }]}>
                <PixelIcon icon={item.health_status === 'excellent' ? 'harvest' : 'plant'} size={16} color={neonColors.darker} />
                <Text style={styles.healthText}>{item.health_status}</Text>
              </View>
            </View>

            <View style={styles.animalDetails}>
              <View style={styles.detailRow}>
                <PixelIcon icon="seed" size={16} color={neonColors.text.secondary} />
                <Text style={styles.detailLabel}>Age:</Text>
                <Text style={styles.detailValue}>{item.age} years</Text>
              </View>
              {item.notes ? (
                <View style={styles.detailRow}>
                  <Text style={styles.notesLabel}>Notes:</Text>
                  <Text style={styles.notesValue}>{item.notes}</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.actions}>
              <NeonButton title="Edit" onPress={() => handleOpenModal(item)} variant="purple" size="small" style={styles.actionButton} />
              <NeonButton title="Delete" onPress={() => handleDelete(item.id)} variant="danger" size="small" style={styles.actionButton} />
            </View>
          </View>
        </NeonCard>
      </Animated.View>
    );
  };

  if (isLoading) {
    return (
      <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
        <LoadingSpinner />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
      <FloatingPixels count={6} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <PixelLogo size={40} />
            <Text style={styles.title}>Animals</Text>
          </View>
          <NeonButton title="Add Animal" onPress={() => handleOpenModal()} variant="secondary" size="small" />
        </View>

        <FlatList data={animals} renderItem={renderAnimal} keyExtractor={(item) => item.id} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />

        {/* 3D Preview Modal */}
        <Modal animationType="slide" transparent visible={preview3D !== null} onRequestClose={() => setPreview3D(null)}>
          <View style={styles.modalOverlay}>
            <LinearGradient colors={neonColors.gradient.dark} style={styles.modalContent}>
              <TouchableOpacity style={styles.closeButton} onPress={() => setPreview3D(null)}>
                <X size={24} color={neonColors.text.primary} />
[22/03/2026 23:22] شيــثْ: </TouchableOpacity>
              {preview3D && (
                <>
                  <View style={styles.preview3DContainer}>
                    <Animal3D type={get3DAnimalType(preview3D.species)} style={{ width: 300, height: 300 }} />
                  </View>

                  <View style={styles.previewInfo}>
                    <Text style={styles.previewName}>{preview3D.name}</Text>
                    <Text style={styles.previewSpecies}>
                      {preview3D.breed} {preview3D.species}
                    </Text>
                    <View style={styles.previewDetails}>
                      <View style={styles.previewDetail}>
                        <Text style={styles.previewDetailLabel}>Age</Text>
                        <Text style={styles.previewDetailValue}>{preview3D.age} years</Text>
                      </View>
                      <View style={styles.previewDetail}>
                        <Text style={styles.previewDetailLabel}>Health</Text>
                        <Text style={[styles.previewDetailValue, { color: getHealthColor(preview3D.health_status) }]}>
                          {preview3D.health_status}
                        </Text>
                      </View>
                    </View>
                  </View>
                </>
              )}
            </LinearGradient>
          </View>
        </Modal>

        {/* Add/Edit Modal */}
        <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <LinearGradient colors={neonColors.gradient.dark} style={styles.modalContent}>
              {/* ...form + image picker + NeonButtons كما في الكود الأصلي... */}
            </LinearGradient>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

// ✅ Styles كما في كودك الأصلي
const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: neonColors.border },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 28, fontWeight: 'bold', color: neonColors.text.primary },
  list: { padding: 16, gap: 16 },
  animalCard: { marginBottom: 16, overflow: 'hidden' },
  animal3DContainer: { height: 180, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  view3DOverlay: { position: 'absolute', bottom: 8, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  view3DText: { color: neonColors.text.primary, fontSize: 12, fontWeight: '600' },
  animalInfo: { paddingTop: 12 },
  animalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  animalName: { fontSize: 20, fontWeight: 'bold', color: neonColors.text.primary },
  animalBreed: { fontSize: 14, color: neonColors.text.secondary, marginTop: 4 },
  healthBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, gap: 4 },
  healthText: { fontSize: 12, fontWeight: '600', color: neonColors.darker, textTransform: 'capitalize' },
  animalDetails: { marginBottom: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  detailLabel: { fontSize: 14, color: neonColors.text.secondary, width: 40 },
  detailValue: { fontSize: 14, color: neonColors.text.primary, flex: 1 },
  notesLabel: { fontSize: 14, color: neonColors.text.secondary, marginBottom: 4 },
  notesValue: { fontSize: 14, color: neonColors.text.primary },
  actions: { flexDirection: 'row', gap: 8 },
  actionButton: { flex: 1 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '90%', maxHeight: '80%', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: neonColors.border },
  closeButton: { position: 'absolute', top: 16, right: 16, zIndex: 1, width: 40, height: 40, borderRadius: 20, backgroundColor: neonColors.surface, justifyContent: 'center', alignItems: 'center' },
  preview3DContainer: { height: 300, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  previewInfo: { alignItems: 'center' },
  previewName: { fontSize: 28, fontWeight: 'bold', color: neonColors.text.primary, marginBottom: 4 },
  previewSpecies: { fontSize: 16, color: neonColors.text.secondary, marginBottom: 16 },
  previewDetails: { flexDirection: 'row', gap: 32 },
  previewDetail: { alignItems: 'center' },
  previewDetailLabel: { fontSize: 12, color: neonColors.text.muted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  previewDetailValue: { fontSize: 20, fontWeight: 'bold', color: neonColors.text.primary },
});