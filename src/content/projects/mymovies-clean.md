---
title: "MyMovies: Movie Catalog App (Flutter)"
description: "Flutter mobile app for browsing Now Playing movies, searching titles, viewing synopses and cast details, and managing local favorites."
category: "it"
tags: ["Flutter", "Dart", "Provider", "REST API"]
image: "/images/mymovies-cover.png"
showImageInDetail: false
galleryLayout: "mobile"
gallery:
  - src: "/images/mymovies-home.png"
    caption: "1. Home (Now Playing)"
  - src: "/images/mymovies-search.png"
    caption: "2. Movie Search"
  - src: "/images/mymovies-detail.png"
    caption: "3. Movie Details & Cast"
order: 3
---

## Overview
A **Flutter** mobile application (Dart SDK `>=3.0.0`) with a dark Material 3 UI, organized into `core`, `models`, `data` (datasource & repository), `providers`, and `screens` layers.

## Screens & Features
1. **Login Screen:** Sign-in form validating email formatting and minimum 6-character password length.
2. **Home (Now Playing):** Displays currently playing movies with posters, ratings, release years, short overviews, and quick favorite toggles.
3. **Movie Search:** Asynchronous title search with loading and error state handling.
4. **Movie Details & Cast:** Shows backdrop banners, posters, rating scores, release dates, runtime, genres, synopses, and cast lists.
5. **Favorites List:** Persists favorite movies locally on the device using `SharedPreferences`.

## Tech Stack
Uses `provider` for state management, `http` for TMDB API communication, `cached_network_image` for poster caching and loading, and `google_fonts`.
