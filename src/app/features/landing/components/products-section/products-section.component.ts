import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Product } from '../../../../core/models/product.model';
import { Availability, AverageWeight, ProductStatus, Season } from '../../../../core/enums';
import { ProductCardComponent } from '../../../../shared/components/product-card/product-card.component';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-products-section',
  imports: [ProductCardComponent, RouterLink],
  templateUrl: './products-section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsSectionComponent {
  readonly title = 'Nuestro Pescado Fresco: Bagre, Bocachico y más';
  readonly products: Product[] = [
    {
      id: '1',
      title: 'Bagre',
      summary: 'Pescado de río de carne blanca y suave, ideal para freír o sudar.',
      images: [
        {
          ariaLabel: 'Pescado de río de carne blanca y suave, ideal para freír o sudar.',
          src: 'https://placehold.co/600x400',
        },
      ],
      price: 100,
      status: ProductStatus.AVAILABLE_FRESH,
      averageWeight: AverageWeight.LOW,
      season: Season.ALL_YEAR,
      availability: Availability.LOW
    },
    {
      id: '2',
      title: 'Bocachico',
      summary: 'Pescado de río, de sabor intenso y textura firme, perfecto para asar.',
      images: [
        {
          ariaLabel: 'Pescado de río de carne blanca y suave, ideal para freír o sudar.',
          src: 'https://placehold.co/600x400',
        },
      ],
      price: 200,
      status: ProductStatus.AVAILABLE_FRESH,
      averageWeight: AverageWeight.LOW,
      season: Season.ALL_YEAR,
      availability: Availability.LOW
    },
    {
      id: '3',
      title: 'Mojarra',
      summary: 'Pescado de río, versátil y delicioso, ideal para freír entera o en filetes.',
      images: [
        {
          ariaLabel: 'Pescado de río de carne blanca y suave, ideal para freír o sudar.',
          src: 'https://placehold.co/600x400',
        },
      ],
      price: 300,
      status: ProductStatus.AVAILABLE_FRESH,
      averageWeight: AverageWeight.LOW,
      season: Season.ALL_YEAR,
      availability: Availability.LOW
    },
  ];
  readonly button = {
    title: 'Más productos',
    href: 'productos',
  };
}
