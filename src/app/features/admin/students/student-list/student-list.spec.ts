import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { StudentService } from '../student.service';
import { StudentList } from './student-list';

describe('StudentList', () => {
  let component: StudentList;
  let fixture: ComponentFixture<StudentList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentList],
      providers: [{ provide: StudentService, useValue: {
        getStudents: vi.fn(), getStudentById: vi.fn(), approveStudent: vi.fn(),
        rejectStudent: vi.fn(), updateStudent: vi.fn(), deleteStudent: vi.fn(),
      } }],
    }).compileComponents();

    const service = TestBed.inject(StudentService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getStudents'].mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0, pageNumber: 1, pageSize: 5 }));
    fixture = TestBed.createComponent(StudentList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('supports filters, pagination, and details', () => {
    const service = TestBed.inject(StudentService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getStudents'].mockReturnValue(of({ items: [], totalRecords: 8, totalPages: 2, pageNumber: 1, pageSize: 5 }));
    service['getStudentById'].mockReturnValue(of({ studentId: 1, name: 'Sam', email: 's@x', department: 'CSE', age: 20, cgpa: 8, status: 1, registeredAt: '', reviewedAt: null }));
    component.applyFilters();
    expect(component.totalRecords).toBe(8);
    component.viewStudent(1);
    expect(component.selectedStudent?.name).toBe('Sam');
  });

  it('supports edit form and confirmation actions', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    vi.spyOn(window, 'alert').mockImplementation(() => {});
    const service = TestBed.inject(StudentService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getStudentById'].mockReturnValue(of({ studentId: 1, name: 'Sam', email: 's@x', department: 'CSE', age: 20, cgpa: 8, status: 1, registeredAt: '', reviewedAt: null }));
    service['updateStudent'].mockReturnValue(of({}));
    service['approveStudent'].mockReturnValue(of({ message: 'Approved' }));
    component.editStudent(1);
    component.studentForm.patchValue({ name: 'Sam X', email: 'sam@x.com', department: 'CSE', age: 21, cgpa: 9 });
    component.updateStudent();
    component.approveStudent(1);
  });
});
