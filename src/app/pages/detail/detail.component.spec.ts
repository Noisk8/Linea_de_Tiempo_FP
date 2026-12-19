import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { DetailComponent } from './detail.component';

beforeAll(() => {
  if (!('IntersectionObserver' in globalThis)) {
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe('DetailComponent', () => {
  let fixture: ComponentFixture<DetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailComponent],
      providers: [
        provideTranslateService({ defaultLanguage: 'es' }),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'alberto-lleras-1962' })) }
        },
        { provide: Router, useValue: { navigate: () => Promise.resolve(true) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DetailComponent);
    fixture.detectChanges();
  });

  it('renders the editorial image after the configured paragraph inside the article text', () => {
    const text = fixture.nativeElement.querySelector('.detail-text') as HTMLElement;
    const children = Array.from(text.children);
    const paragraphIndexes = children
      .map((el, index) => (el.tagName === 'P' ? index : -1))
      .filter((index) => index >= 0);

    expect(paragraphIndexes.length).toBe(5);

    const figure = text.querySelector('.editorial-cutout') as HTMLElement | null;
    expect(figure).toBeTruthy();

    const figureIndex = children.indexOf(figure as HTMLElement);
    // editorialImageAfterIndex is 2: the figure must follow the 3rd paragraph
    expect(figureIndex).toBeGreaterThan(paragraphIndexes[2]);
    expect(figureIndex).toBeLessThan(paragraphIndexes[3]);
  });

  it('renders the portrait in the header and keeps sources after the article', () => {
    const header = fixture.nativeElement.querySelector('.detail-header') as HTMLElement;
    const body = fixture.nativeElement.querySelector('.detail-body') as HTMLElement;
    const sources = fixture.nativeElement.querySelector('.detail-sources') as HTMLElement;

    expect(header.querySelector('.detail-portrait')).toBeTruthy();
    expect(body.querySelector('.detail-portrait')).toBeNull();
    expect(body.compareDocumentPosition(sources) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('renders the gallery as a mosaic with the first image featured at the end of the text', () => {
    const text = fixture.nativeElement.querySelector('.detail-text') as HTMLElement;
    const figures = text.querySelectorAll('.editorial-gallery figure');

    expect(figures.length).toBe(2);
    expect(figures[0].classList.contains('featured')).toBe(true);
    expect(figures[1].classList.contains('featured')).toBe(false);
  });
});
