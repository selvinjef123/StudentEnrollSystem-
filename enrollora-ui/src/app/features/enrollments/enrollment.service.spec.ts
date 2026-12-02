import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { EnrollmentService } from './enrollment.service';

describe('EnrollmentService', () => {
  let service: EnrollmentService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(EnrollmentService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('gets admin and current student enrollments', () => {
    service.getEnrollments(2, 10, { status: 1 }).subscribe();
    http.expectOne(r => r.url.endsWith('/enrollments') && r.params.get('status') === '1').flush({ items: [] });
    service.getMyEnrollments().subscribe();
    http.expectOne(r => r.url.endsWith('/enrollments/my')).flush({ items: [] });
  });
});
