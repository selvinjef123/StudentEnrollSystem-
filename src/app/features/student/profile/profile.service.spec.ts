import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { StudentProfileService } from './profile.service';

describe('StudentProfileService', () => {
  let service: StudentProfileService; let http: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] }); service = TestBed.inject(StudentProfileService); http = TestBed.inject(HttpTestingController); });
  afterEach(() => http.verify());
  it('gets and updates current profile', () => {
    service.getMe().subscribe(); http.expectOne(r => r.url.endsWith('/students/me')).flush({});
    service.updateMe({ name: 'A', department: 'CSE', age: 20, cgpa: 8 }).subscribe();
    http.expectOne(r => r.url.endsWith('/students/me') && r.method === 'PUT').flush({});
  });
});
