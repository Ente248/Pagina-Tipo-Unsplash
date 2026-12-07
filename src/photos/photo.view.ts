import type { Photo } from './photo.model.ts';

export function renderPhotoCard(photo: Photo): string {
    return `<article data-photo-id="${photo.id}"><h3>${photo.titulo}</h3><p>${photo.orientacion} · ${photo.ancho}x${photo.alto}</p></article>`;
}