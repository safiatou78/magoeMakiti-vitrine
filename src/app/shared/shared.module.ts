import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// header and footer components
import { HeaderPageComponent } from './header/header-page/header-page.component';

import { HeaderCategorieComponent } from './header/header-com/header-categorie/header-categorie.component';
import { HeaderTopBarComponent } from './header/header-com/header-top-bar/header-top-bar.component';
// ui components
import { NiceSelectComponent } from './ui/nice-select/nice-select.component';
import { MobileSidebarComponent } from './components/offcanvas/mobile-sidebar/mobile-sidebar.component';






@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    NiceSelectComponent,
    HeaderTopBarComponent,
    HeaderCategorieComponent,
      HeaderPageComponent,
 
    MobileSidebarComponent,
  ],
  exports:[
    
    NiceSelectComponent,
   
  ]
})
export class SharedModule { }
