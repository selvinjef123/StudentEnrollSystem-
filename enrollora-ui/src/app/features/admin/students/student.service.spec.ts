import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { StudentService } from './student.service';

describe('StudentService', () => {
  let service: StudentService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(StudentService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('queries and performs student actions', () => {
    service.getStudents(1, 5, { search: 'Sam', status: 1 }).subscribe();
    const list = http.expectOne(r => r.url.endsWith('/students') && r.params.get('status') === '1');
    list.flush({ items: [], totalRecords: 0, totalPages: 0 });
    service.approveStudent(1).subscribe();
    http.expectOne(r => r.url.endsWith('/students/1/approve') && r.method === 'PUT').flush({ message: 'ok' });
  });
});
