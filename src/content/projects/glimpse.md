---
title: Glimpse
summary: A desktop assistant you talk to while it looks at your screen. It answers out loud and points at things with glowing arrows and circles, using whichever AI you choose, including models running entirely on your own computer.
years: "2026"
role: Solo project · open source (MIT)
status: in progress
callout: Free download for Windows, Mac and Linux
repo: https://github.com/jtschet1/glimpse
download:
  url: https://github.com/jtschet1/glimpse#download
  platforms: Windows, Mac and Linux
highlights:
  - "Plug in Claude, OpenAI, Gemini, OpenRouter, Ollama or LM Studio"
  - "Mic and screen start off every launch, and speech never leaves your computer"
  - "Marks step aside while you scroll, then land back on what they point at"
tags: [TypeScript, Electron, Whisper, Kokoro TTS, Claude API, Ollama, GitHub Actions]
cover: ../../assets/projects/glimpse.jpg
coverAlt: Two Glimpse windows. The talk window has a glowing orb as its Stop button, the reply "I put a reply in the box.", and red Mic off and Not sharing switches. Beside it, a copy box holds a drafted thank-you note to Linda with a Copy button.
featured: true
order: 2
---

## What it does

Tap the glowing orb and just talk. Glimpse takes a screenshot of the screen you're looking at, works out what you're asking, and **answers out loud** while drawing on your screen like a glowing marker: an arrow to the button, a circle around the field, a box around the paragraph. It's like a patient friend helping over a screen share. When you need to type something longer (an email, a search, a command), it puts the text in a box with a Copy button.

It's built for people who find computers confusing, and for the helper who sets it up for them. There's one big button and no typing or menus, and it's told to recognise common scams (fake virus pop-ups, gift-card requests, "call this number") and calmly warn about them.

## How it works

1. **Listening:** voice activity detection (Silero) notices when you start and stop talking, so there's nothing to hold down, and you can interrupt just by speaking.
2. **Transcribing:** Whisper turns speech into text **on your computer**.
3. **Asking:** the words and one screenshot go to the AI you picked. It replies in a structured format: what to say, where to draw marks, and any text to copy.
4. **Answering:** the Kokoro voice, also local, reads the reply sentence by sentence while the rest is still streaming in. A see-through, click-through overlay draws the marks over whatever app you're using, stroke by stroke.

## Details I'm happy with

- **Any AI, including fully local.** Claude gets its own adapter, with tool use and prompt caching. OpenAI, Gemini, OpenRouter, Ollama, LM Studio and any OpenAI-compatible server share a second one that asks for JSON, speaks from the partial reply as it streams, and falls back when a server can't enforce a schema. With a local model, nothing leaves the computer: speech, screenshots and the AI all run on it.
- **Marks that stay on target.** When you scroll or drag a window, the marks fade out, and once the page is still they come back exactly on what they pointed at. The overlay finds each mark's patch of screen again with a quick search at quarter size and then an exact one at full size, leaving its own drawings out of the comparison. It all happens on the computer, only while marks are showing, and one switch turns it off.
- **Privacy you can see.** Mic and Screen start **off** at every launch, bright green when on and red when off. A green edge flashes whenever Glimpse looks at the screen, and turning Screen off starts a fresh conversation, so nothing it saw before is ever sent again. API keys are stored encrypted, and an optional log keeps an exact copy of every request so you can check for yourself.
- **Three platforms from one push.** GitHub Actions builds a Windows installer, Mac disk images for Apple silicon and Intel, and a Linux `.deb` and AppImage on every push. Tagging a version publishes the release, with its notes, once all three pass. Each build ships only its own platform's speech-engine binaries.
- **A look worth opening.** Glass panels, an orb that breathes while it listens, follows your voice and swirls while it thinks, and six color palettes, applied live to every window.

## Where it stands

**Version 0.2.0** is out for Windows, Mac and Linux, free and MIT-licensed. The installers aren't signed with paid Apple or Microsoft certificates yet, so the first launch shows a warning the README walks through. Linux needs an X11 session for now, speech is English only, and the Mac and Windows builds are newer and less tested than Linux.
