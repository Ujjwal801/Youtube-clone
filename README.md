# YouTube Clone (Frontend)

A simple frontend YouTube clone built with plain HTML, CSS, and vanilla JavaScript. No frameworks or backend setup required.

## Features

- Responsive video grid layout for desktop, tablet, and mobile screens
- Search by video title or channel name
- Category filtering (`All`, `Music`, `Coding`, `Gaming`, `Education`, `News`)
- Collapsible sidebar navigation (`Home`, `Trending`, `Subscriptions`, `Library`, `History`, `Liked videos`)
- Video watch page with HTML5 player, description, and "Up next" sidebar
- Interactive like, save to library, channel subscribe, share, and comment support (stored in `localStorage`)
- Add Video modal (`+` button) to post new video cards to the feed
- Notification dropdown in the header

## Project Files

- `index.html` - Page layout, home grid, watch view, and add-video modal
- `style.css` - Styling and responsive breakpoints
- `data.js` - Sample video list, thumbnails, video URLs, and starter comments
- `script.js` - Filtering, navigation, player switching, and `localStorage` state

## How to Run

1. Download or clone this folder.
2. Open `index.html` directly in any web browser (or use a local server like VS Code Live Server).

## Notes

- Thumbnails use placeholder images from Picsum and sample MP4 clips from Google's sample video bucket, so an internet connection is needed for media playback.
- Likes, subscriptions, saved videos, watch history, comments, and added videos are persisted in the browser's `localStorage`.
