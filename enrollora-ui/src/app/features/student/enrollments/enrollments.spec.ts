import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { StudentEnrollments } from './enrollments';
import { StudentPortalService } from '../student-portal.service';

describe('StudentEnrollments', () => {
  let component: StudentEnrollments;
  let fixture: ComponentFixture<StudentEnrollments>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentEnrollments],
      providers: [provideRouter([]), { provide: StudentPortalService, useValue: { getMyEnrollments: vi.fn(), requestCancellation: vi.fn() } }],
    }).compileComponents();
    const service = TestBed.inject(StudentPortalService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getMyEnrollments'].mockReturnValue(of({ items: [
      { enrollmentId: 1, courseId: 1, courseName: 'Math', status: 0, enrolledAt: '' },
    ], totalRecords: 1, totalPages: 1 }));
    fixture = TestBed.createComponent(StudentEnrollments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('formats statuses', () => {
    expect(component.formatStatus(0)).toBe('Enrolled');
    expect(component.formatStatus(1)).toBe('Cancelled');
    expect(component.formatStatus(2)).toBe('Completed');
  });
  it('validates and submits cancellation', () => {
    const item = component.enrollments()[0];
    component.openCancelModal(item);
    component.submitCancellation();
    expect(component.cancelError()).toContain('reason');
    const service = TestBed.inject(StudentPortalService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['requestCancellation'].mockReturnValue(of({}));
    component.cancelReason = 'Schedule conflict';
    component.submitCancellation();
    expect(component.successMessage()).toContain('submitted');
  });

});
