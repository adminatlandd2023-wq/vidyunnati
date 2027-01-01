import { Routes } from '@angular/router';
import { authGuard, adminGuard, guestOnlyGuard } from './core/guards';
import { PublicHomeComponent } from './features/public/public-home.component';
import { LoginComponent } from './features/auth/login.component';
import { WelcomeComponent } from './features/auth/welcome.component';
import { AuthenticatedLayoutComponent } from './shared/components/authenticated-layout.component';
import { LegalPageComponent } from './features/legal/legal-page.component';
import { RequestAccessComponent } from './features/membership/request-access.component';
import { adminUnsavedGuard } from './features/admin/admin-unsaved.guard';

export const routes: Routes = [
  { path: '', component: PublicHomeComponent, pathMatch: 'full', canActivate: [guestOnlyGuard] },
  { path: 'why-vidyunnati', component: PublicHomeComponent, canActivate: [guestOnlyGuard], data: { landingSection: 'why' } },
  { path: 'courses', component: PublicHomeComponent, canActivate: [guestOnlyGuard], data: { landingSection: 'courses' } },
  { path: 'membership', component: PublicHomeComponent, canActivate: [guestOnlyGuard], data: { landingSection: 'pricing' } },
  { path: 'contact', component: PublicHomeComponent, canActivate: [guestOnlyGuard], data: { landingSection: 'contact' } },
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
      { path: 'admin', loadComponent: () => import('./features/admin/admin.component').then((m) => m.AdminComponent), canActivate: [adminGuard], children: [
        { path: 'users', loadComponent: () => import('./features/admin/users.component').then((m) => m.UsersComponent), canDeactivate: [adminUnsavedGuard] },
        { path: 'billing', loadComponent: () => import('./features/admin/billing.component').then((m) => m.BillingComponent), canDeactivate: [adminUnsavedGuard] },
        { path: 'masters', loadComponent: () => import('./features/admin/billing-masters.component').then((m) => m.BillingMastersComponent), canDeactivate: [adminUnsavedGuard] },
        { path: 'business', loadComponent: () => import('./features/admin/business-settings.component').then((m) => m.BusinessSettingsComponent), canDeactivate: [adminUnsavedGuard] },
        { path: 'invoices', loadComponent: () => import('./features/admin/invoice-register.component').then((m) => m.InvoiceRegisterComponent), canDeactivate: [adminUnsavedGuard] },
        { path: 'invoice-test', loadComponent: () => import('./features/admin/invoice-test.component').then((m) => m.InvoiceTestComponent), canDeactivate: [adminUnsavedGuard] },
        { path: '', pathMatch: 'full', redirectTo: 'users' }
      ] },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' }
    ]
  },
  { path: '**', redirectTo: '' }
];
