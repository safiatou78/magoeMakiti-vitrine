import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomePageComponent } from './home-page/home-page.component';
import { HeaderPageComponent } from '../shared/header/header-page/header-page.component';
import { RouterModule, Routes } from '@angular/router';
import { ShopModule } from '../shop/shop.module';
const routes: Routes = [
  {
    path: 'electronic',
    component: HomePageComponent
  },
  {
    path: 'fashion',
    component: HomePageComponent
  },
  {
    path: 'beauty',
    component: HomePageComponent
  },
  {
    path: 'jewelry',
    component: HomePageComponent
  }
 
];


@NgModule({
  declarations: [
    
  
  ],
  imports: [
 RouterModule.forChild(routes),
    HomeRoutingModule,
    CommonModule,
    HomePageComponent,
    HeaderPageComponent,
    ShopModule
  
  ]
})
export class HomeModule { }
