import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarChat } from './navbar-chat';

describe('NavbarChat', () => {
  let component: NavbarChat;
  let fixture: ComponentFixture<NavbarChat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarChat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarChat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
