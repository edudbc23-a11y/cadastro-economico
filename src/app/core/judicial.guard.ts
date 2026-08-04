import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PrototypeStore } from './prototype.store';

export const judicialAccessGuard: CanActivateFn = (_route, state) => {
  const store = inject(PrototypeStore);
  const router = inject(Router);

  if (store.judicialSessionActive()) return true;

  store.beginJudicialFlow(state.url);
  return router.createUrlTree(['/cadastro-unificado/desbloqueio'], {
    queryParams: { redirect: state.url }
  });
};
