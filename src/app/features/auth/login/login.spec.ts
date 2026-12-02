import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([]), { provide: AuthService, useValue: { login: vi.fn() } }],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('navigates administrators to admin dashboard', () => {
    const auth = TestBed.inject(AuthService) as unknown as { login: ReturnType<typeof vi.fn> };
    auth.login.mockReturnValue(of({ token: 'x', role: 'Administrator', name: 'A', email: 'a', expiresAt: '' }));
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.onLogin();
    expect(navigate).toHaveBeenCalledWith(['/admin/dashboard']);
  });

  it('navigates students to student dashboard', () => {
    const auth = TestBed.inject(AuthService) as unknown as { login: ReturnType<typeof vi.fn> };
    auth.login.mockReturnValue(of({ token: 'x', role: 'Student', name: 'S', email: 's', expiresAt: '' }));
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.onLogin();
    expect(navigate).toHaveBeenCalledWith(['/student/dashboard']);
  });

  it('uses detail before message and fallback', () => {
    const auth = TestBed.inject(AuthService) as unknown as { login: ReturnType<typeof vi.fn> };
    auth.login.mockReturnValue(throwError(() => ({ error: { detail: 'Detail', message: 'Message' } })));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    component.onLogin();
    expect(component.errorMessage).toBe('Detail');
    expect(component.isLoading).toBe(false);

    auth.login.mockReturnValue(throwError(() => ({ error: { message: 'Message' } })));
    component.onLogin();
    expect(component.errorMessage).toBe('Message');
  });
});
