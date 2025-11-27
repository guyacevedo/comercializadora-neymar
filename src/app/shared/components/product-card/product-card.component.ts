import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  AVALIABILITY_LABELS,
  AVERAGE_WEIGHT_LABELS,
  PRODUCT_STATUS_LABELS,
  SEASON_LABELS,
} from '../../../core/enums/enum-labels';
import { Product } from '../../../core/models/product.model';
import { Availability, AverageWeight, ProductStatus, Season } from '../../../core/enums/index';
import { RouterLink } from '@angular/router';
import { APP_SHARED_INFO } from '../../../core/config/app-info';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  product = input<Product>({
    id: '',
    title: '',
    summary: '',
    images: [
      {
        ariaLabel: '',
        src: '',
      },
    ],
    price: 0,
    status: ProductStatus.UNAVAILABLE,
    averageWeight: AverageWeight.LOW,
    season: Season.ALL_YEAR,
    availability: Availability.LOW,
  });
  readonly productStatus = PRODUCT_STATUS_LABELS;
  readonly productAvaliability = AVALIABILITY_LABELS;
  readonly productSeason = SEASON_LABELS;
  readonly productWeight = AVERAGE_WEIGHT_LABELS;
  readonly telefono = APP_SHARED_INFO.contact.phone;
}
