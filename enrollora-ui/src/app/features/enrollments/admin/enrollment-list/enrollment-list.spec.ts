import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { EnrollmentService } from '../../enrollment.service';
import { EnrollmentListComponent } from './enrollment-list';

describe('EnrollmentListComponent', () => {
  let component: EnrollmentListComponent;
  let fixture: ComponentFixture<EnrollmentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrollmentListComponent],
      providers: [{ provide: EnrollmentService, useValue: { getEnrollments: vi.fn() } }],
    }).compileComponents();

    const service = TestBed.inject(EnrollmentService) as unknown as { getEnrollments: ReturnType<typeof vi.fn> };
    service.getEnrollments.mockReturnValue(of({ items: [], totalRecords: 0, totalPages: 0, pageNumber: 1, pageSize: 10 }));
    fixture = TestBed.createComponent(EnrollmentListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
