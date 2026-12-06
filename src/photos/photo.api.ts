import { request } from '../shared/http-client.ts';
import type { Photo } from './photo.model.ts';

export const photoApi = {
    list(limit = 50): Promise<{ items: Photo[] }> {
        return request<{ items: Photo[] }>(`/photos?limit=${limit}`);
    },
};