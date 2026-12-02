/** @file Sperrt noch nicht freigegebene Shop-Funktionen auch bei Direktaufrufen. */
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { environment } from '../../../environments/environment';

/** Leitet gesperrte Shop-Routen zum öffentlichen Produktkatalog um. */
export const shopReleaseGuard: CanActivateFn = () =>
  environment.shop.enabled || inject(Router).createUrlTree(['/shop']);
