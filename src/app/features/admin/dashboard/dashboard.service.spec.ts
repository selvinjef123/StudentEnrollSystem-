import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;
  let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(DashboardService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('gets summary', () => {
    service.getSummary().subscribe();
    const req = http.expectOne(r => r.url.endsWith('/dashboard/summary'));
    expect(req.request.method).toBe('GET'); req.flush({});
  });
});
