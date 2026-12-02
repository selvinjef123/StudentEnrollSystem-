import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { DashboardService } from './dashboard.service';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [{ provide: DashboardService, useValue: { getSummary: vi.fn() } }],
    }).compileComponents();

    const service = TestBed.inject(DashboardService) as unknown as { getSummary: ReturnType<typeof vi.fn> };
    service.getSummary.mockReturnValue(of({
      totalStudents: 1, pendingApprovals: 1, approvedStudents: 1, rejectedStudents: 0,
      totalCourses: 2, activeCourses: 2, activeEnrollments: 3, cancelledEnrollments: 1,
      pendingCancellationRequests: 1, averageCgpa: 8.5, totalAvailableSeats: 20,
    }));
    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.summary).not.toBeNull();
  });

  it('isolates load errors', () => {
    const service = TestBed.inject(DashboardService) as unknown as { getSummary: ReturnType<typeof vi.fn> };
    vi.spyOn(console, 'error').mockImplementation(() => {});
    service.getSummary.mockReturnValue(throwError(() => ({ error: 'failed' })));
    component.loadDashboard();
    expect(component.errorMessage).toBe('Unable to load dashboard data.');
    expect(component.isLoading).toBe(false);
  });
});
