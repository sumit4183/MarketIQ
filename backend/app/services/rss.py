import feedparser
from datetime import datetime
from dateutil import parser
from bs4 import BeautifulSoup
from typing import List, Dict

class RSSService:
    # Free financial news feeds
    FEEDS = {
        "Yahoo Finance": "https://finance.yahoo.com/news/rssindex",
        "CNBC Finance": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664",
        "MarketWatch": "http://feeds.marketwatch.com/marketwatch/topstories/",
        "Investing.com": "https://www.investing.com/rss/news.rss",
        "NYT Business": "https://rss.nytimes.com/services/xml/rss/nyt/Business.xml",
        "Seeking Alpha": "https://seekingalpha.com/feed.xml",
        "Financial Times": "https://www.ft.com/?format=rss",
        "The Economist": "https://www.economist.com/finance-and-economics/rss.xml",
        "Business Insider": "https://markets.businessinsider.com/rss/news"
    }

    @staticmethod
    def clean_summary(html_content: str) -> str:
        if not html_content:
            return ""
        soup = BeautifulSoup(html_content, "html.parser")
        return soup.get_text()[:500] + "..." if len(soup.get_text()) > 500 else soup.get_text()

    @staticmethod
    def fetch_news() -> List[Dict]:
        articles = []
        for source, url in RSSService.FEEDS.items():
            try:
                feed = feedparser.parse(url)
                for entry in feed.entries[:20]: # Increased limit to 20
                    published = datetime.now().astimezone() # Default to now (aware)
                    if hasattr(entry, 'published'):
                        try:
                            dt = parser.parse(entry.published)
                            if dt.tzinfo is None:
                                dt = dt.astimezone() # Make aware if naive
                            published = dt
                        except:
                            pass
                    
                    articles.append({
                        "title": entry.title,
                        "url": entry.link,
                        "source": source,
                        "summary": RSSService.clean_summary(entry.get('summary', '')),
                        "published_at": published
                    })
            except Exception as e:
                print(f"Error fetching {source}: {e}")
        
        # Sort by date desc
        articles.sort(key=lambda x: x['published_at'], reverse=True)
        
        # Filter out articles older than 7 days
        cutoff = datetime.now().timestamp() - (7 * 24 * 60 * 60)
        recent_articles = [a for a in articles if a['published_at'].timestamp() > cutoff]
        
        return recent_articles

    @staticmethod
    async def fetch_and_store_news(db) -> int:
        from app.models.news import NewsItem
        from app.services.sentiment_analysis import SentimentService
        from sqlalchemy import select
        
        import asyncio
        loop = asyncio.get_running_loop()
        articles = await loop.run_in_executor(None, RSSService.fetch_news)
        count = 0
        new_items_data = []

        for article in articles:
            # Check if exists
            result = await db.execute(select(NewsItem).filter(NewsItem.url == article['url']))
            if result.scalars().first():
                continue
                
            # Analyze sentiment
            sentiment = SentimentService.analyze(article['title'])
            
            news_item = NewsItem(
                title=article['title'],
                url=article['url'],
                source=article['source'],
                summary=article['summary'],
                published_at=article['published_at'],
                sentiment_score=str(round(sentiment['score'], 2)),
                sentiment_label=sentiment['label']
            )
            db.add(news_item)
            
            new_items_data.append({
                "title": news_item.title,
                "source": news_item.source,
                "summary": news_item.summary,
                "sentiment_label": news_item.sentiment_label,
                "sentiment_score": news_item.sentiment_score,
                "url": news_item.url,
                "published_at": news_item.published_at,
                "obj": news_item
            })
            count += 1
        
        if count > 0:
            await db.flush()
            for item in new_items_data:
                item['id'] = str(item['obj'].id)

        await db.commit()
        
        # Update snapshot
        await SentimentService.create_snapshot(db)
        
        # Add to Vector Store
        if new_items_data:
            try:
                from app.services.vector_store import VectorStore
                docs = []
                metadatas = []
                ids = []
                
                for item in new_items_data:
                    content = f"Title: {item['title']}\nSource: {item['source']}\nSummary: {item['summary']}\nSentiment: {item['sentiment_label']} ({item['sentiment_score']})"
                    docs.append(content)
                    metadatas.append({
                        "url": item['url'],
                        "source": item['source'],
                        "published_at": str(item['published_at']),
                        "timestamp": item['published_at'].timestamp(),
                        "sentiment": item['sentiment_label'],
                        "title": item['title']
                    })
                    ids.append(item['id'])
                
                VectorStore.add_documents(docs, metadatas, ids)
                print(f"Added {len(docs)} documents to Vector Store")
                
            except Exception as e:
                print(f"Vector Store Error: {e}")
        
        return count
