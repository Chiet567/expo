import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { FarmStats, Sale } from '@/types';

export function useStats(userId: string | undefined) {
  const statsQuery = useQuery({
    queryKey: ['stats', userId],
    queryFn: async () => {
      if (!userId) return null;
      
      const [productsCount, animalsCount, salesData] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact' }).eq('user_id', userId),
        supabase.from('animals').select('*', { count: 'exact' }).eq('user_id', userId),
        supabase.from('sales').select('*').eq('user_id', userId),
      ]);

      const sales = salesData.data as Sale[] ?? [];
      const monthlyRevenue = sales.reduce((sum, sale) => sum + sale.total_price, 0);

      const stats: FarmStats = {
        totalProducts: productsCount.count ?? 0,
        totalAnimals: animalsCount.count ?? 0,
        totalSales: sales.length,
        monthlyRevenue,
      };

      return stats;
    },
    enabled: !!userId,
  });

  return {
    stats: statsQuery.data,
    isLoading: statsQuery.isLoading,
  };
}

export function useSales(userId: string | undefined) {
  return useQuery({
    queryKey: ['sales', userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from('sales')
        .select(`
          *,
          product:products(*)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Sale[];
    },
    enabled: !!userId,
  });
}