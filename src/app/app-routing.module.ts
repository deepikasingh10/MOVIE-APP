import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MovieDetailsComponent } from './pages/movie-details/movie-details.component';
import { SearchComponent } from './pages/search/search.component';
import { LoginComponent } from './login/login.component';
import { CrudComponent } from './crud/crud.component';

//Using routing for going to one page to another
const routes: Routes = [
  // {path:'home',
  // loadChildren:()=>import('./pages/home/home.module').then(m=>m.HomeModule)},
  // {path:'login',
  // loadChildren:()=>import('./login/login.module').then(m=>m.LoginModule)},
    {path:'crud',
   loadChildren:()=>import('./crud/crud.module').then(m=>m.CrudModule)},
  //  {path:'search',
  //  loadChildren:()=>import('./pages/search/search.module').then(m=>m.SearchModule)},
   

  {path:'',
  component:HomeComponent,
   pathMatch:'full'},
  {path:'search',component:SearchComponent},
  {path:'movie/:id',component:MovieDetailsComponent},
  {path:'login',component:LoginComponent},
  //{path:'crud',component:CrudComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
