import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './components/login/login.component';
import { AuthLayoutComponent } from './layouts/AuthLayoutComponent';
import { MainLayoutComponent } from './layouts/MainLayoutComponent';
import { AuthGuard } from './auth.guard';
import { AppointmentComponent } from './pages/appointment/appointment.component';
import { MastersComponent } from './pages/masters/masters.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { MasterDetailsComponent } from './pages/masters/master-details/master-details.component';
import { UserDetailsComponent } from './pages/user-details/user-details.component';
import { SignUpComponent } from './components/login/sign-up/sign-up.component';
import { RegisterComponent } from './components/login/register/register.component';
import { BarberDashboardComponent } from './components/barber-dashboard/barber-dashboard.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [

    {
        path: '',
        component: AuthLayoutComponent,
        children: [
            {path: '', redirectTo: 'login', pathMatch: 'full'},
            {path: 'login', component: SignUpComponent},
            {path: 'register', component: RegisterComponent}
        ]
    },
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [AuthGuard],
        children: [
            {path: 'about', component: AboutComponent},
            {path: 'home', component: HomeComponent},
            {path: 'services', component: ServicesComponent},
            {path: 'appointment', component: AppointmentComponent},
            {path: 'masters', component: MastersComponent},
            {path: 'masters/:id', component: MasterDetailsComponent},
            {path: 'gallery', component: GalleryComponent},
            {path: 'contact', component: ContactComponent},
            {path: 'user-details', component: UserDetailsComponent}
        ]

    },
    {
        path: 'barber-dashboard',
        component: BarberDashboardComponent
    },

    {
        path: 'admin-dashboard',
        component: AdminDashboardComponent
    },

    {path: '**', redirectTo: 'login'}
];
