type HashEntry<V> = [key: string, value: V];
type HashBucket<V> = HashEntry<V>[];

const DEFAULT_CAPACITY = 64;
const MAX_LOAD_FACTOR = 0.75;

export class HashTable<V> {
  #buckets: HashBucket<V>[];
  #size = 0;

  constructor(initialCapacity: number = DEFAULT_CAPACITY) {
    const capacity = Math.max(1, Math.floor(initialCapacity));
    this.#buckets = Array.from({ length: capacity }, () => []);
  }

  /** Inserta o actualiza el valor asociado a una clave. */
  set(key: string, value: V): void {
    const index = this.#hash(key, this.#buckets.length);
    const bucket = this.#buckets[index];

    for (const entry of bucket) {
      if (entry[0] === key) {
        entry[1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    this.#size++;

    if (this.#size / this.#buckets.length > MAX_LOAD_FACTOR) {
      this.#resize(this.#buckets.length * 2);
    }
  }

  /** Obtiene el valor asociado a una clave, o undefined si no existe. */
  get(key: string): V | undefined {
    const index = this.#hash(key, this.#buckets.length);
    const bucket = this.#buckets[index];

    for (const [entryKey, entryValue] of bucket) {
      if (entryKey === key) {
        return entryValue;
      }
    }

    return undefined;
  }

  /** Indica si la clave existe en la tabla. */
  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  /** Elimina una clave si existe y devuelve true; si no, false. */
  delete(key: string): boolean {
    const index = this.#hash(key, this.#buckets.length);
    const bucket = this.#buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        const lastIndex = bucket.length - 1;
        if (i !== lastIndex) {
          bucket[i] = bucket[lastIndex];
        }
        bucket.pop();
        this.#size--;
        return true;
      }
    }

    return false;
  }

  get size(): number {
    return this.#size;
  }

  clear(): void {
    const capacity = this.#buckets.length;
    this.#buckets = Array.from({ length: capacity }, () => []);
    this.#size = 0;
  }

  /** Hash FNV-1a de 32 bits para distribuir claves de texto de forma uniforme. */
  #hash(key: string, capacity: number): number {
    let hash = 0x811c9dc5;

    for (let i = 0; i < key.length; i++) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }

    return (hash >>> 0) % capacity;
  }

  #resize(newCapacity: number): void {
    const previousBuckets = this.#buckets;
    this.#buckets = Array.from({ length: newCapacity }, () => []);
    this.#size = 0;

    for (const bucket of previousBuckets) {
      for (const [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }
}