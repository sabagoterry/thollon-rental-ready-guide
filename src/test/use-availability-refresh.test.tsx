import { act, renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { Availability } from '@/lib/availability';

const { refreshAvailability } = vi.hoisted(() => ({ refreshAvailability: vi.fn() }));
vi.mock('@/lib/availability.functions', () => ({ refreshAvailability, getAvailability: vi.fn() }));

import { availabilityQuery } from '@/lib/availability.query';
import { useAvailabilityRefresh } from '@/lib/use-availability-refresh';

describe('Every refresh click advances the display', () => {
  const cached: Availability = {
    ranges: [{ start: '2026-12-20', end: '2026-12-23' }],
    syncedAt: '2026-12-04T18:00:00.000Z', status: 'ready', today: '2026-12-04',
  };
  it.each(['success', 'unavailable', 'error'] as const)('keeps the click time after %s without changing the cached sync time', async outcome => {
    let complete: (() => void) | undefined;
    refreshAvailability.mockImplementation(() => new Promise<Availability>((resolve, reject) => {
      complete = () => outcome === 'error'
        ? reject(new Error('Sync failed'))
        : resolve({ ...cached, status: outcome === 'unavailable' ? 'unavailable' : 'ready' });
    }));
    const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    client.setQueryData(availabilityQuery.queryKey, cached);
    const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    const { result, unmount } = renderHook(() => useAvailabilityRefresh(), { wrapper });
    act(() => result.current.refresh.mutate(Date.parse('2026-12-04T19:58:00Z')));
    await waitFor(() => expect(result.current.displaySyncedAt).toBe('2026-12-04T19:58:00.000Z'));
    await waitFor(() => expect(complete).toBeTypeOf('function'));
    act(() => complete?.());
    await waitFor(() => expect(result.current.refresh.isPending).toBe(false));
    expect(result.current.displaySyncedAt).toBe('2026-12-04T19:58:00.000Z');
    expect(result.current.data.syncedAt).toBe('2026-12-04T18:00:00.000Z');
    expect(result.current.data.ranges).toEqual(cached.ranges);
    if (outcome === 'error') expect(result.current.refresh.isError).toBe(true);
    if (outcome === 'unavailable') expect(result.current.data.status).toBe('unavailable');
    unmount();
    client.clear();
  });
});