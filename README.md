# AnimeVerse World — Renovated

This renovation keeps the original AnimeVerse World identity and upgrades its discovery experience.

## Included
- Modern responsive purple/blue design
- Live anime search and popular-title catalog through the public Jikan API
- Anime posters, title details, synopsis, and genre filtering
- Browser-local watchlist
- Official external provider links (Crunchyroll, Netflix, Hulu)
- Local preferences for language, preferred audio/subtitles, autoplay, auto-next, intro/outro preferences
- Privacy and casting guidance

## Important playback limitation
This is an anime discovery website, not a video hosting or streaming service. It does not contain episode files or embed unauthorized streams. The title detail panel offers an official Crunchyroll search link; availability, subscription, audio and subtitle tracks depend on each provider and region. The saved playback preferences are preferences only and do not control an external player.

## Data and artwork
Anime metadata and poster artwork are loaded from the Jikan API, which provides MyAnimeList data. An internet connection is required. API availability and rate limits are controlled by Jikan. If the catalog cannot load, retry later.

## Run locally
1. Extract the ZIP.
2. Open the `AnimeVerse-World` folder in VS Code.
3. Open `index.html` using Live Server, or publish the folder to GitHub Pages.

## Privacy
The watchlist and preferences are stored in local browser storage. The site makes requests to Jikan to retrieve anime data and opens external provider sites when visitors choose to do so. No AnimeVerse account or backend is included.

