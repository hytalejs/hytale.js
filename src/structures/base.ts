import { Hytale } from '../hytale';

export abstract class Base {
  protected hytale: Hytale;
  id: string;

  constructor(hytale: Hytale, id: string) {
    this.hytale = hytale;
    this.id = id;
  }

  _clone(): this {
    return Object.assign(Object.create(this), this);
  }

  _patch(data: unknown): unknown {
    return data;
  }

  _update(data: unknown): this {
    const clone = this._clone();
    this._patch(data);
    return clone;
  }

  toJSON(): string {
    return JSON.stringify(this);
  }

  valueOf(): string {
    return this.id;
  }
}
