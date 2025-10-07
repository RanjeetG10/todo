import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-project-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './project-management.component.html',
  styleUrls: ['./project-management.component.scss']
})
export class ProjectManagementComponent implements OnInit {
  projects: any[] = [];
  newProject = { name: '', description: '' };
  editingProject: any = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.api.getProjects().subscribe(res => this.projects = res);
  }

  addProject() {
    if (!this.newProject.name) return;
    this.api.addProject(this.newProject).subscribe(res => {
      this.projects.push(res);
      this.newProject = { name: '', description: '' };
    });
  }

  editProject(project: any) {
    this.editingProject = { ...project };
  }

  updateProject() {
    this.api.updateProject(this.editingProject.id, this.editingProject).subscribe(res => {
      const index = this.projects.findIndex(p => p.id === res.id);
      this.projects[index] = res;
      this.editingProject = null;
    });
  }

  deleteProject(projectId: number) {
    this.api.deleteProject(projectId).subscribe(() => {
      this.projects = this.projects.filter(p => p.id !== projectId);
    });
  }

  cancelEdit() {
    this.editingProject = null;
  }
}
