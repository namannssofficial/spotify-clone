# Spotify Clone — Web Music Player

A Spotify-inspired web music player UI built using HTML, CSS, and JavaScript. This project recreates the look and feel of a music streaming interface as a frontend development and learning project.

## Features

- Spotify-inspired dark user interface
- Navigation bar with home and search
- Your Library section
- Popular albums section
- Song listing and album collections
- Music player controls
- Play, pause, previous, and next controls
- Seek bar and volume control
- Responsive layout for different screen sizes
- Mobile-style currently playing song card

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML Audio API
- Fetch API
- SVG icons

## Project Structure

```text
Spotify/
├── index.html
├── htmal.html
├── style.css
├── utility.css
├── g.css
├── script.js
├── sd.js
├── README.md
│
├── logo/
│   └── SVG and PNG interface assets
│
└── song/
    ├── songimg/
    ├── folderimg/
    ├── Your Song.mp3
    └── folder/
        └── Album Name.folder/
            ├── songimg/
            ├── Song One.mp3
            └── Song Two.mp3
```

## Adding Your Own Music

The `song/` directory is reserved for personal music files.

### 1. Individual songs

Add MP3 files directly inside:

```text
song/
```

### 2. Album collections

Create an album directory inside:

```text
song/folder/
```

For example:

```text
song/folder/My Album.folder/
```

Add the album's MP3 files and artwork in the corresponding locations.

### 3. Artwork

- `song/songimg/` — individual song artwork
- `song/folderimg/` — album cover artwork
- Album-specific `songimg/` directories — artwork for songs in that album

**Important:** The current JavaScript expects a local server at `http://127.0.0.1:3000` with `/song/` and `/song/folder` endpoints. The frontend alone does not provide these endpoints. A compatible local server and correctly organised music files are required for the music library and playback features to work.

## Running the Project

1. Open the project in VS Code.
2. Set up the compatible local music server.
3. Place your own music and artwork in the expected directories.
4. Start the local server on port `3000`.
5. Open the frontend through a local development server.

## Project Purpose

This is an independent educational project created to practise frontend development, responsive layouts, JavaScript DOM manipulation, audio playback, and working with local music files.

## Disclaimer

This project is not affiliated with, endorsed by, or sponsored by Spotify. Spotify names, trademarks, and branding belong to their respective owners. Use music and artwork that you own or have permission to distribute.