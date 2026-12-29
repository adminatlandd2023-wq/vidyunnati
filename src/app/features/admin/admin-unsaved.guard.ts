import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { AdminWorkspaceService } from './admin-workspace.service';

export const adminUnsavedGuard: CanDeactivateFn<unknown> = () => {
  const workspace = inject(AdminWorkspaceService);
  if (!workspace.confirmDiscard()) return false;
  workspace.markClean();
  return true;
};
