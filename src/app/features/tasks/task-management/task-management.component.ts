import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-task-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-management.component.html',
  styleUrl: './task-management.component.scss'
})
export class TaskManagementComponent implements OnInit {
  tasks: any[] = [];
  projects: any[] = [];
  newTask = { title: '', description: '', dueDate: '', priority: 'Medium', status: 'Not Started', projectId: null };
  editingTask: any = null;

  filterStatus = '';
  filterProject = '';
sortBy = ''; 
  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadTasks();
    this.loadProjects();
  }

sortTasks(tasks: any[]): any[] {
  let sortedTasks = [...tasks];
  const priorityOrder: { [key: string]: number } = { 'Low': 1, 'Medium': 2, 'High': 3 };

  switch(this.sortBy) {
    case 'dueDateAsc':
      sortedTasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
      break;
    case 'dueDateDesc':
      sortedTasks.sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());
      break;
    case 'priorityAsc':
      sortedTasks.sort((a, b) => priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder]);
      break;
    case 'priorityDesc':
      sortedTasks.sort((a, b) => priorityOrder[b.priority as keyof typeof priorityOrder] - priorityOrder[a.priority as keyof typeof priorityOrder]);
      break;
    default:
      break;
  }
  return sortedTasks;
}


filteredAndSortedTasks() {
  const filtered = this.tasks.filter(t => 
    (!this.filterStatus || t.status === this.filterStatus) &&
    (!this.filterProject || t.projectId == this.filterProject)
  );
  return this.sortTasks(filtered);
}



  loadTasks() {
    this.api.getTasks().subscribe(res => this.tasks = res);
  }

  loadProjects() {
    this.api.getProjects().subscribe(res => this.projects = res);
  }

  addTask() {
    if(!this.newTask.title || !this.newTask.projectId) return;
    this.api.addTask(this.newTask).subscribe(res => {
      this.tasks.push(res);
      this.newTask = { title: '', description: '', dueDate: '', priority: 'Medium', status: 'Not Started', projectId: null };
    });
  }

  editTask(task: any) {
    this.editingTask = { ...task };
  }

  updateTask() {
    this.api.updateTask(this.editingTask.id, this.editingTask).subscribe(res => {
      const index = this.tasks.findIndex(t => t.id === res.id);
      this.tasks[index] = res;
      this.editingTask = null;
    });
  }

  getProjectName(projectId: number): string {
  const project = this.projects.find(p => p.id === projectId);
  return project ? project.name : 'N/A';
}

  deleteTask(taskId: number) {
    this.api.deleteTask(taskId).subscribe(() => {
      this.tasks = this.tasks.filter(t => t.id !== taskId);
    });
  }

  cancelEdit() {
    this.editingTask = null;
  }

  filteredTasks() {
    return this.tasks.filter(t => 
      (!this.filterStatus || t.status === this.filterStatus) &&
      (!this.filterProject || t.projectId == this.filterProject)
    );
  }
}
