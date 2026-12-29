import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminWorkspaceService {
  readonly dirty = signal(false);

  markDirty(): void { this.dirty.set(true); }
  markClean(): void { this.dirty.set(false); }
  confirmDiscard(): boolean {
    return !this.dirty() || window.confirm('You have unsaved changes. Discard them and continue?');
  }
}
