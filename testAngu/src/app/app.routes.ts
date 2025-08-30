import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Mainpage } from './mainpage/mainpage';
//import { StudentInfo } from './student-info/student-info';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', redirectTo: 'login', pathMatch: 'full' },// default to login
    { path: 'mainpage', component: Mainpage },
//{ path: 'student-info/:sno', component: StudentInfo }

];
