import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { RegisteredBusiness, BusinessType } from '../backend';

// ─── Query Keys ───────────────────────────────────────────────────────────────
const QUERY_KEYS = {
  businesses: ['businesses'] as const,
};

// ─── Fetch All Businesses ─────────────────────────────────────────────────────
export function useGetAllBusinesses() {
  const { actor, isFetching } = useActor();

  return useQuery<RegisteredBusiness[]>({
    queryKey: QUERY_KEYS.businesses,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBusinesses();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Register Business ────────────────────────────────────────────────────────
export interface RegisterBusinessParams {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  businessType: BusinessType;
  description: string;
  city: string;
  quantity: bigint;
  logoUrl?: string;
  brandColor?: string;
  tagline?: string;
}

export function useRegisterBusiness() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: RegisterBusinessParams) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.registerBusiness(
        params.id,
        params.name,
        params.contactPerson,
        params.email,
        params.phone,
        params.businessType,
        params.description,
        params.city,
        params.quantity,
        params.logoUrl ?? null,
        params.brandColor ?? null,
        params.tagline ?? null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.businesses });
    },
  });
}
