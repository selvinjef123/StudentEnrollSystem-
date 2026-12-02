import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('logs in and stores token and role', () => {
    const tokenService = TestBed.inject(TokenService);
    const response = { token: 'abc', role: 'Administrator', name: 'A', email: 'a@b.com', expiresAt: '' };
    service.login({ email: 'a@b.com', password: 'pass' }).subscribe(value => expect(value).toEqual(response));
    const req = http.expectOne(r => r.url.endsWith('/auth/login'));
    expect(req.request.method).toBe('POST');
    req.flush(response);
    expect(tokenService.getToken()).toBe('abc');
  });

  it('registers and logs out', () => {
    service.register({ name: 'A', email: 'a@b.com', password: 'pass', department: 'CSE', age: 20, cgpa: 8 }).subscribe();
    const register = http.expectOne(r => r.url.endsWith('/auth/register'));
    register.flush({ message: 'ok' });
    const token = TestBed.inject(TokenService);
    token.setToken('x');
    service.logout();
    expect(token.getToken()).toBeNull();
  });
});
