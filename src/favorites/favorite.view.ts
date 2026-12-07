import type { Favorite } from './favorite.model.ts';

export function renderFavoriteItem(favorite: Favorite): string {
    return `<li data-photo-id="${favorite.photoId}">Guardada #${favorite.photoId}</li>`;
}