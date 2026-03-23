import { useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Product, Animal, Sale } from '@/types';

// Real-time hook for products
export function useRealtimeProducts(userId: string | undefined) {
  const queryClient = useQueryClient();

  const handleProductChange = useCallback((payload: { eventType: string; new: Product; old: Product }) => {
    console.log('Product change:', payload.eventType, payload);
    
    // Invalidate and refetch products query
    void queryClient.invalidateQueries({ queryKey: ['products', userId] });
    
    // Also invalidate stats as products affect stats
    void queryClient.invalidateQueries({ queryKey: ['stats', userId] });
  }, [queryClient, userId]);

  useEffect(() => {
    if (!userId) return;

    // Subscribe to products table changes
    const subscription = supabase
      .channel('products-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          handleProductChange(payload as unknown as { eventType: string; new: Product; old: Product });
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(subscription);
    };
  }, [userId, handleProductChange]);
}

// Real-time hook for animals
export function useRealtimeAnimals(userId: string | undefined) {
  const queryClient = useQueryClient();

  const handleAnimalChange = useCallback((payload: { eventType: string; new: Animal; old: Animal }) => {
    console.log('Animal change:', payload.eventType, payload);
    
    // Invalidate and refetch animals query
    void queryClient.invalidateQueries({ queryKey: ['animals', userId] });
    
    // Also invalidate stats
    void queryClient.invalidateQueries({ queryKey: ['stats', userId] });
  }, [queryClient, userId]);

  useEffect(() => {
    if (!userId) return;

    const subscription = supabase
      .channel('animals-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'animals',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          handleAnimalChange(payload as unknown as { eventType: string; new: Animal; old: Animal });
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(subscription);
    };
  }, [userId, handleAnimalChange]);
}

// Real-time hook for sales
export function useRealtimeSales(userId: string | undefined) {
  const queryClient = useQueryClient();

  const handleSaleChange = useCallback((payload: { eventType: string; new: Sale; old: Sale }) => {
    console.log('Sale change:', payload.eventType, payload);
    
    // Invalidate and refetch sales query
    void queryClient.invalidateQueries({ queryKey: ['sales', userId] });
    
    // Also invalidate stats as sales affect revenue
    void queryClient.invalidateQueries({ queryKey: ['stats', userId] });
  }, [queryClient, userId]);

  useEffect(() => {
    if (!userId) return;

    const subscription = supabase
      .channel('sales-channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sales',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          handleSaleChange(payload as unknown as { eventType: string; new: Sale; old: Sale });
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(subscription);
    };
  }, [userId, handleSaleChange]);
}

// Combined real-time hook for all data
export function useRealtime(userId: string | undefined) {
  useRealtimeProducts(userId);
  useRealtimeAnimals(userId);
  useRealtimeSales(userId);
}

export default useRealtime;
