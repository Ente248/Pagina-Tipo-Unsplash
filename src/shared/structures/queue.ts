type QueueNode<T> = {
  value: T;
  next: QueueNode<T> | null;
};

export class Queue<T> {
  #head: QueueNode<T> | null = null;
  #tail: QueueNode<T> | null = null;
  #size = 0;

  /** Agrega un elemento al final de la cola. O(1). */
  enqueue(value: T): void {
    const node: QueueNode<T> = { value, next: null };

    if (this.#tail) {
      this.#tail.next = node;
    } else {
      this.#head = node;
    }

    this.#tail = node;
    this.#size++;
  }

  /** Saca y devuelve el primer elemento en entrar, o undefined si está vacía. O(1). */
  dequeue(): T | undefined {
    if (!this.#head) return undefined;

    const node = this.#head;
    this.#head = node.next;

    if (!this.#head) {
      this.#tail = null;
    }

    node.next = null;
    this.#size--;
    return node.value;
  }

  /** Mira el primer elemento sin sacarlo. O(1). */
  peek(): T | undefined {
    return this.#head?.value;
  }

  get size(): number {
    return this.#size;
  }

  isEmpty(): boolean {
    return this.#size === 0;
  }

  clear(): void {
    this.#head = null;
    this.#tail = null;
    this.#size = 0;
  }
}
