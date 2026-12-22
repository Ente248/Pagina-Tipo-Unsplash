// EJEMPLO RESUELTO · Pila (LIFO: el último en entrar es el primero en salir).
//
// Está hecha con nodos enlazados, no con un arreglo: cada `push` crea un nodo nuevo
// en memoria (asignación dinámica) y cada `pop` lo suelta para que el recolector de
// basura lo libere. Es el equivalente en JavaScript de malloc/free en C (Unidad 5).
//
// Úsala como modelo para tus estructuras de la épica E3. Esas las escribes TÚ, a mano.

type StackNode<T> = {
  value: T;
  next: StackNode<T> | null;
};

export class Stack<T> {
  #top: StackNode<T> | null = null;
  #size = 0;

  /** Agrega un elemento arriba. O(1). */
  push(value: T): void {
    this.#top = { value, next: this.#top };
    this.#size++;
  }

  /** Quita y devuelve el elemento de arriba, o undefined si está vacía. O(1). */
  pop(): T | undefined {
    if (this.#top === null) return undefined;
    const { value, next } = this.#top;
    this.#top = next;
    this.#size--;
    return value;
  }

  /** Mira el elemento de arriba sin quitarlo. O(1). */
  peek(): T | undefined {
    return this.#top?.value;
  }

  get size(): number {
    return this.#size;
  }

  isEmpty(): boolean {
    return this.#size === 0;
  }

  /** Vacía la pila. */
  clear(): void {
    this.#top = null;
    this.#size = 0;
  }
}

export class UndoRedoManager<T> {
  #undo = new Stack<T>();
  #redo = new Stack<T>();

  /** Registra un nuevo estado/acción y limpia el historial de rehacer. */
  record(state: T): void {
    this.#undo.push(state);
    this.#redo.clear();
  }

  /** Deshace: saca el estado actual de undo, lo pasa a redo y devuelve el anterior. */
  undo(current: T): T | undefined {
    if (this.#undo.isEmpty()) return undefined;
    const previous = this.#undo.pop()!;
    this.#redo.push(current);
    return previous;
  }

  /** Rehace: saca de redo, guarda current en undo y devuelve el estado rehecho. */
  redo(current: T): T | undefined {
    if (this.#redo.isEmpty()) return undefined;
    const next = this.#redo.pop()!;
    this.#undo.push(current);
    return next;
  }

  get canUndo(): boolean {
    return !this.#undo.isEmpty();
  }

  get canRedo(): boolean {
    return !this.#redo.isEmpty();
  }

  clear(): void {
    this.#undo.clear();
    this.#redo.clear();
  }
}