import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { CancellationRequestListComponent } from './cancellation-request-list';
import { CancellationRequestService } from '../cancellation-request.service';

describe('CancellationRequestListComponent', () => {
  let component: CancellationRequestListComponent;
  let fixture: ComponentFixture<CancellationRequestListComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancellationRequestListComponent],
      providers: [{ provide: CancellationRequestService, useValue: { getAll: vi.fn(), approve: vi.fn(), reject: vi.fn() } }],
    }).compileComponents();
    const service = TestBed.inject(CancellationRequestService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getAll'].mockReturnValue(of({ items: [
      { cancellationRequestId: 1, studentName: 'A', status: 'Pending', courseName: 'C' },
      { cancellationRequestId: 2, studentName: 'B', status: 'Approved', courseName: 'C' },
    ], totalRecords: 2, totalPages: 1 }));
    fixture = TestBed.createComponent(CancellationRequestListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });
  it('creates and computes page counts', () => {
    expect(component).toBeTruthy();
    expect(component.pendingOnPage()).toBe(1);
    expect(component.approvedOnPage()).toBe(1);
  });
  it('filters, resets, and validates review errors', () => {
    component.searchTerm.set('A');
    component.applyFilters();
    component.resetFilters();
    expect(component.searchTerm()).toBe('');
    const item = component.requests()[0];
    component.openReviewModal(item as any, 'approve');
    const service = TestBed.inject(CancellationRequestService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['approve'].mockReturnValue(throwError(() => ({ error: { errors: { adminRemarks: ['Remarks required'] } } })));
    component.submitReview();
    expect(component.reviewError()).toContain('Remarks required');
  });
});
