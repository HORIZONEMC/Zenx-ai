# ZENX AI

A mobile-friendly AI creative studio concept for creators.

## Current status

The first responsive frontend preview is committed:
- Dark black and purple visual theme
- Video and image mode selector
- Prompt input and aspect-ratio / quality controls
- Planned starter balance display: 200 credits
- Responsive layout for mobile screens

**Important:** This is currently a frontend preview. Sign-in, account storage, real credit deductions, AI image/video generation, voiceover, and admin tools are not connected yet. The interface does not pretend to generate media until a real provider is securely integrated.

## Planned platform features

- New verified accounts receive 200 starter credits
- Secure server-side credit ledger and generation history
- Admin role with unlimited credits, enforced on the server
- Text-to-video and image-to-video provider integration
- Image and thumbnail generation
- Voiceover, music, captions, and editing workflow
- Discord bonus request workflow (+50 credits after review)

## Security notes

- Provider API keys must stay in server-side secrets, never in browser code.
- Admin privileges must be assigned to a verified account role, not by trusting a client-side email value.
- Discord screenshot submissions must be reviewed and deduplicated before credits are awarded.

## Run locally

Open `index.html` in a browser, or serve the repository with any static web server.

## Project

Repository: https://github.com/HORIZONEMC/Zenx-ai
