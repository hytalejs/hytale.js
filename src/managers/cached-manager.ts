import { Collection } from '@discordjs/collection';
import { Hytale } from '../hytale';
import { Constructable } from '../typings/types';
import { Base } from '../structures/base';
import { BaseManager } from './base-manager';

export interface Structure<Holds, ApiHolds> {
  id: number;
  _patch(data: ApiHolds): void;
  _clone(): Holds;
}

export abstract class CachedManager<Holds extends Base, ApiHolds> extends BaseManager {
  private holds: Constructable<Holds>;

  private readonly _cache = new Collection<string, Holds>();

  constructor(hytale: Hytale, holds: Constructable<Holds>) {
    super(hytale);
    this.holds = holds;
  }

  get cache(): Collection<string, Holds> {
    return this._cache;
  }

  _add(data: Partial<ApiHolds>, cache = true, { id }: { id?: string } = {}): Holds {
    const existing = this.cache.get((data as any).id!);
    if (existing) {
      if (cache) {
        existing._patch(data);
        return existing;
      }

      const clone = existing._clone();
      clone._patch(data);
      return clone;
    }

    const entry = new this.holds(this.hytale, data);
    if (cache) {
      this.cache.set(id ?? entry.id, entry);
    }
    return entry;
  }
}
