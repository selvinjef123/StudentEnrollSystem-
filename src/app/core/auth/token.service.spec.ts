import { TestBed } from '@angular/core/testing';
import { TokenService } from './token.service';

describe('TokenService', () => {
  let service: TokenService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenService);
  });

  afterEach(() => localStorage.clear());

  it('stores and removes token and role', () => {
    service.setToken('token');
    service.setRole('Admin');
    expect(service.getToken()).toBe('token');
    expect(service.getRole()).toBe('Administrator');
    service.removeToken();
    expect(service.getToken()).toBeNull();
  });

  it('extracts role from JWT', () => {
    const payload = btoa(JSON.stringify({ role: 'Student', exp: 4102444800 }));
    service.setToken(`header.${payload}.signature`);
    expect(service.getRole()).toBe('Student');
  });

  it('reports and validates token expiration', () => {
    expect(service.hasToken()).toBe(false);
    const payload = btoa(JSON.stringify({ exp: 4102444800 }));
    service.setToken(`header.${payload}.signature`);
    expect(service.hasToken()).toBe(true);
  });

  it('removes expired or malformed tokens', () => {
    const expired = btoa(JSON.stringify({ exp: 1 }));
    service.setToken(`header.${expired}.signature`);
    expect(service.hasToken()).toBe(false);
    service.setToken('not-a-jwt');
    expect(service.hasToken()).toBe(false);
  });
});
