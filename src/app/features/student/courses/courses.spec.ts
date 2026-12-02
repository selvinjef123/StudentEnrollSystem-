import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { StudentCourses } from './courses';
import { StudentPortalService } from '../student-portal.service';

describe('StudentCourses', () => {
  let component: StudentCourses;
  let fixture: ComponentFixture<StudentCourses>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCourses],
      providers: [{ provide: StudentPortalService, useValue: { getAvailableCourses: vi.fn(), getMyEnrollments: vi.fn(), enrollInCourse: vi.fn() } }],
    }).compileComponents();
    const service = TestBed.inject(StudentPortalService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getAvailableCourses'].mockReturnValue(of({ items: [
      { courseId: 1, courseName: 'Math', duration: '3 Months', fees: 100, capacity: 2, enrolledCount: 1, availableSeats: 1, isActive: true },
    ], totalRecords: 1, totalPages: 1 }));
    service['getMyEnrollments'].mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0 }));
    fixture = TestBed.createComponent(StudentCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('loads, filters, and detects fullness', () => {
    expect(component.filteredCourses().length).toBe(1);
    component.searchTerm.set('zzz');
    expect(component.filteredCourses().length).toBe(0);
    expect(component.isFull({ ...component.courses()[0], availableSeats: 0 })).toBe(true);
  });
  it('optimistically updates seats after enrollment', () => {
    const course = component.courses()[0];
    const service = TestBed.inject(StudentPortalService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['enrollInCourse'].mockReturnValue(of({ enrollmentId: 1 }));
    component.enroll(course);
    expect(component.isEnrolled(course.courseId)).toBe(true);
    expect(component.courses()[0].availableSeats).toBe(0);
  });

});
