import { Routes } from '@angular/router';
import { authGuard, adminGuard, guestOnlyGuard } from './core/guards';
import { PublicHomeComponent } from './features/public/public-home.component';
import { LoginComponent } from './features/auth/login.component';
import { WelcomeComponent } from './features/auth/welcome.component';
import { AuthenticatedLayoutComponent } from './shared/components/authenticated-layout.component';
import { LegalPageComponent } from './features/legal/legal-page.component';
import { RequestAccessComponent } from './features/membership/request-access.component';

export const routes: Routes = [
  { path: '', component: PublicHomeComponent, pathMatch: 'full', canActivate: [guestOnlyGuard] },
  { path: 'login', component: LoginComponent, canActivate: [guestOnlyGuard] },
  { path: 'request-access', component: RequestAccessComponent },
  { path: 'terms', component: LegalPageComponent, data: { legalPage: 'terms' } },
  { path: 'acceptable-use', component: LegalPageComponent, data: { legalPage: 'acceptable-use' } },
  { path: 'disclaimer', component: LegalPageComponent, data: { legalPage: 'disclaimer' } },
  { path: 'privacy', component: LegalPageComponent, data: { legalPage: 'privacy' } },
  { path: 'welcome', component: WelcomeComponent, canActivate: [authGuard] },
  {
    path: '',
    component: AuthenticatedLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'messages', loadComponent: () => import('./features/advisor-messaging/messaging.component').then(m => m.MessagingComponent) },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'catalogue', loadComponent: () => import('./features/courses/catalogue.component').then((m) => m.CatalogueComponent) },
      { path: 'courses/:courseId/complete', loadComponent: () => import('./features/courses/course-complete.component').then((m) => m.CourseCompleteComponent) },
      { path: 'courses/:courseId', loadComponent: () => import('./features/courses/course-overview.component').then((m) => m.CourseOverviewComponent) },
      { path: 'courses/:courseId/:moduleId/:lessonId', loadComponent: () => import('./features/courses/lesson.component').then((m) => m.LessonComponent) },
      { path: 'admin/users', loadComponent: () => import('./features/admin/users.component').then((m) => m.UsersComponent), canActivate: [adminGuard] },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' }
    ]
  },
  { path: '**', redirectTo: '' }
];
