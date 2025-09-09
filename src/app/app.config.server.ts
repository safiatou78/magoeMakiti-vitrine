import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
import { MockToastrService } from './shared/services/mock-toastr.service';
import { ToastrService } from 'ngx-toastr';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    { provide: ToastrService, useClass: MockToastrService } // ⚠️ Remplacer ToastrService par le mock
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
