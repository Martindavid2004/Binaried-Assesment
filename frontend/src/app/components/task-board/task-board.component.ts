import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskDialogComponent } from '../task-dialog/task-dialog.component';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskDialogComponent],
  templateUrl: './task-board.component.html',
  styleUrls: ['./task-board.component.css']
})
export class TaskBoardComponent implements OnInit {
  private taskService = inject(TaskService);

  tasks = signal<Task[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  // Filters
  searchQuery = '';
  selectedPriority = '';

  // Dialog State
  showDialog = signal<boolean>(false);
  editingTask = signal<Task | undefined>(undefined);
  dialogDefaultStatus: 'todo' | 'in-progress' | 'in-review' | 'done' = 'todo';

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    const filters = {
      search: this.searchQuery ? this.searchQuery : undefined,
      priority: this.selectedPriority ? this.selectedPriority : undefined
    };

    this.taskService.getTasks(filters).subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Failed to fetch tasks.');
        this.isLoading.set(false);
      }
    });
  }

  onFilterChange() {
    this.loadTasks();
  }

  onClearFilters() {
    this.searchQuery = '';
    this.selectedPriority = '';
    this.loadTasks();
  }

  getTasksByStatus(status: 'todo' | 'in-progress' | 'in-review' | 'done'): Task[] {
    return this.tasks().filter(task => task.status === status);
  }

  openCreateDialog(status: 'todo' | 'in-progress' | 'in-review' | 'done') {
    this.editingTask.set(undefined);
    this.dialogDefaultStatus = status;
    this.showDialog.set(true);
  }

  openEditDialog(task: Task) {
    this.editingTask.set(task);
    this.showDialog.set(true);
  }

  closeDialog() {
    this.showDialog.set(false);
    this.editingTask.set(undefined);
  }

  saveTask(taskData: Partial<Task>) {
    this.isLoading.set(true);
    const task = this.editingTask();

    if (task) {
      this.taskService.updateTask(task._id, taskData).subscribe({
        next: () => {
          this.closeDialog();
          this.loadTasks();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Failed to update task.');
          this.isLoading.set(false);
        }
      });
    } else {
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          this.closeDialog();
          this.loadTasks();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Failed to create task.');
          this.isLoading.set(false);
        }
      });
    }
  }

  changeTaskStatus(task: Task, newStatus: 'todo' | 'in-progress' | 'in-review' | 'done') {
    if (task.status === newStatus) return;

    this.taskService.updateTask(task._id, { status: newStatus }).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Failed to move task.');
      }
    });
  }

  deleteTask(id: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Failed to delete task.');
        }
      });
    }
  }

  isOverdue(task: Task): boolean {
    if (!task.dueDate || task.status === 'done') return false;
    return new Date(task.dueDate) < new Date();
  }
}
