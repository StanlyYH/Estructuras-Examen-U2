export interface IPila<T> extends Iterable<T> {
  apilar(item: T): void;
  desapilar(): T | undefined;
  verTope(): T | undefined;
  estaVacia(): boolean;
  tamaño(): number;
  limpiar(): void;
}

export class Pila<T> implements IPila<T> {
  private elementos: T[] = [];

  apilar(item: T): void {
    this.elementos.push(item);
  }

  desapilar(): T | undefined {
    return this.elementos.pop();
  }

  verTope(): T | undefined {
    return this.elementos[this.elementos.length - 1];
  }

  estaVacia(): boolean {
    return this.elementos.length === 0;
  }

  tamaño(): number {
    return this.elementos.length;
  }

  limpiar(): void {
    this.elementos = [];
  }

  clonar(): Pila<T> {
    const nuevaPila = new Pila<T>();

    for (const item of this.elementos) {
      nuevaPila.apilar(item);
    }

    return nuevaPila;
  }

  [Symbol.iterator](): Iterator<T> {
    let index = this.elementos.length - 1;
    const elementos = this.elementos;

    return {
      next(): IteratorResult<T> {
        if (index >= 0) {
          return { value: elementos[index--], done: false };
        }

        return { value: undefined as unknown as T, done: true };
      },
    };
  }
}