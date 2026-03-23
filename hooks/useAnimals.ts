import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Animal } from '@/types';

const ANIMALS_KEY = 'animals';

export function useAnimals(userId: string | undefined) {
  const queryClient = useQueryClient();

  const animalsQuery = useQuery({
    queryKey: [ANIMALS_KEY, userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from('animals')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Animal[];
    },
    enabled: !!userId,
  });

  const createAnimal = useMutation({
    mutationFn: async (animal: Omit<Animal, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('animals')
        .insert(animal)
        .select()
        .single();
      
      if (error) throw error;
      return data as Animal;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ANIMALS_KEY, userId] });
    },
  });

  const updateAnimal = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Animal> & { id: string }) => {
      const { data, error } = await supabase
        .from('animals')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data as Animal;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ANIMALS_KEY, userId] });
    },
  });

  const deleteAnimal = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('animals')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [ANIMALS_KEY, userId] });
    },
  });

  return {
    animals: animalsQuery.data ?? [],
    isLoading: animalsQuery.isLoading,
    createAnimal,
    updateAnimal,
    deleteAnimal,
  };
}