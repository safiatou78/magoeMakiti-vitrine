import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContactComponent } from './contact/contact.component';
import { CouponComponent } from './coupon/coupon.component';
import { BlogComponent } from './blog/blog/blog.component';
import { BlogDetailsComponent } from './blog/blog-details/blog-details.component';
import { ProfileComponent } from './profile/profile.component';
import { AboutComponent } from './about/about.component';

const routes: Routes = [
  {
    path:'contact',
    component:ContactComponent,
    title:'Contact Page'
  },
    {
    path:'coupon',
    component:CouponComponent,
    title:'Coupon Page'
  },
   {
    path:'blog',
    component:BlogComponent,
    title:'Blog page'
  },
   
  {
    path:'blog-details/:id',
    component:BlogDetailsComponent,
    title:'Blog Details Page'
  },
   {
    path:'profile',
    component:ProfileComponent,
    title:'Profile Page'
  },
   {
    path:'about',
    component:AboutComponent,
    title:'A Propos Page'
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
