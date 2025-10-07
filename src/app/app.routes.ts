import { Routes } from '@angular/router';
import { provideRouter, RouterModule } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { SignupComponent } from './features/auth/signup/signup.component';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { ProjectManagementComponent } from './features/projects/project-management/project-management.component';
import { TaskManagementComponent } from './features/tasks/task-management/task-management.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent },
    { path: 'projects', component: ProjectManagementComponent },
    { path: 'tasks', component: TaskManagementComponent }

];

export const appRouting = provideRouter(routes);
