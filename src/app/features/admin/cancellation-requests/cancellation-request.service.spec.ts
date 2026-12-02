import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CancellationRequestService } from './cancellation-request.service';

describe('CancellationRequestService', () => {
  let service: CancellationRequestService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(CancellationRequestService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('queries and reviews requests', () => {
    service.getAll(1, 10, { search: 'Sam', status: 'Pending' }).subscribe();
    http.expectOne(r => r.url.endsWith('/cancellation-requests') && r.params.get('search') === 'Sam').flush({ items: [] });
    service.approve(3, { adminRemarks: 'ok' }).subscribe();
    http.expectOne(r => r.url.endsWith('/cancellation-requests/3/approve')).flush({});
  });
});
