---
title: Chess Profile App
summary: A Chess.com player lookup for comparing ratings, winning streaks, and game records.
url: https://chessprofile.vercel.app
source: https://github.com/rickydefazio/chess-profile
category: Personal
order: 4
screenshot: ../../../img/portfolio/chessprofile.png
alt: Chess Profile search field and a player card with rating, win streak, wins, draws, and losses
color: violet
---

## Looking up a player

I built Chess Profile to make it easy to look up a friend's chess record. A player's rating and winning streak can vary across game modes, so the app groups those numbers with wins, draws, and losses for the selected mode.

## Getting the data

The React interface sends the search to a Next.js API route. That keeps the work of fetching Chess.com data and calculating streaks separate from the code that draws the charts. The app caches player data in Firestore so repeat searches can reuse earlier results.
