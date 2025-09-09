// src/app/shared/services/mock-toastr.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MockToastrService {
  success(msg?: string) { /* noop */ }
  error(msg?: string) { /* noop */ }
  info(msg?: string) { /* noop */ }
  warning(msg?: string) { /* noop */ }
}
