import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsFacade } from '../../products.facade';
import {
  PRODUCT_STATUS_LABELS,
  AVALIABILITY_LABELS,
  SEASON_LABELS,
  AVERAGE_WEIGHT_LABELS,
} from '../../../../core/enums/enum-labels';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';

@Component({
  selector: 'app-products-detail',
  imports: [SvgIconComponent],
  templateUrl: './products-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsDetailComponent {
  readonly productStatus = PRODUCT_STATUS_LABELS;
  readonly productAvaliability = AVALIABILITY_LABELS;
  readonly productSeason = SEASON_LABELS;
  readonly productWeight = AVERAGE_WEIGHT_LABELS;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private viewportScroller = inject(ViewportScroller);
  private productsFacade = inject(ProductsFacade);

  private params = toSignal(this.route.paramMap);

  public product = computed(() => {
    const id = this.params()?.get('id');
    if (!id) return undefined;

    this.viewportScroller.scrollToPosition([0, 0]);
    return this.productsFacade.getProductsById(id);
  });

  constructor() {
    effect(() => {
      if (this.params() && !this.product()) {
        this.router.navigate(['/productos']);
      }
    });
  }

  formatearTexto(contenido: string): string {
    return contenido
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
  }
}
