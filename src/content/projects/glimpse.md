---
title: Glimpse
summary: A desktop assistant you talk to while it looks at your screen. It answers out loud and points at things with arrows and circles, using whichever AI you choose, including models running entirely on your own computer.
years: "2026"
role: Solo project
status: in progress
repo: https://github.com/jtschet1/glimpse
highlights:
  - "Plug in Claude, OpenAI, Gemini, OpenRouter, Ollama or LM Studio"
  - "Speech in and out stays local, with Whisper and Kokoro"
  - "Draws arrows and circles right on top of whatever app you're using"
tags: [TypeScript, Electron, Whisper, Kokoro TTS, Claude API, Ollama]
cover: ../../assets/projects/glimpse.jpg
coverAlt: Illustration of Glimpse at work. A hand-drawn orange circle and arrow point to a settings gear in an app window, while the Glimpse pill at the bottom says "Click the gear I circled."
featured: true
order: 2
---

## What it does

Press the big button and just talk. Glimpse takes a screenshot of the screen you're looking at, works out what you're asking, and **answers out loud** while drawing on your screen: an arrow to the button, a circle around the field, a box around the paragraph. It's like a patient friend helping over a screen share. When you need to type something longer (an email, a search, some code), it puts the text in a box with a Copy button.

It's built for people who get stuck on computers, so it's also told to recognise common scams (fake virus pop-ups, gift-card requests, "call this number") and to calmly warn about them.

## How it works

1. **Listening:** voice activity detection (Silero) notices when you start and stop talking, so there's no button to hold, and you can interrupt just by speaking.
2. **Transcribing:** Whisper turns speech into text **on your computer**.
3. **Asking:** the words and one screenshot go to the AI you picked. It replies in a structured format: what to say, where to draw marks, and any text to copy.
4. **Answering:** the Kokoro voice, also local, reads the reply sentence by sentence while the rest is still streaming in. A see-through, click-through overlay draws the marks over whatever app you're using.

## Details I'm happy with

- **Any AI, including fully local.** One adapter layer covers Claude (with tool use and prompt caching), OpenAI, Gemini, OpenRouter and any OpenAI-compatible server, including Ollama and LM Studio. With a local model, nothing leaves the computer: speech, screenshots and the AI all run on it.
- **Privacy you can check.** Mic and Screen switches work like a video call's, every screenshot flashes a blue edge so you always know when Glimpse looked, and API keys are stored encrypted. An optional privacy log keeps an exact copy of everything sent to the AI, so you can see for yourself.
- **Marks that land where they should.** Every provider sees the screen at a different resolution and uses a different coordinate scale. A shared layer converts each one's coordinates back to real screen positions and checks them before anything is drawn.

## Where it stands

Glimpse runs and packages on Linux (X11) as a `.deb` and an AppImage. Next up: Wayland support, Windows and macOS installers with the speech models bundled, and measuring how accurately each provider's models point at things.
