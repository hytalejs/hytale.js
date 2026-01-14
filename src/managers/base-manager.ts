import { Hytale } from '../hytale';

export abstract class BaseManager {
  protected hytale: Hytale;

  constructor(hytale: Hytale) {
    this.hytale = hytale;
  }
}
