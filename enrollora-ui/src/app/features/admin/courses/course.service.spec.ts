import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CourseService } from './course.service';

describe('CourseService', () => {
  let service: CourseService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(CourseService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('supports course CRUD and filters', () => {
    service.getCourses(1, 5, { search: 'Math', isActive: true }).subscribe();
    const list = http.expectOne(r => r.url.endsWith('/courses') && r.params.get('search') === 'Math');
    list.flush({ items: [], totalRecords: 0, totalPages: 0 });
    service.createCourse({ courseName: 'X', duration: 'M', fees: 1, capacity: 2, isActive: true }).subscribe();
    http.expectOne(r => r.url.endsWith('/courses') && r.method === 'POST').flush({});
  });
});
