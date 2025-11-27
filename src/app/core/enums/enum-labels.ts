import { Availability, AverageWeight, ProductStatus, Season } from './index';

// Product Status Labels
export const PRODUCT_STATUS_LABELS = new Map<ProductStatus, string>([
  [ProductStatus.AVAILABLE_FRESH, 'Disponible Fresco'],
  [ProductStatus.AVAILABLE_FROZEN, 'Disponible Congelado'],
  [ProductStatus.AVAILABLE_SALTED, 'Disponible Salado'],
  [ProductStatus.AVAILABLE, 'Disponible'],
  [ProductStatus.OUT_OF_SEASON, 'Fuera de Temporada'],
  [ProductStatus.AVAILABLE_IN_SEASON, 'Disponible en Temporada'],
  [ProductStatus.OUT_OF_STOCK, 'Agotado'],
  [ProductStatus.UNAVAILABLE, 'No Disponible'],
]);

export const AVERAGE_WEIGHT_LABELS = new Map<AverageWeight, string>([
  [AverageWeight.LOW, 'Menos de 0.5 kg'],
  [AverageWeight.MEDIUM_LOW, '0.6 - 1.5 kg'],
  [AverageWeight.MEDIUM, '1.6 - 3.5 kg'],
  [AverageWeight.MEDIUM_HIHG, '3.6 - 5.5 kg'],
  [AverageWeight.HIHG, 'Más de 5.6 kg'],
]);

export const SEASON_LABELS = new Map<Season, string>([
  [Season.ALL_YEAR, 'Todo el año'],
  [Season.EASTER_WEEK, 'Semana Santa'],
  [Season.END_YEAR, 'Fin de año'],
  [Season.BEGINNING_YEAR, 'Inicio de año'],
  [Season.HALF_YEAR, 'Mitad de año'],
]);

export const AVALIABILITY_LABELS = new Map<Availability, string>([
  [Availability.LOW, 'Baja'],
  [Availability.MEDIUM, 'Media'],
  [Availability.HIHG, 'Alta'],
]);

// Utility function to get the label from any enum-labels Map
export function getEnumLabel<T extends string>(
  map: Map<T, string>,
  value: T | undefined | null,
): string {
  if (!value) return 'Sin especificar';
  return map.get(value) ?? value;
}
