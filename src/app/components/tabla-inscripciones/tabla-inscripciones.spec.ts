import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TablaInscripciones } from './tabla-inscripciones';

describe('TablaInscripciones', () => {
  let component: TablaInscripciones;
  let fixture: ComponentFixture<TablaInscripciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaInscripciones],
    }).compileComponents();

    fixture = TestBed.createComponent(TablaInscripciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
