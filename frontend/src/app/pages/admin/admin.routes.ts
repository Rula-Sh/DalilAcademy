import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
      },
      {
        path: 'courses',
        loadComponent: () => import('./manage-courses/manage-courses').then((m) => m.ManageCourses),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./manage-students/manage-students').then((m) => m.ManageStudents),
      },
      {
        path: 'reports',
        loadComponent: () => import('./manage-reports/manage-reports').then((m) => m.ManageReports),
      },
    ],
  },
];
