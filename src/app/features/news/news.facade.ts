import { Injectable, signal } from '@angular/core';

import { NEWS_DATA } from './data/news.data';
import { NewsItem } from '../../core/models/news-item.model';

@Injectable({
  providedIn: 'root',
})
export class NewsFacade {
  private readonly _news = signal<NewsItem[]>(NEWS_DATA);
  public readonly news = this._news.asReadonly();

  public getNewsById(id: string): NewsItem | undefined {
    const news = this.news().find((product) => product.id === id);
    return news;
  }
}
