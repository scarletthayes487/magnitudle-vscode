# Magnitudle

**Play the daily estimation game from [magnitudle](https://www.magnitudle.net/) without leaving your editor.**

How tall is the Burj Khalifa? How much does a blue whale weigh? One question a day, four choices, one checkable fact. Guess well, keep your streak, and learn the real size of things while your code compiles.

![Magnitudle panel in VS Code](https://raw.githubusercontent.com/scarletthayes487/magnitudle-vscode/main/media/screenshot-panel.png)

## How to play

1. Click the Magnitudle icon in the Activity Bar, or run **Magnitudle: Play Today's Question** from the Command Palette.
2. Read today's question and pick the closest of the four choices.
3. See whether you were right, read the fact behind the answer, and watch your streak and score update.

Your daily answer, streak and score are saved. Close VS Code, come back later, and your answered question is right where you left it. A new question arrives each day.

## What you get

- **One question a day.** Sizes, weights, lengths and counts from the real world: buildings, animals, rivers, planets.
- **Four choices, one fact.** Every answer comes with a short, checkable fact, so even a wrong guess teaches you something.
- **Streak and score.** Correct answers build your streak and add to your score. Both persist between sessions.
- **Practice mode.** Finished today's question? Practice with extra rounds any time, with no effect on your daily streak.
- **Copy my result.** One click copies your result as text, ready to paste into a chat or a commit message.

![Answering a question and reading the fact](https://raw.githubusercontent.com/scarletthayes487/magnitudle-vscode/main/media/screenshot-answered.png)

## Commands

| Command | What it does |
| --- | --- |
| `Magnitudle: Play Today's Question` | Opens the panel on today's daily question |
| `Magnitudle: Practice a Question` | Opens the panel with a random practice question |

## Good to know

- The extension works fully offline. Questions are bundled with the extension; nothing is downloaded.
- No account, no sign-in, no telemetry. Your streak and score live in VS Code's local storage on your machine.
- The panel follows your editor color theme.

## Why estimation?

Most people are bad at guessing sizes because we rarely get feedback. One question a day with an instant fact builds the habit of anchoring: compare the unknown thing to something you know, pick the right power of ten, then refine. It is the same skill behind Fermi estimation, and it transfers to everything from capacity planning to grocery shopping.

## Development

```
npm install
npm run compile   # or npm run watch, then F5 for an Extension Development Host
```

MIT licensed. Bug reports and ideas: https://github.com/scarletthayes487/magnitudle-vscode/issues
