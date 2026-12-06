-- Migración 002 · Esquema relacional de Caleidoscopio (H10.2)

CREATE TABLE authors (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre      text        NOT NULL CHECK (char_length(trim(nombre)) BETWEEN 2 AND 100),
  usuario     text        NOT NULL UNIQUE CHECK (usuario ~ '^[a-z0-9_]{3,40}$'),
  avatar_url  text        NOT NULL CHECK (avatar_url ~ '^https?://'),
  creado_en   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE categories (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre      text        NOT NULL UNIQUE CHECK (char_length(trim(nombre)) BETWEEN 2 AND 60),
  slug        text        NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$')
);

CREATE TABLE photos (
  id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id    integer     NOT NULL REFERENCES authors(id) ON DELETE RESTRICT,
  category_id  integer     NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  titulo       text        NOT NULL CHECK (char_length(trim(titulo)) BETWEEN 1 AND 160),
  descripcion  text        NOT NULL DEFAULT '',
  image_url    text        NOT NULL UNIQUE CHECK (image_url ~ '^https?://'),
  orientacion  text        NOT NULL CHECK (orientacion IN ('horizontal', 'vertical', 'cuadrada')),
  ancho        integer     NOT NULL CHECK (ancho > 0),
  alto         integer     NOT NULL CHECK (alto > 0),
  descargas    integer     NOT NULL DEFAULT 0 CHECK (descargas >= 0),
  creado_en    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tags (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre      text        NOT NULL UNIQUE CHECK (char_length(trim(nombre)) BETWEEN 1 AND 50),
  slug        text        NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$')
);

CREATE TABLE photo_tags (
  photo_id    integer     NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  tag_id      integer     NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (photo_id, tag_id)
);

CREATE TABLE favorites (
  session_key text        NOT NULL CHECK (char_length(trim(session_key)) BETWEEN 8 AND 120),
  photo_id    integer     NOT NULL REFERENCES photos(id) ON DELETE CASCADE,
  guardado_en timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (session_key, photo_id)
);

CREATE INDEX idx_photos_category_id ON photos(category_id);
CREATE INDEX idx_photos_author_id ON photos(author_id);
CREATE INDEX idx_photos_orientacion ON photos(orientacion);
CREATE INDEX idx_photo_tags_tag_id ON photo_tags(tag_id);