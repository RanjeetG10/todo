import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  projects: any[] = [];
  tasks: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadProjects();
    this.loadTasks();
  }

  loadProjects() {
    this.api.getProjects().subscribe(res => this.projects = res);
  }

  loadTasks() {
    this.api.getTasks().subscribe(res => this.tasks = res);
  }

  getTaskCount(projectId: number, status: string) {
    return this.tasks.filter(t => t.projectId === projectId && t.status === status).length;
  }
}