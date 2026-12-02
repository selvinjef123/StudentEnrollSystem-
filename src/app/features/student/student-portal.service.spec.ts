import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { StudentPortalService } from './student-portal.service';

describe('StudentPortalService', () => {
  let service: StudentPortalService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(StudentPortalService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('loads courses and enrolls', () => {
    service.getAvailableCourses(1, 20, 'Math').subscribe();
    http.expectOne(r => r.url.endsWith('/courses') && r.params.get('search') === 'Math').flush({ items: [] });
    service.enrollInCourse(5).subscribe();
    http.expectOne(r => r.url.endsWith('/enrollments') && r.method === 'POST').flush({});
  });
});
