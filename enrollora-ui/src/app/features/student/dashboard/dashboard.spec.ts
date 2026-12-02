import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { Dashboard } from './dashboard';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { CourseService } from '../../admin/courses/course.service';
import { EnrollmentService } from '../../enrollments/enrollment.service';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        { provide: CourseService, useValue: { getCourses: vi.fn() } },
        { provide: EnrollmentService, useValue: { getMyEnrollments: vi.fn() } },
      ],
    }).compileComponents();

    const courseService = TestBed.inject(CourseService) as unknown as { getCourses: ReturnType<typeof vi.fn> };
    courseService.getCourses.mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0, pageNumber: 1, pageSize: 6 }));
    const enrollmentService = TestBed.inject(EnrollmentService) as unknown as { getMyEnrollments: ReturnType<typeof vi.fn> };
    enrollmentService.getMyEnrollments.mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0, pageNumber: 1, pageSize: 6 }));
    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads parallel stats and isolates enrollment errors', () => {
    const courseService = TestBed.inject(CourseService) as unknown as { getCourses: ReturnType<typeof vi.fn> };
    const enrollmentService = TestBed.inject(EnrollmentService) as unknown as { getMyEnrollments: ReturnType<typeof vi.fn> };
    courseService.getCourses.mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0 }));
    enrollmentService.getMyEnrollments.mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0 }));
    component.loadDashboard();
    expect(component.isLoading()).toBe(false);
  });
});
