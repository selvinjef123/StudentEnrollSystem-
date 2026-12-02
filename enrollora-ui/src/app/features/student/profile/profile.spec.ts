import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Profile } from './profile';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { StudentProfileService } from './profile.service';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profile],
      providers: [{ provide: StudentProfileService, useValue: { getMe: vi.fn(), updateMe: vi.fn() } }],
    }).compileComponents();

    const service = TestBed.inject(StudentProfileService) as unknown as Record<string, ReturnType<typeof vi.fn>>;
    service['getMe'].mockReturnValue(of({
      studentId: 1, name: 'Sam Student', email: 'sam@test.com', department: 'CSE',
      age: 20, cgpa: 8.5, status: 1, registeredAt: '', reviewedAt: null,
    }));
    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.initials()).toBe('SS');
  });

  it('supports edit, cancel, and save', () => {
    component.enableEdit();
    expect(component.isEditing()).toBe(true);
    component.editForm.name = 'Alex Smith';
    component.cancelEdit();
    expect(component.isEditing()).toBe(false);
    expect(component.editForm.name).toBe('Sam Student');

    const service = TestBed.inject(StudentProfileService) as unknown as { updateMe: ReturnType<typeof vi.fn> };
    service.updateMe.mockReturnValue(of({
      studentId: 1, name: 'Alex Smith', email: 'sam@test.com', department: 'CSE',
      age: 20, cgpa: 9, status: 1, registeredAt: '', reviewedAt: null,
    }));
    component.enableEdit();
    component.editForm.name = 'Alex Smith';
    component.saveProfile();
    expect(component.profile()?.name).toBe('Alex Smith');
    expect(component.successMessage()).toContain('updated');
  });
});
