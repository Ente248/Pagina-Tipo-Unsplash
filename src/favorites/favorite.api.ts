import { request } from '../shared/http-client.ts';
import type { Favorite } from './favorite.model.ts';

export const favoriteApi = {
    listBySession(sessionKey: string): Promise<{ items: Favorite[] }> {
        return request<{ items: Favorite[] }>(`/favorites?sessionKey=${encodeURIComponent(sessionKey)}`);
    },
};