---
id: 3f6b2a1e-8c4d-4e9a-b1f7-2d5c9e8a7b10
title: Huddle Notes: A Free Meeting Recorder That Doesn't Join Your Call
date: Sun Dec 13 2026
duration: 6 min
categories: tools, ai
---

Hi reader. If you've used tl;dv, Otter or Fireflies, you know the drill: a bot joins your meeting, everyone sees "Notetaker has joined", and somebody asks who invited it. I wanted the notes without the bot, without a monthly fee, and without my calls living on someone else's server. So I built **Huddle Notes**, a Chrome extension that records the meeting from my own browser and turns it into a transcript, a summary and action items.

### What it does

1. You join your call in a browser tab: Google Meet, Zoom on the web, Teams on the web, anything.
2. You click **Start recording** (or press **Alt+Shift+R**). The icon shows `REC`.
3. While you talk, a live transcript fills in.
4. When the call ends, you click **Stop & transcribe**, and the Meetings page opens with the transcript, a summary and the action items.

Nobody else in the call sees a bot, because there isn't one. The extension records the tab's audio plus your microphone, right from Chrome.

### How it works under the hood

**Recording.** Chrome extensions can capture a tab's audio with the `tabCapture` permission. The recorder runs in an offscreen document (Manifest V3 doesn't let a service worker hold a media stream), mixes the tab audio with your mic, and saves WebM/Opus audio in parts, about 2.4 MB per 10 minutes.

Saving in parts turned out to matter a lot. Each part is uploaded on its own, which keeps every upload under the 25 MB file limit on free transcription tiers. If a run fails halfway, it picks up where it stopped instead of starting over.

**Live transcript.** While you record, Chrome's built-in speech recognition (`webkitSpeechRecognition`) transcribes the call as it happens. It needs no API key and no download. By default it uses Chrome's speech service, and there's an "on this computer" mode that keeps the audio on your machine once Chrome has downloaded a language pack.

**A better transcript after the call.** If you add an API key, you can have Whisper redo the transcript once the call ends. It's more accurate, and you can give it a list of names and jargon ("Skolnest, Inertia, Paystack") so it spells them right. The extension also filters out the phrases Whisper tends to invent during silence.

**Summaries.** An AI model writes the summary and action items. Long meetings are summarised in chunks first and then combined, so they stay inside free-tier token limits.

**Me vs. Others.** Turn on **Label who spoke** and your mic and the meeting audio are recorded as two separate tracks, so the transcript reads `Me:` and `Others:`. Use headphones for this, or the meeting audio leaks into your mic and gets transcribed twice.

### Bring your own AI

You choose the provider in Settings:

- **Groq**, which has a free tier. This is what I use.
- **OpenAI**.
- **Custom**: any OpenAI-compatible server, for example a local `faster-whisper-server` with Ollama, for notes that never leave your computer.

The free Groq tier is rate-limited, so on long calls you might see "rate limiting, retrying in Ns". The extension waits and retries on its own, and parts that are already done are never sent twice.

### Desktop apps too

If the call is in the Zoom or Teams desktop app instead of a browser tab, you have two options:

- **Computer audio**: Chrome asks what to share; pick the entire screen and turn on system audio. It records everything your computer plays, so mute your music.
- **An audio input like BlackHole**: a one-time setup on macOS that routes only the meeting app's sound into Huddle Notes.

### Your data stays yours

Meetings, audio, transcripts and summaries are stored only in your browser, in IndexedDB. Audio leaves your machine only when it's sent to the transcription service you picked, and with a local server it doesn't leave at all.

### Limits

- Whisper doesn't tell speakers apart, so beyond Me/Others there are no speaker names.
- Chrome shows its "sharing this tab" banner while recording. That's expected; only audio is saved.
- If you close the computer-audio window mid-call, you lose the last unsaved part.

### Try it

Huddle Notes is free and runs in Chrome, Brave, Edge, Arc and other Chromium browsers. Grab it from [GitHub](https://github.com/abdielwilsn/huddle-notes), load it as an unpacked extension, add a free Groq key if you want summaries, and you're set.

If you try it, tell me what breaks. That's how it gets better.
