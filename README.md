# Quran Journey

A personal Quran memorization, adaptive revision, daily reading, and Mushaf companion.

## Core principles
- The learner chooses new memorization pages.
- Revision scheduling adapts to page ratings: Green / Yellow / Red.
- Daily reading (Wird) progresses through Juz 1–30 and continues without resetting after missed days.
- Mushaf display: Madinah Mushaf, Hafs 'an Asim, Uthmani script, 604 pages.
- Audio: Sheikh Mahmoud Khalil Al-Husary (Murattal, Hafs).
- Quran content must come from a verified source and must never be altered.

## MVP phases
1. App shell + dashboard.
2. User-selected memorization and page tracking.
3. Adaptive review scheduler.
4. Daily Juz reading tracker.
5. Mushaf page reader + audio integration.
6. Tests, backups, deployment.

## Stack (initial proposal)
React + TypeScript + Vite; local-first storage initially; Supabase only after the core workflow is validated.

## Quran data
Use verified Madinah Mushaf page assets and authenticated/authorized Quran metadata and audio sources. Do not redistribute source assets until usage terms are verified.
