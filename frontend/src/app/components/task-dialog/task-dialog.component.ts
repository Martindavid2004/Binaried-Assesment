import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-dialog.component.html',
  styleUrls: ['./task-dialog.component.css']
})
export class TaskDialogComponent implements OnInit {
  private fb = inject(FormBuilder);

  @Input() task?: Task;
  @Input() defaultStatus: 'todo' | 'in-progress' | 'in-review' | 'done' = 'todo';
  
  @Output() save = new EventEmitter<Partial<Task>>();
  @Output() close = new EventEmitter<void>();

  taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(1000)]],
    status: ['todo', Validators.required],
    priority: ['medium', Validators.required],
    dueDate: [''],
    tagInput: ['']
  });

  tags: string[] = [];

  ngOnInit() {
    if (this.task) {
      let formattedDate = '';
      if (this.task.dueDate) {
        formattedDate = new Date(this.task.dueDate).toISOString().substring(0, 10);
      }

      this.taskForm.patchValue({
        title: this.task.title,
        description: this.task.description || '',
        status: this.task.status,
        priority: this.task.priority,
        dueDate: formattedDate
      });
      this.tags = [...this.task.tags];
    } else {
      this.taskForm.patchValue({
        status: this.defaultStatus
      });
    }
  }

  addTag(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    const inputVal = this.taskForm.get('tagInput')?.value?.trim();
    if (inputVal && !this.tags.includes(inputVal)) {
      this.tags.push(inputVal);
      this.taskForm.patchValue({ tagInput: '' });
    }
  }

  removeTag(index: number) {
    this.tags.splice(index, 1);
  }

  onSubmit() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const formVal = this.taskForm.getRawValue();
    const taskData: Partial<Task> = {
      title: formVal.title,
      description: formVal.description,
      status: formVal.status as any,
      priority: formVal.priority as any,
      tags: this.tags,
      dueDate: formVal.dueDate ? new Date(formVal.dueDate).toISOString() : undefined
    };

    this.save.emit(taskData);
  }

  onCancel() {
    this.close.emit();
  }
}
