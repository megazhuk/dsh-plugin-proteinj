# PROTEINJ

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-proteinj.svg)](https://www.npmjs.com/package/dsh-plugin-proteinj)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-0.3.x-4c6ef5.svg)](#compatibility)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-3c873a.svg)](#development)

**PROmpt TEmplates and INJections** — a prompt-template library with scheduled prompt injections for DeepSeek Harness.

**English** · [Русский](README_RU.md)

<p align="center">
  <img src="docs/02-templates-menu.jpg" width="430" alt="PROTEINJ menu: Global, Workspace and Session scopes, a template folder, favorites, active injections, history and settings">
</p>
<p align="center"><sub>The Templates menu: scopes, folders, favorites and quick access to injections.</sub></p>

PROTEINJ adds a **Templates** button beside the message field. A template can be inserted into the draft, sent manually, or scheduled to run automatically in a specific chat — by time or by completed turns.

> A community-made, unofficial open-source plugin, not affiliated with DeepSeek. Read [Privacy and limitations](#privacy-and-limitations) before using automatic injections.

**Sections:** [Screenshots](#screenshots) · [Features](#features) · [Installation](#installation) · [How to use](#how-to-use) · [Countdown and controls](#countdown-card-and-controls) · [Limitations](#privacy-and-limitations) · [Development](#development) · [License](#license)

## Quick start

1. [Install the plugin](#installation) and reload the DSH page if the button has not appeared yet.
2. Click **Templates** above the message field and create a template or open an existing one.
3. Click the calendar icon on the template, choose a schedule, and save it.
4. A countdown card appears above the message field. Control the injection from that card.

## Screenshots

<p align="center"><sub>DSH dark theme, Russian UI. Red arrows indicate the relevant controls.</sub></p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/01-templates-button.jpg" width="360" alt="Templates button above the message field"><br>
      <sub><b>1.</b> The Templates button above the message field.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/02-templates-menu.jpg" width="360" alt="Templates menu: scopes, folders and favorites"><br>
      <sub><b>2.</b> The menu: scopes, folders and favorites.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/03-active-injections.jpg" width="360" alt="Expanded list of active injections in the chat"><br>
      <sub><b>3.</b> Active injections: the rules of this chat.</sub>
    </td>
    <td align="center">
      <img src="docs/04-history.jpg" width="360" alt="Quick history of recent sends in the plugin menu"><br>
      <sub><b>4.</b> Quick history of recent sends.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/05-injection-controls.jpg" width="360" alt="Injection controls: send now, pause, reset, skip and cancel"><br>
      <sub><b>5.</b> Injection controls: send now, pause, reset, skip and cancel.</sub>
    </td>
    <td align="center">
      <img src="docs/06-injected-message.jpg" width="360" alt="A message sent by an injection with the PROTEINJ badge"><br>
      <sub><b>6.</b> A message sent by an injection with the PROTEINJ badge.</sub>
    </td>
  </tr>
</table>

## Features

- **Three template scopes.** `Global` is visible in every chat, `Workspace` in chats of the current workspace, and `Session` only in one selected chat.
- **Folders and favorites.** Flat folders can be created, renamed, reordered, and deleted. A starred template appears in Favorites and its star uses the scope color.
- **Short and full names.** Lists show the short title; the agent receives the full template text.
- **Template editor.** Color, font and scope; the Generate button suggests a short title from the full text.
- **Manual actions.** Inserting the full text into the draft does not send it; clicking a short title sends it to the current chat immediately. If the agent is busy, the message is queued.
- **Automatic injections.** One-off and repeating schedules by time or by completed turns. A rule always belongs to one chat, even when its template is global.
- **Upcoming-injections card.** Collapsed, it shows the nearest time-based and nearest turn-based injection; the arrow expands the full list. During the last 60 seconds a tiny progress bar appears; during the last five turns, step dots do. The numeric countdown can be hidden with one click.
- **Pause, reset and skip.** Freeze the remaining time or turns, restart the cycle, or skip the next occurrence while keeping the remainder. All controls are in the card.
- **History and jump to message.** A quick list of recent sends, a detailed log with search and filters, and a snapshot of the sent text. Clicking an entry opens its chat and highlights the message.
- **Settings.** Instant-send confirmation, PROTEINJ badge and countdown visibility, folder management, and history clearing. The badge and the countdown card can be hidden and restored.
- **Russian and English UI.** Plugin text follows DSH's language setting; your template content is not translated.
- **DSH themes.** Surfaces, borders, text, focus and modal colors come from the current DSH theme tokens.

### Schedule types

| Mode | When it fires | Repeats |
|---|---|---|
| After N minutes | once after N minutes | no |
| Every N minutes | on an interval from creation or reset | yes |
| At a date and time | once at the selected moment | no |
| Daily | every day at `HH:MM` in the selected IANA time zone | yes |
| After N completed turns | once after N turns | no |
| Every N completed turns | after every N turns | yes |

A **turn** is a completed conversation turn, not an individual tool call. Messages injected by the plugin do not advance turn counters; ordinary user messages and manual template sends do.

## Compatibility

- DeepSeek Harness **`0.3.0-rc.2` … `0.3.x`** (the `engines.dsh` requirement in `package.json`).
- Node.js is not needed for normal installation: the ready-built `client/client.js` is included in the repository.
- Rebuilding and tests require **Node.js 22+**.

The package is published to npm as **`dsh-plugin-proteinj`**; it can also be installed from GitHub or a local checkout.

## Installation

1. Clone the repository (or download and unpack the ZIP):

   ```sh
   git clone https://github.com/megazhuk/dsh-plugin-proteinj.git
   ```

2. In DSH, open **Plugins → Add plugin** and specify the absolute path to the folder containing `package.json` (usually `…\dsh-plugin-proteinj`).
3. After installation, the **Templates** button should appear without restarting DSH. If the open page does not show the new interface yet, reload it (`Ctrl+R`).
4. Verify that the button is visible in the message-field toolbar and opens its menu.

The plugin is installed for the whole profile: its button and global templates are available in every chat of that profile. Template visibility and injection ownership still follow the `Global` / `Workspace` / `Session` scope.

### Install with `dsh plugin add`

The package is a DSH bundle: its `package.json` declares `dsh.bundle.patch` pointing to `cordis.patch.yml`, and the patch adds the plugin row. With the DSH CLI available, install the package from npm:

```sh
dsh plugin --profile <profile> add dsh-plugin-proteinj
```

You can install a specific version (`dsh-plugin-proteinj@0.1.2`), install directly from GitHub (`github:megazhuk/dsh-plugin-proteinj`), or install a local checkout from the directory containing it:

```sh
dsh plugin --profile <profile> add ./dsh-plugin-proteinj
```

`<profile>` is the target profile name (for example, `desktop`). For the Desktop profile, fully quit the app before running the command; the profile must already have been created by at least one launch. The `--profile` option goes before `add`.

The npm package and repository already contain the built `client/client.js`; no build runs during installation. To pin the GitHub install to a specific commit, append it to the address: `github:megazhuk/dsh-plugin-proteinj#<commit>`. To remove the plugin from the profile: `dsh plugin --profile <profile> remove dsh-plugin-proteinj`. Start or restart DSH after changing the profile.

### Install with an agent

If an AI agent working inside DSH has the `plugin_manager` tool, give it this request:

```text
Install the PROTEINJ DSH plugin from npm into my active profile.
1. Use plugin_manager action "install_bundle" with target "dsh-plugin-proteinj@0.1.2".
2. Check the installation result: application must be "applied" (if there is a
   nextStep, perform it). If the DSH page is already open and the Templates
   button has not appeared, ask me to reload the page with Ctrl+R.
3. Verify that a Templates button has appeared in the message-field toolbar
   and that its menu opens.

If the npm install is unavailable, you can install from the sources:
https://github.com/megazhuk/dsh-plugin-proteinj — clone the repository, make
sure client/client.js is present (if needed: npm ci, npm run build,
npm run check, npm test), then install the bundle with plugin_manager
(action "install_bundle") using the absolute path to the folder.
```

If the agent does not have `plugin_manager`, it must not edit profile files manually. Ask it to install the package through **DSH → Plugins → Add plugin**; installing from sources additionally requires a repository clone.

## How to use

### Templates

Open the **Templates** menu. Choose a scope (`Global`, `Workspace`, `Session`) at the top; folders and the Favorites section are below. Each template offers:

| Action | What happens |
|---|---|
| Click its title | The full text is sent to the current chat immediately. If the agent is busy, the message is queued. |
| **Insert into message field** | The full text is inserted at the cursor without sending; the existing draft is preserved. |
| **Schedule injection** (calendar) | Opens the schedule dialog. |
| **Edit** (pencil) | Opens the editor for the short title, full text, color, font and scope. |
| **Favorite** (star) | Adds or removes the template in Favorites. |

The menu is keyboard accessible: `↑` / `↓` / `Home` / `End` move focus, `→` opens a submenu, `←` returns to its parent, and `Escape` closes the current level. Editor, schedule, history and settings dialogs keep focus trapped until closed.

### Injections

1. Click the calendar icon on a template.
2. Choose a schedule type and its settings.
3. Save. A countdown card appears above the message field.
4. When the rule fires, the full template text arrives in the chat with a PROTEINJ badge. A snapshot of the sent text is saved in History.

Automatic sending creates a message with a separate `source.kind: proteinj`; it does not receive human-input privileges. The plugin renders its own presentation for that source in the feed. Manual sending is ordinary user input and also gets the PROTEINJ badge.

## Countdown card and controls

The card appears above the message field only when the chat has active injections. Collapsed, it shows the nearest time-based injection and the nearest turn-based injection; the up arrow expands the full list.

### Time and hiding the countdown

- Time is displayed as **`HH:MM:SS`**.
- Clicking the time or its clock icon hides the numeric countdown **for all rules in the panel at once**. Only the icons remain. Click again to restore the numbers. The choice is remembered in browser `localStorage`.
- Hiding the numeric countdown does not hide urgent indicators: they still appear during the last 60 seconds and the last five turns.
- During the **last 60 seconds** before firing, a small progress bar replaces the time and icon and fills toward the send moment.
- For turn-based rules, when **five turns** remain, dots appear — up to five, one per step of a short cycle. With five turns remaining they are empty; each completed turn fills the next one, so with one turn remaining four of five are filled.
- While a rule is paused, the status **Paused** is shown instead of the countdown and indicators.

### Buttons

In the compact panel the buttons are icons; their names are available in tooltips and to screen readers.

| Button | What it does |
|---|---|
| **Send now** | Fires the next occurrence early. A repeating rule keeps running on its schedule afterwards. |
| **Pause / Resume** | Freezes the remaining time or turn count. The rule will not fire and does not lose its place in the schedule. Resume continues from the same point. Available for every active injection. |
| **Reset** (rewind icon) | Starts the cycle again: an interval restarts at a full interval from now; a daily rule uses the nearest scheduled time; a turn-based rule restarts at the full turn count; a one-off “after N minutes” rule waits N minutes again. While paused, it changes the frozen remainder without resuming. |
| **Skip** (forward icon) | Available only for repeating rules. An interval moves to the next cycle while keeping the remainder (equivalent to reset plus remainder); a turn-based rule adds one full cycle; a daily rule keeps the time of day. While paused, it works with the frozen remainder. |
| **Cancel** | Deletes the rule; DSH asks to confirm “Cancel injection?”. |

**Reset** is not shown for one-off rules scheduled for an exact time or for N turns: they have no repeating cycle to reset. **Skip** is not available for one-off rules either.

## Important details

- Injections do not run while DSH is closed. On the next start, a repeating rule does not send a burst of missed messages; it moves to the next future occurrence. A one-off rule whose deadline is more than 90 seconds in the past is marked as missed; if DSH starts within 90 seconds after the deadline, sending still occurs.
- Delivery is **at-most-once**: there is no automatic retry. If the DSH process crashes between advancing the rule and the agent accepting the message, that occurrence can be lost.
- If a daily time falls into a spring-forward DST gap, it moves forward to the nearest valid local time.
- An active rule cannot be edited in place: cancel it first, then create a new one.
- A template can have only one rule per chat. The same template can have a separate rule in another chat.
- Folders are flat: there are no nested folders. Templates cannot be moved directly between scopes — create a copy or a new template in the desired scope.
- **Generate** uses the chat's current model; it consumes tokens and sends the text to the same destination as ordinary DSH messages. The request is not added to the chat history.
- Only a direct click on a template title is recorded as a manual send in History. Text inserted through **Insert into message field** is treated as a user message after editing and sending.

## Privacy and limitations

- The plugin runs locally inside DSH: it has no own server, telemetry or external API requests. Messages and title-generation requests go through DSH's normal channel to the selected model.
- An automatic injection can start an agent without your involvement. Use rules only in chats where the agent is allowed to do what you are comfortable allowing unattended.
- History is stored locally in the DSH profile until you clear it in Settings; the latest 2000 entries are kept.
- Templates, folders and injections belong to the DSH profile and are not synchronized between computers.
- Plugin data lives in the `proteinj` storage domain (tables `folders`, `templates`, `rules`, `history`, `settings`). In the standard DSH JSON storage this is a separate `proteinj.json` file. Removing the plugin does not delete its data automatically.
- The “hide time” preference is stored in browser `localStorage`, separately from the DSH profile.

## Development

```sh
npm ci
npm run build   # rebuild client/client.js after changing client/src
npm run check   # node --check for the host side and the built client
npm test        # time, localization and step-progress tests
```

`client/client.js` is a generated bundle and must not be edited by hand. The build uses esbuild; React is provided by DSH.

- `index.js` — host side: `storageDomain` storage, HTTP bridge for the UI, injection scheduler, turn accounting, history, and title generation.
- `lib/time.js` — time-zone and schedule calculations.
- `client/src/` — React/JSX UI sources; the entry point is `main.jsx`.
- `scripts/build-client.mjs` — client build with esbuild.
- `test/time.test.mjs` — schedule calculation tests; `test/i18n.test.mjs` — dictionaries and pluralization; `test/progress.test.mjs` — step progress.
- `locale/en.json`, `locale/ru.json` — localized plugin metadata for DSH.
- `cordis.patch.yml` — the DSH bundle manifest.
- `.github/workflows/ci.yml` — CI on Node.js 22 and 24: build, bundle-sync check, `npm run check`, and `npm test`.

Run `npm run check` and `npm test` before a PR. Bug reports and ideas are welcome in GitHub Issues.

## License

MIT © 2026 PROTEINJ contributors. See [LICENSE](LICENSE).
