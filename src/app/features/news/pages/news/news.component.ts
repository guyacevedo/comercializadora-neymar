import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NEWS_DATA } from '../../data/news.data';
import { ViewportScroller } from '@angular/common';
import { SvgIconComponent } from '../../../../shared/icons/svg-icon.component';
import { NewsItem } from '../../../../core/models/news-item.model';
import { NewsCardComponent } from '../../../../shared/components/news-card/news-card.component';

@Component({
  selector: 'app-news',
  imports: [NewsCardComponent, SvgIconComponent],
  templateUrl: './news.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsComponent {
  private viewportScoller = inject(ViewportScroller);
  news: NewsItem[] = NEWS_DATA;

  readonly itemsPerPage = signal(9);
  readonly currentPage = signal(1);

  readonly totalPages = computed(() => {
    return Math.ceil(this.news.length / this.itemsPerPage());
  });

  readonly displayedNews = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage();
    const endIndex = startIndex + this.itemsPerPage();
    return this.news.slice(startIndex, endIndex);
  });

  readonly pages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const sideWidth = 1; // pages on each side of current
    const pages: (number | string)[] = [];
    if (total <= 1) {
      return [];
    }

    pages.push(1);

    if (current > sideWidth + 2) {
      pages.push('...');
    }

    const startPage = Math.max(2, current - sideWidth);
    const endPage = Math.min(total - 1, current + sideWidth);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (current < total - sideWidth - 1) {
      pages.push('...');
    }

    if (total > 1) {
      pages.push(total);
    }

    const uniquePages = [...new Set(pages)];
    return uniquePages;
  });

  // Pagination
  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((page) => page + 1);
      this.viewportScoller.scrollToPosition([0, 0]);
    }
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((page) => page - 1);
      this.viewportScoller.scrollToPosition([0, 0]);
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
      this.viewportScoller.scrollToPosition([0, 0]);
    }
  }
}
