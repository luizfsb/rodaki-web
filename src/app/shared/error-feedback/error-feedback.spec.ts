import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorFeedback } from './error-feedback';

describe('ErrorFeedback', () => {
  let component: ErrorFeedback;
  let fixture: ComponentFixture<ErrorFeedback>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorFeedback],
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorFeedback);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
