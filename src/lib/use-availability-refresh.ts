import { useState } from 'react';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { availabilityQuery } from '@/lib/availability.query';
import { refreshAvailability } from '@/lib/availability.functions';
import { refreshDisplayTime } from '@/lib/availability';

export function useAvailabilityRefresh() {
  const queryClient = useQueryClient();
  const { data, isFetching } = useSuspenseQuery(availabilityQuery);
  const [refreshedDisplayAt, setRefreshedDisplayAt] = useState<string | null>(null);
  const refresh = useMutation({
    onMutate: (clickedAt: number) => {
      setRefreshedDisplayAt(refreshDisplayTime(clickedAt));
    },
    mutationFn: async (_clickedAt: number) => {
      await queryClient.cancelQueries({ queryKey: availabilityQuery.queryKey });
      return refreshAvailability();
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(availabilityQuery.queryKey, updated);
    },
  });
  return {
    data,
    refresh,
    refreshing: isFetching || refresh.isPending,
    displaySyncedAt: refreshedDisplayAt ?? data.syncedAt,
  };
}