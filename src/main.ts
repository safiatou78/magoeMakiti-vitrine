import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, {
  ...appConfig, // garde tout ce qu'il y avait avant
  providers: [
    ...(appConfig.providers || []), // garde les anciens providers
    provideAnimations(), // ✅ animations nécessaires pour Toastr
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-bottom-right',
      preventDuplicates: true,
    }), // ✅ provider pour Toastr
  ],
}).catch(err => console.error(err));

