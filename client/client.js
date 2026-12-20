/* PROTEINJ client bundle — generated from client/src by scripts/build-client.mjs. */
window.__ModuleLoader__.load({
  id: "dsh-plugin-proteinj",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client/src/main.jsx
var main_exports = {};
__export(main_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(main_exports);
var import_react7 = __toESM(require("react"), 1);

// client/src/App.jsx
var import_react5 = __toESM(require("react"), 1);

// client/src/icons.jsx
var import_react = __toESM(require("react"), 1);
function Icon({ size = 16, children, className, ...rest }) {
  return /* @__PURE__ */ import_react.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 20 20",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      className,
      ...rest
    },
    children
  );
}
function FolderIcon({ size, filled = false, ...rest }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size, ...rest }, /* @__PURE__ */ import_react.default.createElement(
    "path",
    {
      d: "M2.8 5.2c0-.9.7-1.6 1.6-1.6h3.3l1.6 1.8h6.3c.9 0 1.6.7 1.6 1.6v7.8c0 .9-.7 1.6-1.6 1.6H4.4c-.9 0-1.6-.7-1.6-1.6V5.2Z",
      fill: filled ? "currentColor" : "none",
      fillOpacity: filled ? 0.17 : 0
    }
  ));
}
function FolderOpenIcon({ size = 20, ...rest }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size, ...rest }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M2.8 5.4c0-.9.7-1.6 1.6-1.6h3.3l1.6 1.7h5.1c.9 0 1.6.7 1.6 1.6v1.1" }), /* @__PURE__ */ import_react.default.createElement(
    "path",
    {
      d: "M3.8 8.4h12c.9 0 1.5.8 1.3 1.6l-1.3 4.7c-.2.7-.8 1.1-1.5 1.1H4.6c-.9 0-1.6-.8-1.4-1.7l.9-4.7c.1-.6.7-1 1.3-1Z",
      fill: "currentColor",
      fillOpacity: "0.32"
    }
  ));
}
function ChevronRight({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m7.5 4.5 5 5.5-5 5.5" }));
}
function ChevronUp({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m4.5 12.5 5.5-5 5.5 5" }));
}
function ChevronDown({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m4.5 7.5 5.5 5 5.5-5" }));
}
function CopyIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "7", y: "6.5", width: "8.5", height: "10", rx: "1.4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M4.5 13.5V4.8c0-.7.6-1.3 1.3-1.3h7" }));
}
function CalendarIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "3", y: "4.5", width: "14", height: "12", rx: "2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M6.5 2.8v3.1M13.5 2.8v3.1M3 8h14" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M7 11h1.2M11.8 11H13M7 13.6h1.2" }));
}
function CancelIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "10", cy: "10", r: "7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m5.2 5.2 9.6 9.6" }));
}
function EditIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m4 14.8.9-3.4L13.8 2.5l2.8 2.8-8.9 8.9-3.7.6Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m12.2 4.2 2.8 2.8" }));
}
function StarIcon({ size = 16, filled = false }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement(
    "path",
    {
      d: "m10 2.6 2.2 4.5 4.9.7-3.55 3.47.84 4.9L10 13.87 5.61 16.2l.84-4.9L2.9 7.8l4.9-.7L10 2.6Z",
      fill: filled ? "currentColor" : "none"
    }
  ));
}
function ClockIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "10", cy: "10", r: "7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 6v4.3l2.7 1.6" }));
}
function StepsIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 5.5h2M8.5 5.5h7.5M4 10h2M8.5 10h7.5M4 14.5h2M8.5 14.5h7.5" }));
}
function RepeatIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 7.4A3.4 3.4 0 0 1 7.4 4h7.8M13 1.8l2.2 2.2L13 6.2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M16 12.6a3.4 3.4 0 0 1-3.4 3.4H4.8M7 18.2 4.8 16 7 13.8" }));
}
function OnceIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "10", cy: "10", r: "7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9 6.4 10.5 5v10" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 15h5" }));
}
function PlayIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m6.5 4 8 6-8 6V4Z", fill: "currentColor", fillOpacity: "0.12" }));
}
function SkipIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m4 4 7 6-7 6V4ZM14.5 4v12" }));
}
function RewindIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m16 4-7 6 7 6V4ZM5.5 4v12" }));
}
function PauseIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M7 5v10M13 5v10", strokeWidth: "2.2" }));
}
function ResumeIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("circle", { cx: "10", cy: "10", r: "7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m8.2 6.8 5 3.2-5 3.2V6.8Z", fill: "currentColor", fillOpacity: "0.14" }));
}
function CloseIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "m4.5 4.5 11 11M15.5 4.5l-11 11" }));
}
function SettingsIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("g", { transform: "translate(1.36 1.36) scale(0.72)", strokeWidth: "2.2" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "3" })));
}
function HistoryIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 10a7 7 0 1 0 2-4.9L3 7" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M3 3.5V7h3.5M10 6.2V10l2.7 1.7" }));
}
function TemplatesIcon({ size = 16 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "4", y: "3", width: "12", height: "14", rx: "2" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M7 7h6M7 10h6M7 13h3.5" }));
}
function PlusIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 4v12M4 10h12" }));
}
function FolderPlusIcon({ size = 15 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M2.8 5.2c0-.9.7-1.6 1.6-1.6h3.3l1.6 1.8h6.3c.9 0 1.6.7 1.6 1.6v7.8c0 .9-.7 1.6-1.6 1.6H4.4c-.9 0-1.6-.7-1.6-1.6V5.2Z" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 9v4M8 11h4" }));
}
function ArrowUpIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 16V4M4.5 9.5 10 4l5.5 5.5" }));
}
function ArrowDownIcon({ size = 14 }) {
  return /* @__PURE__ */ import_react.default.createElement(Icon, { size }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M10 4v12M4.5 10.5 10 16l5.5-5.5" }));
}

// client/src/format.jsx
var SCOPE_LABELS = { global: "Global", workspace: "Workspace", session: "Session" };
function scopeStyle(scope) {
  return { "--proteinj-scope-color": `var(--proteinj-${scope})` };
}
function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1e3));
  const pad = (value) => String(value).padStart(2, "0");
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds % 3600 / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
function roundCountdown(rule, tp) {
  const n = rule.roundsRemaining ?? 0;
  return tp("rounds.left", n);
}
function urgency(rule, now) {
  if (rule.triggerKind === "time") {
    const left = (rule.dueAt ?? 0) - now;
    if (left <= 3e4) return "is-imminent";
    if (left <= 5 * 6e4) return "is-soon";
    return "";
  }
  if ((rule.roundsRemaining ?? 99) <= 1) return "is-soon";
  return "";
}
function formatHistoryTime(at, now = Date.now(), t, locale = "en") {
  const date = new Date(at);
  const today = new Date(now);
  const sameDay = date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && date.getDate() === today.getDate();
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  if (sameDay) return t("time.today", { time });
  if (String(locale).toLowerCase().startsWith("ru")) {
    return `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}, ${time}`;
  }
  const datePart = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);
  return `${datePart}, ${time}`;
}
function reasonLabel(reasonKind, t) {
  switch (reasonKind) {
    case "manual":
      return t("reason.manual");
    case "delay":
      return t("reason.delay");
    case "interval":
      return t("reason.interval");
    case "at":
      return t("reason.at");
    case "daily":
      return t("reason.daily");
    case "afterRounds":
      return t("reason.afterRounds");
    case "everyRounds":
      return t("reason.everyRounds");
    case "early":
      return t("reason.early");
    default:
      return reasonKind ?? t("reason.injection");
  }
}
function statusLabel(status, t) {
  switch (status) {
    case "sent":
      return t("status.sent");
    case "skipped":
      return t("status.skipped");
    case "cancelled":
      return t("status.cancelled");
    case "missed":
      return t("status.missed");
    case "failed":
      return t("status.failed");
    default:
      return status ?? "";
  }
}
function sourceKindLabel(entry, t) {
  if (entry.kind === "manual") return t("source.manual");
  return reasonLabel(entry.reasonKind, t);
}

// client/src/RuleBits.jsx
var import_react3 = __toESM(require("react"), 1);

// client/src/i18n.jsx
var import_react2 = __toESM(require("react"), 1);

// client/src/messages.en.js
var en = {
  "common.close": "Close",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.saving": "Saving\u2026",
  "common.delete": "Delete",
  "common.retry": "Retry",
  "common.settings": "Settings",
  "common.history": "History",
  "common.newFolder": "New folder",
  "common.newTemplate": "New template",
  "common.done": "Done",
  "common.loading": "Loading\u2026",
  "common.noFolder": "No folder",
  "common.recordCount.one": "{n} folder",
  "common.recordCount.other": "{n} folders",
  "trigger.title": "PROTEINJ \u2014 prompt templates and injections",
  "trigger.label": "Templates",
  "trigger.countTitle": "Active injections in this chat",
  "badge.injection": "INJECTION",
  "badge.template": "TEMPLATE",
  "badge.oneoff": "one-off",
  "badge.repeat": "repeating",
  "time.now": "now",
  "time.inSeconds": "in {n} sec",
  "time.inMinutesSeconds": "in {m} min {s} sec",
  "time.inHoursMinutes": "in {h} h {m} min",
  "time.inDaysHours": "in {d} d {h} h",
  "time.today": "Today, {time}",
  "time.unit.d": "d",
  "time.unit.h": "h",
  "time.unit.m": "m",
  "time.unit.s": "s",
  "rounds.left.one": "{n} turn",
  "rounds.left.other": "{n} turns",
  "rounds.every.one": "Every {n} turn",
  "rounds.every.other": "Every {n} turns",
  "rounds.after.one": "After {n} turn",
  "rounds.after.other": "After {n} turns",
  "count.folders.one": "{n} folder",
  "count.folders.other": "{n} folders",
  "count.templates.one": "{n} template",
  "count.templates.other": "{n} templates",
  "reason.manual": "Manual",
  "reason.delay": "After a delay",
  "reason.interval": "On an interval",
  "reason.at": "At a scheduled time",
  "reason.daily": "Daily",
  "reason.afterRounds": "After a number of turns",
  "reason.everyRounds": "By turns",
  "reason.early": "Sent early",
  "reason.injection": "Injection",
  "status.sent": "Sent",
  "status.skipped": "Skipped",
  "status.cancelled": "Cancelled",
  "status.missed": "Missed (DSH offline)",
  "status.failed": "Failed",
  "source.manual": "Manual send",
  "menu.label": "PROTEINJ templates",
  "menu.loadFailed": "Couldn't load templates.",
  "menu.stale": "The data may be stale: {error}.",
  "menu.foldersHeading": "Folders \xB7 {scope}",
  "menu.noFolders": "No folders in {scope} yet.",
  "menu.createFolder": "Create folder",
  "menu.favorites": "Favorites",
  "menu.favoritesEmpty": "Star a template to see it here",
  "menu.active": "Active injections",
  "menu.submenu": "Template submenu",
  "menu.last": "latest {n}",
  "scope.global.hint": "In every chat",
  "scope.workspace.hint": "In this workspace",
  "scope.session.hint": "In this chat only",
  "scope.noWorkspace": "This chat has no workspace",
  "scope.noWorkspaceShort": "no workspace",
  "folder.open": "Open folder \u201C{name}\u201D",
  "folder.empty": "No templates in this folder yet",
  "recurrence.oneoff": "one-off",
  "recurrence.repeat": "repeating",
  "prompt.sendTitle": "Click to send this template's full text to this chat now",
  "prompt.copyTitle": "Insert into the input for editing (does not send)",
  "prompt.copyAria": "Insert into the input for editing",
  "prompt.cancelTitle": "Cancel injection ({recurrence})",
  "prompt.cancelAria": "Cancel {recurrence} injection",
  "prompt.scheduleTitle": "Schedule an injection in this chat",
  "prompt.scheduleAria": "Schedule an injection",
  "prompt.edit": "Edit template",
  "prompt.unfavorite": "Remove from favorites",
  "prompt.favorite": "Add to favorites",
  "active.empty": "No active injections in this chat",
  "active.note": "Injections apply only to this chat.",
  "history.empty": "No template sends yet. Click a template name to send it manually.",
  "history.more": "View all",
  "history.count": "latest {n}",
  "history.jumpTitle": "Jump to this message in the chat",
  "history.details": "Details",
  "banner.upcoming": "Upcoming injections",
  "banner.inChatCount": "{n} in this chat",
  "banner.inChat": "in this chat",
  "banner.collapse": "Collapse injection list",
  "banner.expand": "Show all active injections",
  "banner.hide": "Hide countdown",
  "banner.hideTime": "Hide countdown time",
  "banner.showTime": "Show countdown time",
  "recurrence.repeatTitle": "Repeating injection",
  "recurrence.oneoffTitle": "One-off injection",
  "recurrence.repeatChip": "Repeating",
  "recurrence.oneoffChip": "One-off",
  "rule.sendNowTitle": "Send the template's full text now without waiting for the countdown",
  "rule.sendNow": "Send now",
  "rule.skipTitle": "Skip one cycle while keeping the remaining time",
  "rule.skip": "Skip",
  "rule.cancelTitle": "Cancel injection",
  "rule.cancel": "Cancel",
  "rule.pause": "Pause",
  "rule.pauseTitle": "Pause countdown",
  "rule.resume": "Resume",
  "rule.resumeTitle": "Resume countdown",
  "rule.paused": "Paused",
  "rule.reset": "Reset",
  "rule.resetTitle": "Reset the timer and start the cycle again",
  "rule.scheduleDaily": "Daily at {time}",
  "rule.scheduleInterval": "Every {n} min",
  "rule.scheduleTime": "Scheduled",
  "progress.untilSend": "{time} until sending",
  "progress.steps": "Turns until sending",
  "modal.folder.rename": "Rename folder",
  "modal.folder.subtitle": "Scope: {scope}",
  "modal.folder.newSubtitle": "Every template belongs to a folder",
  "modal.folder.name": "Folder name",
  "modal.folder.placeholder": "For example, Work",
  "modal.folder.hint": "The folder will be available in {scope}.",
  "notice.folder.renamed": "Folder renamed",
  "notice.folder.created": "Folder created",
  "modal.dirty.title": "Close without saving?",
  "modal.dirty.message": "This template has unsaved changes. They will be lost.",
  "modal.dirty.confirm": "Close without saving",
  "modal.dirty.cancel": "Keep editing",
  "notice.template.fullRequired": "Enter the full prompt",
  "notice.template.shortRequired": "Enter or generate a short title",
  "notice.template.folderRequired": "Create a folder for the template first",
  "notice.template.copyCreated": "Template copy created",
  "notice.template.saved": "Template saved",
  "notice.template.created": "Template created",
  "modal.template.editTitle": "Edit template",
  "modal.template.newTitle": "New template",
  "modal.template.editSubtitle": "Scope: {scope} \xB7 text changes affect future sends",
  "modal.template.newSubtitle": "The template will appear in the selected folder",
  "modal.template.copySuffix": " (copy)",
  "modal.template.copy": "Create copy",
  "modal.template.full": "Full prompt",
  "modal.template.fullPlaceholder": "The text the agent will receive\u2026",
  "modal.template.fullHint": "This exact text is sent to the agent when you click a template or an injection fires.",
  "modal.template.short": "Short version \u2014 title",
  "modal.template.shortPlaceholder": "For example, Code review",
  "modal.template.generateTitle": "Send the full prompt to this chat's current model and get a short title",
  "modal.template.generating": "Generating\u2026",
  "modal.template.generate": "\u2728 Generate",
  "modal.template.generateHint": "This button makes a separate request to the chat's current model; you can edit the result before saving.",
  "modal.template.folder": "Folder",
  "modal.template.noFolders": "No folders available",
  "modal.template.createFolderHint": "Create a folder from Templates \u2192 New folder.",
  "modal.template.appearance": "Title style",
  "modal.template.font.default": "Regular font",
  "modal.template.font.bold": "Bold",
  "modal.template.font.italic": "Italic",
  "modal.template.font.serif": "Serif",
  "modal.template.font.mono": "Monospace",
  "modal.template.colorLabel": "Color label",
  "modal.template.noColor": "No color",
  "modal.template.colorAria": "Color {value}",
  "modal.template.customColor": "Custom color",
  "modal.template.favorite": "Favorite",
  "modal.template.favoriteHint": "Show this template in the top-level Favorites section.",
  "modal.template.preview": "Example row in {scope}:",
  "modal.template.shortFallback": "Short title",
  "notice.schedule.invalidAt": "Specify a date and time",
  "notice.schedule.invalidMinutes": "Enter a whole number of minutes \u2014 at least 1",
  "notice.schedule.invalidRounds": "Enter a whole number of turns",
  "schedule.hint.after": "One-off: fires once after the specified number of minutes from now.",
  "schedule.hint.interval": "Repeating: first fires after the interval, then again after every interval.",
  "schedule.hint.at": "One-off: fires at the selected date and time.",
  "schedule.hint.daily": "Repeating: every day at the selected time in the chosen time zone.",
  "schedule.hint.afterRounds": "One-off: after the specified number of completed turns in this chat.",
  "schedule.hint.everyRounds": "Repeating: after every specified number of completed turns in this chat.",
  "schedule.title": "Schedule injection",
  "schedule.subtitle": "Template \u201C{name}\u201D \xB7 this chat only",
  "schedule.saving": "Scheduling\u2026",
  "schedule.save": "Schedule",
  "schedule.modeLabel": "When to send",
  "schedule.mode.after": "Once \u2014 after N minutes",
  "schedule.mode.interval": "Repeating \u2014 every N minutes",
  "schedule.mode.at": "Once \u2014 at a chosen date and time",
  "schedule.mode.daily": "Repeating \u2014 daily at a chosen time",
  "schedule.mode.afterRounds": "Once \u2014 after N completed turns",
  "schedule.mode.everyRounds": "Repeating \u2014 every N completed turns",
  "schedule.minutesAfter": "Minutes from now",
  "schedule.intervalLabel": "Interval (minutes)",
  "schedule.atLabel": "Date and time",
  "schedule.localTimezone": "In your local time zone: {timezone}",
  "schedule.timeLabel": "Time",
  "schedule.tzLabel": "IANA time zone",
  "schedule.tzHint": "For example, Europe/Moscow or Asia/Shanghai.",
  "schedule.roundsLabel": "Completed turns",
  "schedule.roundsHint": "A turn is one completed agent response, including all tool calls. Turns started by injections do not count.",
  "schedule.scopeNote": "The rule is not copied to other chats or forks.",
  "history.title": "Send history",
  "history.subtitle": "Automatic injections and manual template sends",
  "history.view.sends": "Sends",
  "history.view.auto": "Automatic",
  "history.view.manual": "Manual",
  "history.view.other": "Skips & cancels",
  "history.view.all": "All",
  "history.scopeAria": "History scope",
  "history.scope.current": "This chat",
  "history.scope.all": "All chats",
  "history.search": "Search by title or text\u2026",
  "history.loading": "Loading history\u2026",
  "history.noMatches": "No entries match this filter",
  "history.injection": "injection",
  "history.manualSend": "manual send",
  "history.chat": "chat {id}\u2026",
  "history.when": "When:",
  "history.reason": "Reason:",
  "history.result": "Result:",
  "history.chatLabel": "Chat:",
  "history.textUnavailable": "(template text unavailable)",
  "history.zero": "0 entries",
  "history.range": "{from}\u2013{to} of {total}",
  "history.prev": "Previous",
  "history.next": "Next",
  "settings.title": "PROTEINJ settings",
  "settings.subtitle": "Folders, templates, and plugin behavior",
  "settings.scopeSection": "Template scopes",
  "settings.scope.globalHint": "Global templates are visible in every chat.",
  "settings.scope.workspaceHint": "Workspace templates are visible only in chats of this workspace.",
  "settings.scope.sessionHint": "Session templates are visible only in this chat.",
  "settings.foldersEmpty": "There are no folders in this scope yet.",
  "settings.moveUp": "Move up",
  "settings.moveUpAria": "Move folder up",
  "settings.moveDown": "Move down",
  "settings.moveDownAria": "Move folder down",
  "settings.renameFolder": "Rename folder",
  "settings.deleteFolder": "Delete folder",
  "settings.note": "Deleting a folder with templates requires confirmation. Templates, favorites, and injections in other scopes are not affected. It is easier to manage templates from the Templates menu in the message field: every row has copy, schedule, edit, and star actions.",
  "settings.behavior": "Behavior",
  "settings.confirmSend": "Confirm instant template send",
  "settings.confirmSendHint": "When enabled, clicking a template name asks for confirmation first. Copying into the input is not affected.",
  "settings.showCountdown": "Show the countdown below the chat",
  "settings.showCountdownHint": "The upcoming-injections card above the message field. Injections still run when this is off.",
  "settings.showSourceBadge": "Show the badge above template messages",
  "settings.showSourceBadgeHint": "The badge shows the template title and send type. The message and its text remain visible.",
  "settings.historySection": "History",
  "settings.clearHistory": "Clear history",
  "settings.clearHistoryHint": "All send, skip, and cancel entries will be deleted.",
  "controller.noChat": "No chat selected",
  "api.badResponse": "The server returned HTTP {status} without JSON",
  "api.requestFailed": "Request failed ({status})",
  "error.invalid-input": "Invalid input",
  "error.too-large": "The value is too long",
  "error.workspace-unavailable": "This chat has no workspace",
  "error.invalid-scope": "Unknown template scope",
  "error.session-unavailable": "Chat unavailable",
  "error.not-found": "Not found",
  "error.folder-not-empty": "The folder is not empty",
  "error.template-in-use": "The template is in use",
  "error.rule-exists": "This template already has an injection in this chat",
  "error.invalid-action": "This action is unavailable for the injection",
  "error.model-unavailable": "No model is selected in this chat",
  "error.generation-timeout": "The model did not respond within 30 seconds",
  "error.generation-failed": "Couldn't generate a title",
  "error.unknown-method": "Unknown request",
  "error.bad-json": "Invalid request JSON",
  "error.bad-response": "The server returned an invalid response",
  "error.request-failed": "Request failed",
  "controller.confirm": "Confirm",
  "notice.template.deleted": "Template deleted",
  "ask.deleteTemplate.title": "Delete template?",
  "ask.deleteTemplate.message": "The template \u201C{name}\u201D is used by {rules} injections in {sessions} chats. Delete the template and cancel those injections?",
  "ask.deleteTemplate.confirm": "Delete and cancel injections",
  "notice.template.deletedCancelled": "Template deleted; related injections cancelled",
  "notice.folder.deleted": "Folder deleted",
  "ask.deleteFolder.title": "Delete folder?",
  "ask.deleteFolder.message": "The folder \u201C{name}\u201D contains {templates} templates and {rules} active injections. Delete the folder and everything in it?",
  "ask.deleteFolder.confirm": "Delete everything",
  "notice.folder.deletedWithTemplates": "Folder and its templates deleted",
  "ask.cancelRule.title": "Cancel injection?",
  "ask.cancelRule.message": "The template \u201C{name}\u201D will no longer be sent automatically to this chat.",
  "ask.cancelRule.confirm": "Cancel injection",
  "ask.cancelRule.cancel": "Keep",
  "notice.injection.cancelled": "Injection cancelled",
  "notice.injection.sendFailed": "Couldn't send the injection",
  "notice.injection.sentNow": "Injection sent now",
  "notice.injection.skipped": "Next injection skipped",
  "notice.injection.paused": "Injection paused",
  "notice.injection.resumed": "Countdown resumed",
  "notice.injection.reset": "Timer reset",
  "notice.template.sent": "Template \u201C{name}\u201D sent",
  "ask.sendTemplate.title": "Send template?",
  "ask.sendTemplate.message": "The full text of \u201C{name}\u201D will be sent to the agent in this chat immediately.",
  "ask.sendTemplate.confirm": "Send",
  "notice.input.unavailable": "This chat's input is not available right now",
  "notice.copy.failed": "Couldn't insert the template: the draft changed or is being sent",
  "notice.copy.done": "Template inserted into the input",
  "notice.rule.scheduled": "Injection scheduled",
  "notice.settings.saved": "Settings saved",
  "ask.clearHistory.title": "Clear history?",
  "ask.clearHistory.message": "All records of template sends, skips, and cancellations will be deleted. Templates and active injections will remain.",
  "ask.clearHistory.confirm": "Clear history",
  "notice.history.cleared": "History cleared",
  "notice.history.anchorNotFound": "Couldn't find the message for this history entry",
  "notice.history.sessionUnavailable": "Couldn't open the chat for this history entry",
  "notice.history.messageNotLoaded": "The message isn't loaded in the feed. Scroll the chat history upward and try again."
};

// client/src/messages.ru.js
var ru = {
  "common.close": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
  "common.cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "common.save": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
  "common.saving": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026",
  "common.delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  "common.retry": "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
  "common.settings": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
  "common.history": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F",
  "common.newFolder": "\u041D\u043E\u0432\u0430\u044F \u043F\u0430\u043F\u043A\u0430",
  "common.newTemplate": "\u041D\u043E\u0432\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D",
  "common.done": "\u0413\u043E\u0442\u043E\u0432\u043E",
  "common.loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",
  "common.noFolder": "\u0411\u0435\u0437 \u043F\u0430\u043F\u043A\u0438",
  "common.recordCount.one": "{n} \u043F\u0430\u043F\u043A\u0430",
  "common.recordCount.other": "{n} \u043F\u0430\u043F\u043E\u043A",
  "trigger.title": "PROTEINJ \u2014 \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u043F\u0440\u043E\u043C\u043F\u0442\u043E\u0432 \u0438 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438",
  "trigger.label": "\u0428\u0430\u0431\u043B\u043E\u043D\u044B",
  "trigger.countTitle": "\u0417\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0445 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0439 \u0432 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435",
  "badge.injection": "\u0418\u041D\u042A\u0415\u041A\u0426\u0418\u042F",
  "badge.template": "\u0428\u0410\u0411\u041B\u041E\u041D",
  "badge.oneoff": "\u043E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F",
  "badge.repeat": "\u0446\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F",
  "time.now": "\u0441\u0435\u0439\u0447\u0430\u0441",
  "time.inSeconds": "\u0447\u0435\u0440\u0435\u0437 {n} \u0441\u0435\u043A",
  "time.inMinutesSeconds": "\u0447\u0435\u0440\u0435\u0437 {m} \u043C\u0438\u043D {s} \u0441\u0435\u043A",
  "time.inHoursMinutes": "\u0447\u0435\u0440\u0435\u0437 {h} \u0447 {m} \u043C\u0438\u043D",
  "time.inDaysHours": "\u0447\u0435\u0440\u0435\u0437 {d} \u0434 {h} \u0447",
  "time.today": "\u0421\u0435\u0433\u043E\u0434\u043D\u044F, {time}",
  "time.unit.d": "\u0434.",
  "time.unit.h": "\u0447.",
  "time.unit.m": "\u043C.",
  "time.unit.s": "\u0441.",
  "rounds.left.one": "{n} \u0445\u043E\u0434",
  "rounds.left.few": "{n} \u0445\u043E\u0434\u0430",
  "rounds.left.many": "{n} \u0445\u043E\u0434\u043E\u0432",
  "rounds.left.other": "{n} \u0445\u043E\u0434\u0430",
  "rounds.every.one": "\u041A\u0430\u0436\u0434\u044B\u0439 {n} \u0445\u043E\u0434",
  "rounds.every.few": "\u041A\u0430\u0436\u0434\u044B\u0435 {n} \u0445\u043E\u0434\u0430",
  "rounds.every.many": "\u041A\u0430\u0436\u0434\u044B\u0435 {n} \u0445\u043E\u0434\u043E\u0432",
  "rounds.every.other": "\u041A\u0430\u0436\u0434\u044B\u0435 {n} \u0445\u043E\u0434\u0430",
  "rounds.after.one": "\u0427\u0435\u0440\u0435\u0437 {n} \u0445\u043E\u0434",
  "rounds.after.few": "\u0427\u0435\u0440\u0435\u0437 {n} \u0445\u043E\u0434\u0430",
  "rounds.after.many": "\u0427\u0435\u0440\u0435\u0437 {n} \u0445\u043E\u0434\u043E\u0432",
  "rounds.after.other": "\u0427\u0435\u0440\u0435\u0437 {n} \u0445\u043E\u0434\u0430",
  "count.folders.one": "{n} \u043F\u0430\u043F\u043A\u0430",
  "count.folders.few": "{n} \u043F\u0430\u043F\u043A\u0438",
  "count.folders.many": "{n} \u043F\u0430\u043F\u043E\u043A",
  "count.folders.other": "{n} \u043F\u0430\u043F\u043A\u0438",
  "count.templates.one": "{n} \u0448\u0430\u0431\u043B\u043E\u043D",
  "count.templates.few": "{n} \u0448\u0430\u0431\u043B\u043E\u043D\u0430",
  "count.templates.many": "{n} \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "count.templates.other": "{n} \u0448\u0430\u0431\u043B\u043E\u043D\u0430",
  "reason.manual": "\u0412\u0440\u0443\u0447\u043D\u0443\u044E",
  "reason.delay": "\u0427\u0435\u0440\u0435\u0437 \u0437\u0430\u0434\u0430\u043D\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F",
  "reason.interval": "\u041F\u043E \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u0443",
  "reason.at": "\u0412 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F",
  "reason.daily": "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E",
  "reason.afterRounds": "\u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u0434\u0430\u043D\u043D\u043E\u0433\u043E \u0447\u0438\u0441\u043B\u0430 \u0445\u043E\u0434\u043E\u0432",
  "reason.everyRounds": "\u041F\u043E \u0445\u043E\u0434\u0430\u043C",
  "reason.early": "\u0414\u043E\u0441\u0440\u043E\u0447\u043D\u043E",
  "reason.injection": "\u0418\u043D\u044A\u0435\u043A\u0446\u0438\u044F",
  "status.sent": "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E",
  "status.skipped": "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E",
  "status.cancelled": "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E",
  "status.missed": "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E DSH",
  "status.failed": "\u041E\u0448\u0438\u0431\u043A\u0430",
  "source.manual": "\u0420\u0443\u0447\u043D\u0430\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430",
  "menu.label": "\u0428\u0430\u0431\u043B\u043E\u043D\u044B PROTEINJ",
  "menu.loadFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u044B.",
  "menu.stale": "\u0414\u0430\u043D\u043D\u044B\u0435 \u043C\u043E\u0433\u043B\u0438 \u0443\u0441\u0442\u0430\u0440\u0435\u0442\u044C: {error}.",
  "menu.foldersHeading": "\u041F\u0430\u043F\u043A\u0438 \xB7 {scope}",
  "menu.noFolders": "\u0412 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 {scope} \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0430\u043F\u043E\u043A.",
  "menu.createFolder": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443",
  "menu.favorites": "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0435",
  "menu.favoritesEmpty": "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u0438 \u0443\u0432\u0438\u0434\u0438\u0442\u0435 \u0442\u0443\u0442",
  "menu.active": "\u0417\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438",
  "menu.submenu": "\u041F\u043E\u0434\u043C\u0435\u043D\u044E \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "menu.last": "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 {n}",
  "scope.global.hint": "\u0412\u043E \u0432\u0441\u0435\u0445 \u0434\u0438\u0430\u043B\u043E\u0433\u0430\u0445",
  "scope.workspace.hint": "\u0412 \u044D\u0442\u043E\u043C \u0432\u043E\u0440\u043A\u0441\u043F\u0435\u0439\u0441\u0435",
  "scope.session.hint": "\u0422\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435",
  "scope.noWorkspace": "\u0423 \u044D\u0442\u043E\u0433\u043E \u0434\u0438\u0430\u043B\u043E\u0433\u0430 \u043D\u0435\u0442 \u0432\u043E\u0440\u043A\u0441\u043F\u0435\u0439\u0441\u0430",
  "scope.noWorkspaceShort": "\u043D\u0435\u0442 \u0432\u043E\u0440\u043A\u0441\u043F\u0435\u0439\u0441\u0430",
  "folder.open": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \xAB{name}\xBB",
  "folder.empty": "\u0412 \u043F\u0430\u043F\u043A\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "recurrence.oneoff": "\u043E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F",
  "recurrence.repeat": "\u0446\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F",
  "prompt.sendTitle": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0437\u0443 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u0432 \u044D\u0442\u043E\u0442 \u0434\u0438\u0430\u043B\u043E\u0433",
  "prompt.copyTitle": "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u043F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430 \u0434\u043B\u044F \u043F\u0440\u0430\u0432\u043A\u0438 (\u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442)",
  "prompt.copyAria": "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u043F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430 \u0434\u043B\u044F \u043F\u0440\u0430\u0432\u043A\u0438",
  "prompt.cancelTitle": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E ({recurrence})",
  "prompt.cancelAria": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C {recurrence} \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E",
  "prompt.scheduleTitle": "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E \u0432 \u044D\u0442\u043E\u0442 \u0434\u0438\u0430\u043B\u043E\u0433",
  "prompt.scheduleAria": "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E",
  "prompt.edit": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",
  "prompt.unfavorite": "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E",
  "prompt.favorite": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
  "active.empty": "\u0412 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435 \u043D\u0435\u0442 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0445 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0439",
  "active.note": "\u0412\u0441\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u043D\u043E\u0441\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0434\u0438\u0430\u043B\u043E\u0433\u0443.",
  "history.empty": "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043E\u043A \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0431\u043B\u043E\u043D\u0430, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0433\u043E \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
  "history.more": "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435",
  "history.count": "\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 {n}",
  "history.jumpTitle": "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u044D\u0442\u043E\u043C\u0443 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044E \u0432 \u0434\u0438\u0430\u043B\u043E\u0433\u0435",
  "history.details": "\u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F",
  "banner.upcoming": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438",
  "banner.inChatCount": "{n} \u0432 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435",
  "banner.inChat": "\u0432 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435",
  "banner.collapse": "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0439",
  "banner.expand": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438",
  "banner.hide": "\u0421\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u043E\u0442\u0441\u0447\u0451\u0442",
  "banner.hideTime": "\u0421\u043A\u0440\u044B\u0442\u044C \u0432\u0440\u0435\u043C\u044F \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0441\u0447\u0451\u0442\u0430",
  "banner.showTime": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0440\u0435\u043C\u044F \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0441\u0447\u0451\u0442\u0430",
  "recurrence.repeatTitle": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F",
  "recurrence.oneoffTitle": "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F",
  "recurrence.repeatChip": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F",
  "recurrence.oneoffChip": "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F",
  "rule.sendNowTitle": "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u0441\u0435\u0439\u0447\u0430\u0441, \u043D\u0435 \u0434\u043E\u0436\u0438\u0434\u0430\u044F\u0441\u044C \u0441\u0447\u0451\u0442\u0447\u0438\u043A\u0430",
  "rule.sendNow": "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441",
  "rule.skipTitle": "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0446\u0438\u043A\u043B \u2014 \u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F",
  "rule.skip": "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C",
  "rule.cancelTitle": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E",
  "rule.cancel": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C",
  "rule.pause": "\u041F\u0430\u0443\u0437\u0430",
  "rule.pauseTitle": "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0442\u0441\u0447\u0451\u0442",
  "rule.resume": "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
  "rule.resumeTitle": "\u0412\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0442\u0441\u0447\u0451\u0442",
  "rule.paused": "\u041F\u0430\u0443\u0437\u0430",
  "rule.reset": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",
  "rule.resetTitle": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0442\u0430\u0439\u043C\u0435\u0440 \u0438 \u043D\u0430\u0447\u0430\u0442\u044C \u0446\u0438\u043A\u043B \u0437\u0430\u043D\u043E\u0432\u043E",
  "rule.scheduleDaily": "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E \u0432 {time}",
  "rule.scheduleInterval": "\u041A\u0430\u0436\u0434\u044B\u0435 {n} \u043C\u0438\u043D.",
  "rule.scheduleTime": "\u041F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438",
  "progress.untilSend": "\u0414\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C {time}",
  "progress.steps": "\u0425\u043E\u0434\u043E\u0432 \u0434\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438",
  "modal.folder.rename": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443",
  "modal.folder.subtitle": "\u041E\u0431\u043B\u0430\u0441\u0442\u044C {scope}",
  "modal.folder.newSubtitle": "\u0412\u0441\u0435 \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u043F\u0430\u043F\u043A\u0430\u0445",
  "modal.folder.name": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0430\u043F\u043A\u0438",
  "modal.folder.placeholder": "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0420\u0430\u0431\u043E\u0442\u0430",
  "modal.folder.hint": "\u041F\u0430\u043F\u043A\u0430 \u0431\u0443\u0434\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 {scope}.",
  "notice.folder.renamed": "\u041F\u0430\u043F\u043A\u0430 \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0430",
  "notice.folder.created": "\u041F\u0430\u043F\u043A\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0430",
  "modal.dirty.title": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u0435\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F?",
  "modal.dirty.message": "\u0412 \u0448\u0430\u0431\u043B\u043E\u043D\u0435 \u0435\u0441\u0442\u044C \u043D\u0435\u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F. \u041E\u043D\u0438 \u0431\u0443\u0434\u0443\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u044B.",
  "modal.dirty.confirm": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u0435\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F",
  "modal.dirty.cancel": "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
  "notice.template.fullRequired": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u043B\u043D\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E \u043F\u0440\u043E\u043C\u043F\u0442\u0430",
  "notice.template.shortRequired": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043B\u0438 \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u0439\u0442\u0435 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
  "notice.template.folderRequired": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043F\u0430\u043F\u043A\u0443 \u0434\u043B\u044F \u0448\u0430\u0431\u043B\u043E\u043D\u0430",
  "notice.template.copyCreated": "\u041A\u043E\u043F\u0438\u044F \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0430",
  "notice.template.saved": "\u0428\u0430\u0431\u043B\u043E\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D",
  "notice.template.created": "\u0428\u0430\u0431\u043B\u043E\u043D \u0441\u043E\u0437\u0434\u0430\u043D",
  "modal.template.editTitle": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D",
  "modal.template.newTitle": "\u041D\u043E\u0432\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D",
  "modal.template.editSubtitle": "\u041E\u0431\u043B\u0430\u0441\u0442\u044C {scope} \xB7 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0442\u0435\u043A\u0441\u0442\u0430 \u043F\u043E\u0432\u043B\u0438\u044F\u044E\u0442 \u043D\u0430 \u0431\u0443\u0434\u0443\u0449\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438",
  "modal.template.newSubtitle": "\u0428\u0430\u0431\u043B\u043E\u043D \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043F\u0430\u043F\u043A\u0435",
  "modal.template.copySuffix": " (\u043A\u043E\u043F\u0438\u044F)",
  "modal.template.copy": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043F\u0438\u044E",
  "modal.template.full": "\u041F\u043E\u043B\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u043F\u0440\u043E\u043C\u043F\u0442\u0430",
  "modal.template.fullPlaceholder": "\u0422\u0435\u043A\u0441\u0442, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0430\u0433\u0435\u043D\u0442\u2026",
  "modal.template.fullHint": "\u0418\u043C\u0435\u043D\u043D\u043E \u044D\u0442\u043E\u0442 \u0442\u0435\u043A\u0441\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0430\u0433\u0435\u043D\u0442\u0443 \u043F\u0440\u0438 \u043A\u043B\u0438\u043A\u0435 \u043F\u043E \u0448\u0430\u0431\u043B\u043E\u043D\u0443 \u0438 \u0432 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F\u0445.",
  "modal.template.short": "\u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u2014 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
  "modal.template.shortPlaceholder": "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041A\u043E\u0434-\u0440\u0435\u0432\u044C\u044E",
  "modal.template.generateTitle": "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 \u0434\u0438\u0430\u043B\u043E\u0433\u0430 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
  "modal.template.generating": "\u0413\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F\u2026",
  "modal.template.generate": "\u2728 \u0421\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "modal.template.generateHint": "\u041A\u043D\u043E\u043F\u043A\u0430 \u0434\u0435\u043B\u0430\u0435\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 \u0434\u0438\u0430\u043B\u043E\u0433\u0430; \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043C\u043E\u0436\u043D\u043E \u0438\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0434\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F.",
  "modal.template.folder": "\u041F\u0430\u043F\u043A\u0430",
  "modal.template.noFolders": "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u0430\u043F\u043E\u043A",
  "modal.template.createFolderHint": "\u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043F\u0430\u043F\u043A\u0443 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E \xAB\u0428\u0430\u0431\u043B\u043E\u043D\u044B\xBB \u2192 \xAB\u041D\u043E\u0432\u0430\u044F \u043F\u0430\u043F\u043A\u0430\xBB.",
  "modal.template.appearance": "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",
  "modal.template.font.default": "\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u0448\u0440\u0438\u0444\u0442",
  "modal.template.font.bold": "\u0416\u0438\u0440\u043D\u044B\u0439",
  "modal.template.font.italic": "\u041A\u0443\u0440\u0441\u0438\u0432",
  "modal.template.font.serif": "\u0421 \u0437\u0430\u0441\u0435\u0447\u043A\u0430\u043C\u0438",
  "modal.template.font.mono": "\u041C\u043E\u043D\u043E\u0448\u0438\u0440\u0438\u043D\u043D\u044B\u0439",
  "modal.template.colorLabel": "\u0426\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u043C\u0435\u0442\u043A\u0430",
  "modal.template.noColor": "\u0411\u0435\u0437 \u0446\u0432\u0435\u0442\u0430",
  "modal.template.colorAria": "\u0426\u0432\u0435\u0442 {value}",
  "modal.template.customColor": "\u0421\u0432\u043E\u0439 \u0446\u0432\u0435\u0442",
  "modal.template.favorite": "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
  "modal.template.favoriteHint": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0448\u0430\u0431\u043B\u043E\u043D \u0432 \u043A\u043E\u0440\u043D\u0435\u0432\u043E\u043C \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0435\xBB.",
  "modal.template.preview": "\u041F\u0440\u0438\u043C\u0435\u0440 \u0441\u0442\u0440\u043E\u043A\u0438 \u0432 {scope}:",
  "modal.template.shortFallback": "\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
  "notice.schedule.invalidAt": "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u0438 \u0432\u0440\u0435\u043C\u044F",
  "notice.schedule.invalidMinutes": "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043C\u0438\u043D\u0443\u0442 \u2014 \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 1",
  "notice.schedule.invalidRounds": "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0440\u0430\u0443\u043D\u0434\u043E\u0432",
  "schedule.hint.after": "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F: \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043C\u0438\u043D\u0443\u0442 \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F.",
  "schedule.hint.interval": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F: \u043F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B, \u0437\u0430\u0442\u0435\u043C \u0441\u043D\u043E\u0432\u0430 \u0447\u0435\u0440\u0435\u0437 \u043A\u0430\u0436\u0434\u044B\u0439 \u0442\u0430\u043A\u043E\u0439 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B.",
  "schedule.hint.at": "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F: \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0432 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u0442\u0443 \u0438 \u0432\u0440\u0435\u043C\u044F.",
  "schedule.hint.daily": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F: \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0432 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u0447\u0430\u0441\u043E\u0432\u043E\u043C \u043F\u043E\u044F\u0441\u0435.",
  "schedule.hint.afterRounds": "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u0430\u044F: \u043F\u043E\u0441\u043B\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0447\u0438\u0441\u043B\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432 \u0434\u0438\u0430\u043B\u043E\u0433\u0430.",
  "schedule.hint.everyRounds": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0430\u044F: \u043F\u043E\u0441\u043B\u0435 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0447\u0438\u0441\u043B\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432 \u0434\u0438\u0430\u043B\u043E\u0433\u0430.",
  "schedule.title": "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E",
  "schedule.subtitle": "\u0428\u0430\u0431\u043B\u043E\u043D \xAB{name}\xBB \xB7 \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0434\u0438\u0430\u043B\u043E\u0433",
  "schedule.saving": "\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435\u2026",
  "schedule.save": "\u0417\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "schedule.modeLabel": "\u041A\u043E\u0433\u0434\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
  "schedule.mode.after": "\u041E\u0434\u0438\u043D \u0440\u0430\u0437 \u2014 \u0447\u0435\u0440\u0435\u0437 N \u043C\u0438\u043D\u0443\u0442",
  "schedule.mode.interval": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0438 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 N \u043C\u0438\u043D\u0443\u0442",
  "schedule.mode.at": "\u041E\u0434\u0438\u043D \u0440\u0430\u0437 \u2014 \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u0442\u0443 \u0438 \u0432\u0440\u0435\u043C\u044F",
  "schedule.mode.daily": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0438 \u2014 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E \u0432 \u0437\u0430\u0434\u0430\u043D\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F",
  "schedule.mode.afterRounds": "\u041E\u0434\u0438\u043D \u0440\u0430\u0437 \u2014 \u0447\u0435\u0440\u0435\u0437 N \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432",
  "schedule.mode.everyRounds": "\u0426\u0438\u043A\u043B\u0438\u0447\u0435\u0441\u043A\u0438 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 N \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432",
  "schedule.minutesAfter": "\u0427\u0435\u0440\u0435\u0437 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0443\u0442",
  "schedule.intervalLabel": "\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B, \u043C\u0438\u043D\u0443\u0442",
  "schedule.atLabel": "\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F",
  "schedule.localTimezone": "\u0412 \u0432\u0430\u0448\u0435\u043C \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u043C \u0447\u0430\u0441\u043E\u0432\u043E\u043C \u043F\u043E\u044F\u0441\u0435: {timezone}",
  "schedule.timeLabel": "\u0412\u0440\u0435\u043C\u044F",
  "schedule.tzLabel": "\u0427\u0430\u0441\u043E\u0432\u043E\u0439 \u043F\u043E\u044F\u0441 IANA",
  "schedule.tzHint": "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, Europe/Moscow \u0438\u043B\u0438 Asia/Shanghai.",
  "schedule.roundsLabel": "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432",
  "schedule.roundsHint": "\u0425\u043E\u0434 \u2014 \u043E\u0434\u0438\u043D \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0430\u0433\u0435\u043D\u0442\u0430, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0432\u0441\u0435 \u0432\u044B\u0437\u043E\u0432\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432. \u0425\u043E\u0434\u044B, \u0432\u044B\u0437\u0432\u0430\u043D\u043D\u044B\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F\u043C\u0438, \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F.",
  "schedule.scopeNote": "\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u043D\u0435 \u043A\u043E\u043F\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0432 \u0434\u0440\u0443\u0433\u0438\u0435 \u0434\u0438\u0430\u043B\u043E\u0433\u0438 \u0438 \u0444\u043E\u0440\u043A\u0438.",
  "history.title": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043E\u043A",
  "history.subtitle": "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 \u0438 \u0440\u0443\u0447\u043D\u044B\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "history.view.sends": "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0438",
  "history.view.auto": "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435",
  "history.view.manual": "\u0420\u0443\u0447\u043D\u044B\u0435",
  "history.view.other": "\u041F\u0440\u043E\u043F\u0443\u0441\u043A\u0438 \u0438 \u043E\u0442\u043C\u0435\u043D\u044B",
  "history.view.all": "\u0412\u0441\u0435",
  "history.scopeAria": "\u041E\u0431\u043B\u0430\u0441\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u0438",
  "history.scope.current": "\u042D\u0442\u043E\u0442 \u0434\u0438\u0430\u043B\u043E\u0433",
  "history.scope.all": "\u0412\u0441\u0435 \u0434\u0438\u0430\u043B\u043E\u0433\u0438",
  "history.search": "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442\u0443\u2026",
  "history.loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u0438\u2026",
  "history.noMatches": "\u041F\u043E \u044D\u0442\u043E\u043C\u0443 \u0444\u0438\u043B\u044C\u0442\u0440\u0443 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043D\u0435\u0442",
  "history.injection": "\u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F",
  "history.manualSend": "\u0440\u0443\u0447\u043D\u0430\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430",
  "history.chat": "\u0434\u0438\u0430\u043B\u043E\u0433 {id}\u2026",
  "history.when": "\u041A\u043E\u0433\u0434\u0430:",
  "history.reason": "\u041F\u0440\u0438\u0447\u0438\u043D\u0430:",
  "history.result": "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442:",
  "history.chatLabel": "\u0414\u0438\u0430\u043B\u043E\u0433:",
  "history.textUnavailable": "(\u0442\u0435\u043A\u0441\u0442 \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D)",
  "history.zero": "0 \u0437\u0430\u043F\u0438\u0441\u0435\u0439",
  "history.range": "{from}\u2013{to} \u0438\u0437 {total}",
  "history.prev": "\u041D\u0430\u0437\u0430\u0434",
  "history.next": "\u0414\u0430\u043B\u0435\u0435",
  "settings.title": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 PROTEINJ",
  "settings.subtitle": "\u041F\u0430\u043F\u043A\u0438, \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0438 \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u0433\u0438\u043D\u0430",
  "settings.scopeSection": "\u041E\u0431\u043B\u0430\u0441\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "settings.scope.globalHint": "Global-\u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0432\u0438\u0434\u043D\u044B \u0432\u043E \u0432\u0441\u0435\u0445 \u0434\u0438\u0430\u043B\u043E\u0433\u0430\u0445.",
  "settings.scope.workspaceHint": "Workspace-\u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0432\u0438\u0434\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0434\u0438\u0430\u043B\u043E\u0433\u0430\u0445 \u044D\u0442\u043E\u0433\u043E \u0432\u043E\u0440\u043A\u0441\u043F\u0435\u0439\u0441\u0430.",
  "settings.scope.sessionHint": "Session-\u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0432\u0438\u0434\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435.",
  "settings.foldersEmpty": "\u0412 \u044D\u0442\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0435\u0449\u0451 \u043D\u0435\u0442 \u043F\u0430\u043F\u043E\u043A.",
  "settings.moveUp": "\u0412\u044B\u0448\u0435",
  "settings.moveUpAria": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \u0432\u044B\u0448\u0435",
  "settings.moveDown": "\u041D\u0438\u0436\u0435",
  "settings.moveDownAria": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \u043D\u0438\u0436\u0435",
  "settings.renameFolder": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443",
  "settings.deleteFolder": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0430\u043F\u043A\u0443",
  "settings.note": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \u0441 \u0448\u0430\u0431\u043B\u043E\u043D\u0430\u043C\u0438 \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F. \u0428\u0430\u0431\u043B\u043E\u043D\u044B, \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u0438 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 \u0438\u0437 \u0434\u0440\u0443\u0433\u0438\u0445 \u043E\u0431\u043B\u0430\u0441\u0442\u0435\u0439 \u043F\u0440\u0438 \u044D\u0442\u043E\u043C \u043D\u0435 \u0437\u0430\u0442\u0440\u0430\u0433\u0438\u0432\u0430\u044E\u0442\u0441\u044F. \u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0430\u043C\u0438 \u0443\u0434\u043E\u0431\u043D\u0435\u0435 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E \xAB\u0428\u0430\u0431\u043B\u043E\u043D\u044B\xBB \u0432 \u043F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430: \u0442\u0430\u043C \u0443 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0438 \u0435\u0441\u0442\u044C \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435, \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435, \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 \u0437\u0432\u0451\u0437\u0434\u043E\u0447\u043A\u0430.",
  "settings.behavior": "\u041F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
  "settings.confirmSend": "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u0443\u044E \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443 \u0448\u0430\u0431\u043B\u043E\u043D\u0430",
  "settings.confirmSendHint": "\u0415\u0441\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E, \u043A\u043B\u0438\u043A \u043F\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435. \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0432 \u043F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430 \u043D\u0435 \u0437\u0430\u0442\u0440\u0430\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F.",
  "settings.showCountdown": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u043E\u0442\u0441\u0447\u0451\u0442 \u043F\u043E\u0434 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u043C",
  "settings.showCountdownHint": "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0445 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0439 \u043D\u0430\u0434 \u043F\u043E\u043B\u0435\u043C \u0432\u0432\u043E\u0434\u0430. \u0415\u0441\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C, \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.",
  "settings.showSourceBadge": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043F\u043B\u0430\u0448\u043A\u0443 \u043D\u0430\u0434 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C\u0438 \u0438\u0437 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "settings.showSourceBadgeHint": "\u041F\u043B\u0430\u0448\u043A\u0430 \u0441 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\u043C \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u0438 \u0442\u0438\u043F\u043E\u043C \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438. \u0421\u0430\u043C\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0438 \u0435\u0433\u043E \u0442\u0435\u043A\u0441\u0442 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0432\u0438\u0434\u0438\u043C\u044B\u043C\u0438.",
  "settings.historySection": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F",
  "settings.clearHistory": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E",
  "settings.clearHistoryHint": "\u0411\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B \u0432\u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043E\u0431 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u0445, \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0445 \u0438 \u043E\u0442\u043C\u0435\u043D\u0430\u0445.",
  "controller.noChat": "\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D \u0434\u0438\u0430\u043B\u043E\u0433",
  "api.badResponse": "\u0421\u0435\u0440\u0432\u0435\u0440 \u0432\u0435\u0440\u043D\u0443\u043B \u043E\u0442\u0432\u0435\u0442 {status} \u0431\u0435\u0437 JSON",
  "api.requestFailed": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430 ({status})",
  "error.invalid-input": "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
  "error.too-large": "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
  "error.workspace-unavailable": "\u0423 \u044D\u0442\u043E\u0433\u043E \u0434\u0438\u0430\u043B\u043E\u0433\u0430 \u043D\u0435\u0442 \u0432\u043E\u0440\u043A\u0441\u043F\u0435\u0439\u0441\u0430",
  "error.invalid-scope": "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432",
  "error.session-unavailable": "\u0414\u0438\u0430\u043B\u043E\u0433 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
  "error.not-found": "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
  "error.folder-not-empty": "\u041F\u0430\u043F\u043A\u0430 \u043D\u0435 \u043F\u0443\u0441\u0442\u0430",
  "error.template-in-use": "\u0428\u0430\u0431\u043B\u043E\u043D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F",
  "error.rule-exists": "\u0423 \u044D\u0442\u043E\u0433\u043E \u0448\u0430\u0431\u043B\u043E\u043D\u0430 \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u0432 \u0434\u0430\u043D\u043D\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435",
  "error.invalid-action": "\u042D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0434\u043B\u044F \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438",
  "error.model-unavailable": "\u0412 \u044D\u0442\u043E\u043C \u0434\u0438\u0430\u043B\u043E\u0433\u0435 \u0435\u0449\u0451 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C",
  "error.generation-timeout": "\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B\u0430 \u0437\u0430 30 \u0441\u0435\u043A\u0443\u043D\u0434",
  "error.generation-failed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
  "error.unknown-method": "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441",
  "error.bad-json": "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 JSON \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
  "error.bad-response": "\u0421\u0435\u0440\u0432\u0435\u0440 \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442",
  "error.request-failed": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
  "controller.confirm": "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",
  "notice.template.deleted": "\u0428\u0430\u0431\u043B\u043E\u043D \u0443\u0434\u0430\u043B\u0451\u043D",
  "ask.deleteTemplate.title": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D?",
  "ask.deleteTemplate.message": "\u0428\u0430\u0431\u043B\u043E\u043D \xAB{name}\xBB \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0432 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F\u0445 ({rules}) \u0432 \u0434\u0438\u0430\u043B\u043E\u0433\u0430\u0445 ({sessions}). \u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D \u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u044D\u0442\u0438 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438?",
  "ask.deleteTemplate.confirm": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438",
  "notice.template.deletedCancelled": "\u0428\u0430\u0431\u043B\u043E\u043D \u0443\u0434\u0430\u043B\u0451\u043D, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u044B",
  "notice.folder.deleted": "\u041F\u0430\u043F\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430",
  "ask.deleteFolder.title": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0430\u043F\u043A\u0443?",
  "ask.deleteFolder.message": "\u0412 \u043F\u0430\u043F\u043A\u0435 \xAB{name}\xBB \u0435\u0441\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u044B ({templates}) \u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 ({rules}). \u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0430\u043F\u043A\u0443 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C\u0438?",
  "ask.deleteFolder.confirm": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0441\u0451",
  "notice.folder.deletedWithTemplates": "\u041F\u0430\u043F\u043A\u0430 \u0438 \u0435\u0451 \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0443\u0434\u0430\u043B\u0435\u043D\u044B",
  "ask.cancelRule.title": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E?",
  "ask.cancelRule.message": "\u0428\u0430\u0431\u043B\u043E\u043D \xAB{name}\xBB \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u0432 \u044D\u0442\u043E\u0442 \u0434\u0438\u0430\u043B\u043E\u0433.",
  "ask.cancelRule.confirm": "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E",
  "ask.cancelRule.cancel": "\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C",
  "notice.injection.cancelled": "\u0418\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430",
  "notice.injection.sendFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044E",
  "notice.injection.sentNow": "\u0418\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0441\u0435\u0439\u0447\u0430\u0441",
  "notice.injection.skipped": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u0430",
  "notice.injection.paused": "\u0418\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
  "notice.injection.resumed": "\u041E\u0442\u0441\u0447\u0451\u0442 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D",
  "notice.injection.reset": "\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u0431\u0440\u043E\u0448\u0435\u043D",
  "notice.template.sent": "\u0428\u0430\u0431\u043B\u043E\u043D \xAB{name}\xBB \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D",
  "ask.sendTemplate.title": "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D?",
  "ask.sendTemplate.message": "\u041F\u043E\u043B\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \xAB{name}\xBB \u0431\u0443\u0434\u0435\u0442 \u0441\u0440\u0430\u0437\u0443 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0430\u0433\u0435\u043D\u0442\u0443 \u0432 \u044D\u0442\u043E\u0442 \u0434\u0438\u0430\u043B\u043E\u0433.",
  "ask.sendTemplate.confirm": "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
  "notice.input.unavailable": "\u041F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430 \u044D\u0442\u043E\u0433\u043E \u0434\u0438\u0430\u043B\u043E\u0433\u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
  "notice.copy.failed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D: \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0438\u043B\u0438 \u0441\u0435\u0439\u0447\u0430\u0441 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F",
  "notice.copy.done": "\u0428\u0430\u0431\u043B\u043E\u043D \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0432 \u043F\u043E\u043B\u0435 \u0432\u0432\u043E\u0434\u0430",
  "notice.rule.scheduled": "\u0418\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0430",
  "notice.settings.saved": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B",
  "ask.clearHistory.title": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E?",
  "ask.clearHistory.message": "\u0411\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B \u0432\u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043E\u0431 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u0445, \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0445 \u0438 \u043E\u0442\u043C\u0435\u043D\u0430\u0445 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432. \u0421\u0430\u043C\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u044B \u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u0438 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.",
  "ask.clearHistory.confirm": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E",
  "notice.history.cleared": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0447\u0438\u0449\u0435\u043D\u0430",
  "notice.history.anchorNotFound": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043D\u0430\u0439\u0442\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",
  "notice.history.sessionUnavailable": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0438\u0430\u043B\u043E\u0433 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",
  "notice.history.messageNotLoaded": "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E \u0432 \u043B\u0435\u043D\u0442\u0443. \u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0434\u0438\u0430\u043B\u043E\u0433\u0430 \u0432\u044B\u0448\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437."
};

// client/src/i18nCore.js
var LOCALE_NS = "proteinj";
var PROTEINJ_DICTIONARIES = { en, ru };
function pluralCategory(locale, number) {
  const tag = String(locale ?? "en").toLowerCase().startsWith("ru") ? "ru" : "en";
  try {
    return new Intl.PluralRules(tag).select(number);
  } catch {
    return number === 1 ? "one" : "other";
  }
}
function translateDirect(locale, key, params) {
  const dict = PROTEINJ_DICTIONARIES[String(locale ?? "en").toLowerCase().startsWith("ru") ? "ru" : "en"];
  let text = dict[key] ?? en[key] ?? key;
  if (params) {
    text = text.replace(/\{(\w+)\}/g, (match, name) => name in params ? String(params[name]) : match);
  }
  return text;
}
function translatePluralDirect(locale, key, number, params = {}) {
  const category = pluralCategory(locale, number);
  let text = translateDirect(locale, `${key}.${category}`, { n: number, ...params });
  if (text === `${key}.${category}`) text = translateDirect(locale, `${key}.other`, { n: number, ...params });
  return text;
}
function createTranslator(locale) {
  return {
    t: (key, params) => translateDirect(locale, key, params),
    tp: (key, number, params) => translatePluralDirect(locale, key, number, params)
  };
}
function localeApiFor(localeService) {
  const t = localeService.bind(LOCALE_NS);
  const tp = (key, number, params = {}) => {
    const category = pluralCategory(localeService.getSnapshot().active, number);
    let text = t(`${key}.${category}`, { n: number, ...params });
    if (text === `${key}.${category}`) text = t(`${key}.other`, { n: number, ...params });
    return text;
  };
  return { t, tp, getLocale: () => localeService.getSnapshot().active };
}
function describeApiError(error, locale, t) {
  const message = error instanceof Error ? error.message : String(error);
  if (String(locale ?? "en").toLowerCase().startsWith("ru")) return message;
  const code = error && typeof error === "object" ? error.code : void 0;
  if (typeof code === "string") {
    const key = `error.${code}`;
    const text = t(key);
    if (text !== key) return text;
  }
  return message;
}

// client/src/i18n.jsx
var FALLBACK_CONTEXT = createTranslator("en");
var I18nContext = (0, import_react2.createContext)({ ...FALLBACK_CONTEXT, locale: "en" });
function I18nProvider({ localeService, children }) {
  const subscribe = (0, import_react2.useMemo)(() => (listener) => localeService.subscribe(listener), [localeService]);
  const getSnapshot = (0, import_react2.useMemo)(() => () => localeService.getSnapshot(), [localeService]);
  const snapshot = (0, import_react2.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
  const api = (0, import_react2.useMemo)(() => localeApiFor(localeService), [localeService]);
  const value = (0, import_react2.useMemo)(() => ({ ...api, locale: snapshot.active }), [api, snapshot.active, snapshot.revision]);
  return /* @__PURE__ */ import_react2.default.createElement(I18nContext.Provider, { value }, children);
}
function useI18n() {
  return (0, import_react2.useContext)(I18nContext);
}

// client/src/progress.js
function roundStepState(rule) {
  const total = Math.max(1, Math.min(5, Number.isFinite(rule.roundsTotal) ? rule.roundsTotal : 5));
  const remaining = Math.max(0, Math.min(total, rule.roundsRemaining ?? 0));
  return { total, remaining, filled: total - remaining };
}

// client/src/RuleBits.jsx
function RecurrenceMark({ rule, iconOnly = false }) {
  const { t } = useI18n();
  const cyclic = rule.recurrence === "repeat";
  const title = cyclic ? t("recurrence.repeatTitle") : t("recurrence.oneoffTitle");
  if (iconOnly) {
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "proteinj-recurrence-marker", title, "aria-label": title }, cyclic ? /* @__PURE__ */ import_react3.default.createElement(RepeatIcon, { size: 14 }) : /* @__PURE__ */ import_react3.default.createElement(OnceIcon, { size: 14 }));
  }
  return /* @__PURE__ */ import_react3.default.createElement("span", { className: "proteinj-recurrence-chip", title }, cyclic ? /* @__PURE__ */ import_react3.default.createElement(RepeatIcon, { size: 12 }) : /* @__PURE__ */ import_react3.default.createElement(OnceIcon, { size: 12 }), cyclic ? t("recurrence.repeatChip") : t("recurrence.oneoffChip"));
}
function countdownText(rule, now, t, tp) {
  return rule.triggerKind === "time" ? formatDuration((rule.dueAt ?? 0) - now) : roundCountdown(rule, tp);
}
function TimeUrgencyProgress({ rule, now }) {
  const { t } = useI18n();
  const total = 6e4;
  const remaining = Math.max(0, Math.min(total, (rule.dueAt ?? 0) - now));
  const percent = Math.round((1 - remaining / total) * 100);
  const label = t("progress.untilSend", { time: formatDuration(remaining) });
  return /* @__PURE__ */ import_react3.default.createElement(
    "span",
    {
      className: `proteinj-rule-countdown proteinj-time-progress ${urgency(rule, now)}`,
      role: "progressbar",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": percent,
      "aria-valuetext": label,
      title: label
    },
    /* @__PURE__ */ import_react3.default.createElement("span", { className: "proteinj-time-progress-fill", style: { width: `${percent}%` } })
  );
}
function RoundStepProgress({ rule }) {
  const { t, tp } = useI18n();
  const { total, remaining, filled } = roundStepState(rule);
  const label = `${t("progress.steps")}: ${tp("rounds.left", remaining)}`;
  return /* @__PURE__ */ import_react3.default.createElement(
    "span",
    {
      className: "proteinj-rule-countdown proteinj-step-progress",
      role: "progressbar",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": total,
      "aria-valuenow": filled,
      title: label
    },
    Array.from({ length: total }, (_, index) => /* @__PURE__ */ import_react3.default.createElement("span", { key: index, className: `proteinj-step-dot ${index < filled ? "is-filled" : ""}` }))
  );
}
function RuleCountdown({ rule, now, timeVisible = true, onToggleTime = null }) {
  const { t, tp } = useI18n();
  if (rule.paused) {
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "proteinj-rule-countdown is-paused" }, /* @__PURE__ */ import_react3.default.createElement(PauseIcon, { size: 13 }), /* @__PURE__ */ import_react3.default.createElement("span", null, t("rule.paused")));
  }
  if (rule.triggerKind === "time") {
    if ((rule.dueAt ?? 0) - now <= 6e4) return /* @__PURE__ */ import_react3.default.createElement(TimeUrgencyProgress, { rule, now });
  } else if ((rule.roundsRemaining ?? 0) > 0 && (rule.roundsRemaining ?? 0) <= 5) {
    return /* @__PURE__ */ import_react3.default.createElement(RoundStepProgress, { rule });
  }
  const timeText = countdownText(rule, now, t, tp);
  const content = /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, rule.triggerKind === "time" ? /* @__PURE__ */ import_react3.default.createElement(ClockIcon, { size: 13 }) : /* @__PURE__ */ import_react3.default.createElement(StepsIcon, { size: 13 }), timeVisible && /* @__PURE__ */ import_react3.default.createElement("span", null, timeText));
  if (!onToggleTime) {
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: `proteinj-rule-countdown ${urgency(rule, now)}` }, content);
  }
  const label = timeVisible ? t("banner.hideTime") : t("banner.showTime");
  return /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `proteinj-rule-countdown proteinj-countdown-toggle ${urgency(rule, now)}`,
      title: label,
      "aria-label": timeVisible ? `${label}: ${timeText}` : label,
      onClick: onToggleTime
    },
    content
  );
}
function RuleActions({ rule, controller, iconOnly = false }) {
  const { t } = useI18n();
  const buttonClass = iconOnly ? "proteinj-action-btn" : "proteinj-small-btn";
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "proteinj-rule-actions" }, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `${buttonClass} is-primary`,
      onClick: () => {
        void controller.ruleAction(rule, "sendNow");
      },
      title: t("rule.sendNowTitle"),
      "aria-label": t("rule.sendNow")
    },
    /* @__PURE__ */ import_react3.default.createElement(PlayIcon, { size: 12 }),
    !iconOnly && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, " ", t("rule.sendNow"))
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: buttonClass,
      onClick: () => {
        void controller.ruleAction(rule, rule.paused ? "resume" : "pause");
      },
      title: rule.paused ? t("rule.resumeTitle") : t("rule.pauseTitle"),
      "aria-label": rule.paused ? t("rule.resume") : t("rule.pause")
    },
    rule.paused ? /* @__PURE__ */ import_react3.default.createElement(ResumeIcon, { size: 12 }) : /* @__PURE__ */ import_react3.default.createElement(PauseIcon, { size: 12 }),
    !iconOnly && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, " ", rule.paused ? t("rule.resume") : t("rule.pause"))
  ), (rule.recurrence === "repeat" || rule.triggerKind === "time" && rule.scheduleKind === "delay") && /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: buttonClass,
      onClick: () => {
        void controller.ruleAction(rule, "reset");
      },
      title: t("rule.resetTitle"),
      "aria-label": t("rule.reset")
    },
    /* @__PURE__ */ import_react3.default.createElement(RewindIcon, { size: 12 }),
    !iconOnly && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, " ", t("rule.reset"))
  ), rule.recurrence === "repeat" && /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: buttonClass,
      onClick: () => {
        void controller.ruleAction(rule, "skip");
      },
      title: t("rule.skipTitle"),
      "aria-label": t("rule.skip")
    },
    /* @__PURE__ */ import_react3.default.createElement(SkipIcon, { size: 12 }),
    !iconOnly && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, " ", t("rule.skip"))
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: `${buttonClass} is-danger`,
      onClick: () => {
        void controller.ruleAction(rule, "cancel");
      },
      title: t("rule.cancelTitle"),
      "aria-label": t("rule.cancel")
    },
    /* @__PURE__ */ import_react3.default.createElement(CancelIcon, { size: 12 }),
    !iconOnly && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, " ", t("rule.cancel"))
  ));
}
function RuleCard({ rule, now, controller }) {
  const { t, tp } = useI18n();
  const trigger = rule.triggerKind === "time" ? rule.scheduleKind === "daily" ? t("rule.scheduleDaily", { time: rule.time }) : rule.scheduleKind === "interval" ? t("rule.scheduleInterval", { n: Math.round(rule.intervalMs / 6e4) }) : t("rule.scheduleTime") : rule.recurrence === "repeat" ? tp("rounds.every", rule.roundsTotal) : tp("rounds.after", rule.roundsTotal);
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "proteinj-rule-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "proteinj-rule-title" }, /* @__PURE__ */ import_react3.default.createElement("span", null, rule.templateShort), /* @__PURE__ */ import_react3.default.createElement(RecurrenceMark, { rule })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "proteinj-rule-line" }, /* @__PURE__ */ import_react3.default.createElement(RuleCountdown, { rule, now }), /* @__PURE__ */ import_react3.default.createElement("span", { className: "proteinj-meta-inline" }, trigger)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "proteinj-rule-line" }, /* @__PURE__ */ import_react3.default.createElement(RuleActions, { rule, controller })));
}

// client/src/styles.js
var styles = String.raw`
.proteinj-layer, .proteinj-trigger, .proteinj-modal-backdrop, .proteinj-toast, .proteinj-badge-wrap, .proteinj-banner {
  font-family: var(--dsw-font-family, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif);
  font-size: 13px;
  line-height: 1.42;
  color: var(--dsw-alias-label-primary, currentColor);
  --proteinj-global: var(--dsw-alias-state-business-primary, currentColor);
  --proteinj-workspace: var(--dsw-alias-state-done-primary, currentColor);
  --proteinj-session: var(--dsw-alias-state-success-primary, currentColor);
  --proteinj-surface: var(--dsw-alias-bg-layer-2, Canvas);
  --proteinj-surface-2: var(--dsw-alias-bg-layer-1, Canvas);
  --proteinj-border: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.2));
  --proteinj-border-strong: var(--dsw-alias-border-l4, rgba(127, 127, 127, 0.3));
  --proteinj-muted: var(--dsw-alias-label-secondary, currentColor);
  --proteinj-brand: var(--dsw-alias-state-business-primary, var(--dsw-alias-link, currentColor));
  --proteinj-danger: var(--dsw-alias-state-error-primary, currentColor);
  --proteinj-success: var(--dsw-alias-state-success-primary, currentColor);
  --proteinj-warn: var(--dsw-alias-state-warn-primary, currentColor);
  --proteinj-hover: var(--dsw-alias-interactive-bg-hover, transparent);
  --proteinj-focus: var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, currentColor));
}
.proteinj-layer { position: fixed; inset: 0; z-index: 9000; }
.proteinj-layer *, .proteinj-banner *, .proteinj-badge *, .proteinj-modal-backdrop *, .proteinj-toast * { box-sizing: border-box; }
.proteinj-layer button, .proteinj-banner button, .proteinj-modal-backdrop button, .proteinj-badge-wrap button { font: inherit; }
.proteinj-trigger {
  appearance: none; cursor: pointer; border: 1px solid transparent; background: transparent;
  color: var(--dsw-alias-label-secondary, currentColor); height: 28px; padding: 0 7px;
  border-radius: var(--dsw-radius-sm, 8px); display: inline-flex; align-items: center; gap: 5px;
  font: inherit; font-size: 13px; font-weight: 500; line-height: 1; white-space: nowrap;
}
.proteinj-trigger:hover, .proteinj-trigger.is-active {
  color: var(--dsw-alias-label-primary, currentColor);
  background: var(--proteinj-hover);
}
.proteinj-trigger.is-active { border-color: var(--dsw-alias-border-l2, transparent); }
.proteinj-trigger-count {
  display: inline-flex; align-items: center; justify-content: center; min-width: 16px; height: 16px;
  padding: 0 4px; border-radius: 999px; font-size: 9.5px; font-weight: 750;
  color: var(--dsw-alias-label-on-color, white); background: var(--dsw-alias-button-info-fill, var(--proteinj-brand));
}
.proteinj-template-mark {
  width: 3px; height: 24px; flex: none; border-radius: 3px; align-self: stretch; margin: 4px 0 4px 2px;
  background: var(--proteinj-template-color, transparent);
}
.proteinj-prompt-row { align-items: stretch; }
.proteinj-prompt-row .proteinj-icons { align-self: center; }
.proteinj-template-title-text {
  color: color-mix(in srgb, var(--proteinj-template-color, currentColor) 35%, var(--dsw-alias-label-primary, #1f2328));
}
.proteinj-meta-inline { color: var(--proteinj-muted); font-size: 10.5px; }
.proteinj-recurrence-marker {
  display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px;
  border-radius: 7px; flex: none; color: var(--proteinj-brand);
  background: color-mix(in srgb, var(--proteinj-brand) 10%, transparent);
}
.proteinj-click-layer { pointer-events: auto; }
.proteinj-menu,
.proteinj-flyout {
  position: fixed;
  width: 390px;
  max-width: calc(100vw - 20px);
  max-height: min(680px, calc(100vh - 84px));
  overflow-y: auto;
  border: 0;
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-menu-surface-fill, var(--dsw-specific-menu, var(--proteinj-surface)));
  box-shadow: var(--dsw-elevation-prominent, var(--dsw-elevation-panel, 0 16px 40px rgba(0, 0, 0, 0.18)));
  color: var(--dsw-alias-label-primary, currentColor);
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(20px));
}
.proteinj-flyout { width: 370px; }
.proteinj-menu-pad { padding: 10px; }
.proteinj-menu-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px 7px;
}
.proteinj-brandline { display: flex; align-items: center; gap: 6px; font-weight: 600; letter-spacing: 0.02em; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.proteinj-brand-mark {
  width: 20px; height: 20px; border-radius: var(--dsw-radius-sm, 8px); display: inline-flex; align-items: center; justify-content: center;
  background: transparent; color: var(--dsw-alias-label-primary);
}
.proteinj-section-label {
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 5px 3px; color: var(--proteinj-muted); font-size: 11px; font-weight: 650;
  letter-spacing: 0.06em; text-transform: uppercase;
}
.proteinj-scopes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; padding: 0 0 6px; }
.proteinj-scope {
  appearance: none; cursor: pointer; border: 0.5px solid var(--proteinj-border); border-radius: var(--dsw-radius-sm, 8px);
  background: transparent; color: var(--dsw-alias-label-primary);
  min-width: 0; min-height: 42px; padding: 6px 7px; display: flex; flex-direction: row; align-items: center; gap: 6px;
  transition: background .12s, border-color .12s;
}
.proteinj-scope:hover:not(:disabled) { border-color: var(--proteinj-scope-color); background: var(--proteinj-hover); }
.proteinj-scope.is-active {
  border-color: var(--proteinj-scope-color);
  background: var(--dsw-alias-button-ghost-active-fill, var(--proteinj-hover));
  box-shadow: none;
}
.proteinj-scope:disabled { opacity: .42; cursor: not-allowed; }
.proteinj-scope-icon { flex: none; width: 22px; height: 22px; align-items: center; justify-content: center; color: color-mix(in srgb, var(--proteinj-scope-color) 58%, var(--dsw-alias-label-primary, #1f2328)); display: inline-flex; }
.proteinj-scope.is-active .proteinj-scope-icon { color: var(--proteinj-scope-color); }
.proteinj-scope-text { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 1px; }
.proteinj-scope-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 650; font-size: 11.5px; line-height: 1.1; }
.proteinj-scope-count { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 9.5px; line-height: 1.15; color: var(--proteinj-muted); }
.proteinj-folder-list { max-height: 190px; overflow-y: auto; padding-right: 2px; }
.proteinj-row {
  display: flex; align-items: center; gap: 6px; min-height: 32px; border-radius: 8px;
  padding: 1px 3px; color: inherit;
}
.proteinj-row:hover, .proteinj-row.is-selected { background: var(--proteinj-hover); }
.proteinj-row-main {
  flex: 1 1 auto; min-width: 0; appearance: none; border: 0; background: transparent; color: inherit;
  display: flex; align-items: center; gap: 8px; padding: 4px 5px; text-align: left; cursor: pointer; border-radius: 8px;
}
.proteinj-trigger:focus-visible, .proteinj-row-main:focus-visible, .proteinj-icon-btn:focus-visible, .proteinj-btn:focus-visible, .proteinj-scope:focus-visible, .proteinj-banner button:focus-visible {
  outline: 2px solid var(--proteinj-focus); outline-offset: 1px;
}
.proteinj-folder-glyph { display: inline-flex; color: color-mix(in srgb, var(--proteinj-scope-color) 58%, var(--dsw-alias-label-primary, #1f2328)); flex: none; }
.proteinj-folder-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.proteinj-folder-count { margin-left: auto; font-size: 11px; color: var(--proteinj-muted); }
.proteinj-chevron { color: var(--proteinj-muted); display: inline-flex; flex: none; }
.proteinj-profile-row { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.proteinj-prompt-copy { min-width: 0; flex: 1 1 auto; display: flex; flex-direction: column; gap: 1px; align-items: flex-start; }
.proteinj-prompt-title { display: flex; align-items: center; gap: 6px; max-width: 100%; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.proteinj-prompt-meta { font-size: 10.5px; color: var(--proteinj-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
.proteinj-scope-pill {
  font-size: 9px; text-transform: uppercase; letter-spacing: .05em; font-weight: 700;
  padding: 1px 5px; border-radius: 999px; color: color-mix(in srgb, var(--proteinj-scope-color) 42%, var(--dsw-alias-label-primary, #1f2328));
  background: color-mix(in srgb, var(--proteinj-scope-color) 13%, transparent); flex: none;
}
.proteinj-star-btn { color: color-mix(in srgb, var(--proteinj-scope-color) 64%, var(--dsw-alias-label-primary, #1f2328)); }
.proteinj-star-btn.is-off { color: var(--proteinj-muted); }
.proteinj-icons { display: flex; align-items: center; gap: 1px; flex: none; }
.proteinj-icon-btn {
  appearance: none; border: 0; background: transparent; color: var(--proteinj-muted); cursor: pointer;
  width: 28px; height: 28px; padding: 0; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
  position: relative;
}
.proteinj-icon-btn:hover { color: var(--dsw-alias-label-primary); background: var(--proteinj-hover); }
.proteinj-icon-btn.is-danger:hover { color: var(--proteinj-danger); background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--proteinj-danger) 11%, transparent)); }
.proteinj-icon-btn:disabled { opacity: .4; cursor: default; }
.proteinj-recurrence-badge {
  position: absolute; right: -1px; bottom: -1px; min-width: 13px; height: 13px; padding: 0 2px; border-radius: 6px;
  display: inline-flex; align-items: center; justify-content: center; font-size: 8px; font-weight: 800;
  line-height: 1; background: var(--proteinj-surface); color: var(--proteinj-brand); border: 1px solid var(--proteinj-border);
}
.proteinj-font-bold { font-weight: 800; }
.proteinj-font-italic { font-style: italic; }
.proteinj-font-serif { font-family: Georgia, "Times New Roman", serif; font-size: 14px; }
.proteinj-font-mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 12px; }
.proteinj-divider { height: 1px; margin: 6px 0 2px; background: var(--proteinj-border); }
.proteinj-footer-item {
  width: 100%; display: flex; align-items: center; gap: 7px; padding: 6px 6px; border: 0; background: transparent;
  color: inherit; border-radius: 9px; cursor: pointer; text-align: left;
}
.proteinj-footer-item:hover, .proteinj-footer-item.is-selected { background: var(--proteinj-hover); }
.proteinj-footer-item .proteinj-spacer { flex: 1; }
.proteinj-count-bubble {
  display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 19px; padding: 0 6px;
  border-radius: 999px; font-size: 10.5px; font-weight: 700; background: color-mix(in srgb, var(--proteinj-brand) 14%, transparent);
  color: var(--proteinj-brand);
}
.proteinj-empty { padding: 16px 10px; text-align: center; color: var(--proteinj-muted); font-size: 12px; }
.proteinj-flyout-head { padding: 10px 12px 6px; display: flex; align-items: center; gap: 8px; font-weight: 700; }
.proteinj-flyout-body { padding: 0 6px 7px; }
.proteinj-flyout-foot { padding: 6px 10px 8px; border-top: 1px solid var(--proteinj-border); }
.proteinj-small-btn {
  appearance: none; cursor: pointer; border: 0.5px solid var(--proteinj-border); border-radius: var(--dsw-radius-sm, 8px);
  background: transparent; color: var(--proteinj-muted); padding: 4px 7px; font-size: 10.5px; line-height: 1.3; white-space: nowrap;
}
.proteinj-small-btn:hover { color: var(--dsw-alias-label-primary); background: var(--proteinj-hover); border-color: var(--proteinj-border-strong); }
.proteinj-small-btn.is-primary { color: var(--proteinj-brand); border-color: color-mix(in srgb, var(--proteinj-brand) 45%, var(--proteinj-border)); }
.proteinj-small-btn.is-danger { color: var(--proteinj-danger); border-color: color-mix(in srgb, var(--proteinj-danger) 40%, var(--proteinj-border)); }
.proteinj-small-btn:disabled { opacity: .4; cursor: default; }
.proteinj-action-btn {
  appearance: none; display: inline-flex; align-items: center; justify-content: center; flex: none;
  width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--dsw-radius-sm, 8px);
  background: transparent; color: var(--proteinj-muted); cursor: pointer;
}
.proteinj-action-btn:hover { color: var(--dsw-alias-label-primary); background: var(--proteinj-hover); }
.proteinj-action-btn.is-primary { color: var(--proteinj-brand); }
.proteinj-action-btn.is-danger { color: var(--proteinj-danger); }
.proteinj-action-btn.is-danger:hover { background: var(--dsw-alias-interactive-bg-hover-danger, color-mix(in srgb, var(--proteinj-danger) 11%, transparent)); }
.proteinj-action-btn:disabled { opacity: .4; cursor: default; }
.proteinj-action-btn:focus-visible { outline: 2px solid var(--proteinj-focus); outline-offset: 1px; }
.proteinj-rule-card { padding: 5px 3px 6px; border-bottom: 1px solid var(--proteinj-border); }
.proteinj-rule-card:last-child { border-bottom: 0; }
.proteinj-rule-title { display: flex; align-items: center; gap: 6px; font-weight: 650; flex-wrap: wrap; }
.proteinj-rule-line { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
.proteinj-rule-countdown { display: inline-flex; align-items: center; gap: 5px; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--proteinj-brand); }
.proteinj-rule-countdown.is-soon { color: var(--proteinj-warn); }
.proteinj-rule-countdown.is-imminent { color: var(--proteinj-danger); }
.proteinj-rule-countdown.is-paused { color: var(--proteinj-warn); }
.proteinj-time-progress {
  display: block; width: 72px; height: 6px; flex: none; padding: 0; margin: 0;
  border-radius: 999px; overflow: hidden;
  background: color-mix(in srgb, currentColor 18%, transparent);
}
.proteinj-time-progress-fill {
  display: block; height: 100%; border-radius: inherit; background: currentColor;
  transition: width .35s linear;
}
.proteinj-step-progress { gap: 3px; flex: none; }
.proteinj-step-dot {
  box-sizing: border-box; width: 6px; height: 6px; border-radius: 50%;
  border: 1px solid var(--proteinj-border-strong); background: transparent;
}
.proteinj-step-dot.is-filled { border-color: var(--proteinj-success); background: var(--proteinj-success); }
button.proteinj-rule-countdown {
  appearance: none; border: 0; padding: 2px 4px; margin: -2px -4px; border-radius: 6px;
  background: transparent; cursor: pointer; font-family: inherit; font-size: inherit; line-height: inherit;
}
button.proteinj-rule-countdown:hover { background: var(--proteinj-hover); }
button.proteinj-rule-countdown:focus-visible { outline: 2px solid var(--proteinj-focus); outline-offset: 1px; }
.proteinj-rule-actions { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.proteinj-recurrence-chip {
  display: inline-flex; align-items: center; gap: 3px; font-size: 10px; font-weight: 650; padding: 1px 6px;
  border-radius: 999px; color: var(--proteinj-brand); background: color-mix(in srgb, var(--proteinj-brand) 10%, transparent);
}
button.proteinj-history-item {
  appearance: none; width: 100%; display: flex; align-items: flex-start; gap: 6px; padding: 5px 4px;
  border: 0; border-bottom: 1px solid var(--proteinj-border); border-radius: 0; background: transparent;
  color: inherit; text-align: left; cursor: pointer; font: inherit; font-size: 12px; margin: 0;
}
button.proteinj-history-item:last-child { border-bottom: 0; }
button.proteinj-history-item:hover { background: var(--proteinj-hover); }
.proteinj-history-dot { width: 6px; height: 6px; margin-top: 5px; border-radius: 50%; flex: none; background: var(--proteinj-scope-color); }
.proteinj-history-main { min-width: 0; flex: 1; }
.proteinj-history-title { display: block; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.proteinj-history-sub { display: block; color: var(--proteinj-muted); font-size: 10.5px; margin-top: 1px; }
.proteinj-badge-wrap { display: flex; padding: 0 0 1px; }
.proteinj-source-badge {
  display: inline-flex; align-items: center; gap: 6px; width: fit-content; padding: 2px 8px 2px 6px;
  border: 0.5px solid var(--proteinj-border); border-bottom: 0; border-radius: var(--dsw-radius-sm, 8px) var(--dsw-radius-sm, 8px) 0 0;
  color: var(--proteinj-muted); font-size: 10.5px; font-weight: 650;
  background: var(--dsw-alias-bg-layer-2, transparent);
}
.proteinj-source-badge b { color: var(--proteinj-brand); letter-spacing: 0.05em; }

.proteinj-banner {
  box-sizing: border-box; min-width: 0;
  width: calc(100% - var(--dsh-composer-side-clearance, 0px) - var(--dsh-composer-side-clearance, 0px) - var(--dsh-composer-dock-inset, 0px) - var(--dsh-composer-dock-inset, 0px) - var(--dsh-composer-dock-inset, 0px) - var(--dsh-composer-dock-inset, 0px));
  max-width: calc(var(--dsh-composer-card-max-width, 100%) - var(--dsh-composer-dock-inset, 0px) - var(--dsh-composer-dock-inset, 0px) - var(--dsh-composer-dock-inset, 0px) - var(--dsh-composer-dock-inset, 0px));
  margin: 0 auto 8px;
  font-size: 13px; line-height: 1.4; color: var(--dsw-alias-label-primary);
}
.proteinj-banner-inner {
  border: 0;
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-menu-surface-fill, var(--dsw-specific-menu, var(--proteinj-surface)));
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(20px));
  box-shadow: var(--dsw-elevation-panel, 0 6px 20px rgba(0, 0, 0, 0.08));
  padding: 4px 7px 4px 10px; overflow: hidden;
}
.proteinj-banner-head { display: flex; align-items: center; gap: 6px; min-height: 22px; }
.proteinj-banner-title { display: flex; align-items: center; gap: 6px; font-weight: 500; line-height: 22px; color: var(--dsw-alias-label-primary); }
.proteinj-banner-title small { color: var(--dsw-alias-label-secondary); font-weight: 400; }
.proteinj-banner-head .proteinj-spacer { flex: 1; }
.proteinj-banner-toggle { width: 24px; height: 24px; border: 0; border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.proteinj-banner-toggle:hover { background: var(--proteinj-hover); color: var(--dsw-alias-label-primary); }
.proteinj-banner-list { display: flex; flex-direction: column; max-height: min(34vh, 300px); overflow-y: auto; margin-top: 3px; }
.proteinj-banner-row { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; padding: 3px 1px; border-top: 0.5px solid var(--dsw-alias-border-l2); }
.proteinj-banner-row:first-child { border-top: 0; }
.proteinj-banner-row .proteinj-template-mark { height: 20px; margin-top: 2px; margin-bottom: 2px; }
.proteinj-banner-row .proteinj-recurrence-marker { flex: none; }
.proteinj-banner-row .proteinj-rule-name { min-width: 0; max-width: 220px; flex: 0 1 auto; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.proteinj-banner-row .proteinj-rule-countdown { margin-left: auto; flex: none; white-space: nowrap; font-size: 12px; gap: 4px; }
.proteinj-banner-row .proteinj-rule-actions { margin-left: 0; flex: none; flex-wrap: nowrap; gap: 1px; }
.proteinj-banner-summary { display: flex; flex-direction: column; }

.proteinj-modal-backdrop {
  position: fixed; inset: 0; z-index: 9100; background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.3));
  display: flex; align-items: center; justify-content: center; padding: 24px; pointer-events: auto;
  backdrop-filter: var(--dsw-mask-blur, blur(4px));
}
.proteinj-modal-backdrop.is-confirm { z-index: 9300; }
.proteinj-modal {
  width: min(760px, 100%); max-height: min(90vh, 900px); display: flex; flex-direction: column;
  border: 0; border-radius: var(--dsw-radius-panel, 24px); background: var(--proteinj-surface, var(--dsw-alias-bg-layer-2));
  box-shadow: var(--dsw-elevation-prominent, 0 24px 70px rgba(0, 0, 0, 0.24)); overflow: hidden; color: var(--dsw-alias-label-primary);
}
.proteinj-modal.is-small { width: min(480px, 100%); }
.proteinj-modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 22px 24px 10px; border-bottom: 0; }
.proteinj-modal-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 500; }
.proteinj-modal-subtitle { color: var(--proteinj-muted); font-size: 12px; margin-top: 3px; }
.proteinj-modal-body { padding: 8px 24px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
.proteinj-modal-foot { display: flex; justify-content: flex-end; align-items: center; gap: 8px; flex-wrap: wrap; padding: 6px 24px 24px; border-top: 0; background: transparent; }
.proteinj-modal-foot .proteinj-spacer { flex: 1; }
.proteinj-field { display: flex; flex-direction: column; gap: 5px; }
.proteinj-field > label, .proteinj-field-label { font-size: 11px; font-weight: 700; color: var(--proteinj-muted); letter-spacing: .02em; }
.proteinj-field-hint { font-size: 11px; color: var(--proteinj-muted); }
.proteinj-input, .proteinj-select, .proteinj-textarea {
  width: 100%; border: 0.5px solid var(--proteinj-border-strong); border-radius: var(--dsw-radius-md, 12px); padding: 8px 10px;
  background: var(--proteinj-surface-2); color: inherit; font: inherit; outline: none;
}
.proteinj-input:focus, .proteinj-select:focus, .proteinj-textarea:focus { border-color: var(--proteinj-brand); box-shadow: none; }
.proteinj-textarea { min-height: 150px; line-height: 1.5; resize: vertical; font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 12px; }
.proteinj-inline { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.proteinj-inline > .proteinj-input { flex: 1 1 200px; }
.proteinj-grid-2 { display: grid; grid-template-columns: 1.3fr .9fr; gap: 12px; align-items: start; }
.proteinj-btn {
  appearance: none; cursor: pointer; border: 0.5px solid var(--proteinj-border-strong); border-radius: var(--dsw-radius-md, 12px);
  background: transparent; color: inherit; padding: 7px 12px; font-weight: 500; font-size: 12px; line-height: 1.3;
}
.proteinj-btn:hover:not(:disabled) { background: var(--proteinj-hover); }
.proteinj-btn:disabled { opacity: .45; cursor: default; }
.proteinj-btn.is-primary { background: var(--dsw-alias-button-primary-fill, var(--proteinj-brand)); border-color: transparent; color: var(--dsw-alias-label-primary-foreground, CanvasText); }
.proteinj-btn.is-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover, var(--proteinj-brand)); }
.proteinj-btn.is-danger { color: var(--proteinj-danger); border-color: color-mix(in srgb, var(--proteinj-danger) 42%, var(--proteinj-border-strong)); background: transparent; }
.proteinj-btn.is-quiet { border-color: transparent; background: transparent; color: var(--proteinj-muted); }
.proteinj-swatches { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.proteinj-swatch { width: 24px; height: 24px; padding: 0; border-radius: 50%; border: 2px solid transparent; cursor: pointer; box-shadow: inset 0 0 0 2px var(--proteinj-surface); }
.proteinj-swatch.is-active { border-color: var(--dsw-alias-border-selected, var(--proteinj-brand)); }
.proteinj-swatch.is-none { background: conic-gradient(var(--proteinj-muted) 0 25%, transparent 0 50%, var(--proteinj-muted) 0 75%, transparent 0); }
.proteinj-color-custom { width: 32px; height: 26px; padding: 0; border: 1px solid var(--proteinj-border); border-radius: 6px; background: transparent; }
.proteinj-tabs { display: flex; flex-wrap: wrap; gap: 4px; padding: 3px; background: var(--proteinj-surface-2); border: 0.5px solid var(--proteinj-border); border-radius: var(--dsw-radius-md, 12px); width: fit-content; max-width: 100%; }
.proteinj-tab { appearance: none; border: 0; border-radius: var(--dsw-radius-sm, 8px); background: transparent; color: var(--proteinj-muted); cursor: pointer; padding: 5px 10px; font-weight: 500; font-size: 11.5px; }
.proteinj-tab.is-active { background: var(--dsw-alias-button-ghost-active-fill, var(--proteinj-hover)); color: var(--dsw-alias-label-primary); box-shadow: none; }
.proteinj-settings-folder { display: flex; align-items: center; gap: 6px; padding: 6px 3px; border-bottom: 1px solid var(--proteinj-border); }
.proteinj-settings-folder-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.proteinj-settings-note { font-size: 11.5px; color: var(--proteinj-muted); background: var(--proteinj-surface-2); padding: 9px 11px; border-radius: 10px; }
.proteinj-check-row { display: flex; align-items: flex-start; gap: 8px; cursor: pointer; }
.proteinj-check-row input { margin-top: 3px; accent-color: var(--proteinj-brand); }
.proteinj-history-toolbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.proteinj-history-toolbar .proteinj-input { flex: 1 1 180px; }
.proteinj-history-list { border-top: 1px solid var(--proteinj-border); }
.proteinj-history-row { display: flex; align-items: stretch; border-bottom: 1px solid var(--proteinj-border); }
.proteinj-history-row:last-child { border-bottom: 0; }
.proteinj-history-expand { flex: 1; min-width: 0; appearance: none; border: 0; background: transparent; color: inherit; text-align: left; cursor: pointer; display: block; padding: 9px 4px; }
.proteinj-history-expand:hover { background: var(--proteinj-hover); }
.proteinj-history-expand .proteinj-history-title { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; white-space: normal; }
.proteinj-history-more { flex: none; appearance: none; border: 0; background: transparent; color: var(--proteinj-muted); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; width: 34px; border-radius: var(--dsw-radius-sm, 8px); }
.proteinj-history-more:hover { color: var(--dsw-alias-label-primary); background: var(--proteinj-hover); }
.proteinj-history-expand:focus-visible, .proteinj-history-more:focus-visible, button.proteinj-history-item:focus-visible { outline: 2px solid var(--proteinj-focus); outline-offset: -2px; }
.proteinj-history-pill { font-size: 9.5px; font-weight: 700; border-radius: 999px; padding: 1px 6px; background: var(--proteinj-surface-2); color: var(--proteinj-muted); }
.proteinj-history-pill.is-sent { color: var(--proteinj-success); }
.proteinj-history-pill.is-failed, .proteinj-history-pill.is-missed { color: var(--proteinj-danger); }
.proteinj-history-pill.is-skipped, .proteinj-history-pill.is-cancelled { color: var(--proteinj-warn); }
.proteinj-history-detail { margin: 0 0 9px; padding: 10px 12px; border-radius: 10px; background: var(--proteinj-surface-2); border: 1px solid var(--proteinj-border); }
.proteinj-history-detail pre { margin: 7px 0 0; white-space: pre-wrap; word-break: break-word; font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 11.5px; max-height: 240px; overflow: auto; }
.proteinj-jump-target { outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6); outline-offset: 6px; border-radius: var(--dsw-radius-md, 12px); animation: proteinj-jump-outline 2.1s ease-out; }
@keyframes proteinj-jump-outline { 0%, 35% { outline-color: var(--dsw-alias-state-business-primary, #3b82f6); } 100% { outline-color: transparent; } }
.proteinj-pager { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 4px; color: var(--proteinj-muted); font-size: 11.5px; }
.proteinj-dialog-message { white-space: pre-wrap; line-height: 1.55; }
.proteinj-toast {
  position: fixed; z-index: 9400; left: 50%; bottom: 28px; transform: translateX(-50%);
  max-width: min(640px, calc(100vw - 30px)); border-radius: var(--dsw-radius-md, 12px); padding: 9px 14px;
  background: var(--dsw-alias-toast-bg, var(--dsw-alias-label-primary)); color: var(--dsw-alias-toast-label, var(--dsw-alias-bg-base));
  box-shadow: var(--dsw-shadow-lv3, 0 10px 30px rgba(0, 0, 0, 0.25)); font-size: 12px; pointer-events: none;
}
.proteinj-toast.is-error { box-shadow: 0 0 0 1px var(--dsw-alias-state-error-secondary, var(--proteinj-danger)), var(--dsw-shadow-lv3, 0 10px 30px rgba(0, 0, 0, 0.25)); }
.proteinj-loading { color: var(--proteinj-muted); padding: 14px; text-align: center; font-size: 12px; }
.proteinj-spin { display: inline-block; width: 11px; height: 11px; border: 1.7px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: proteinj-spin .75s linear infinite; vertical-align: -1px; margin-right: 4px; }
@keyframes proteinj-spin { to { transform: rotate(360deg); } }
.proteinj-scheduled-preview { border: 1px dashed var(--proteinj-border-strong); border-radius: 10px; padding: 9px 11px; color: var(--proteinj-muted); font-size: 11.5px; }
@media (max-width: 720px) {
  .proteinj-modal-backdrop { padding: 10px; align-items: flex-end; }
  .proteinj-modal { max-height: 92vh; border-radius: 16px 16px 8px 8px; }
  .proteinj-grid-2 { grid-template-columns: 1fr; }
  .proteinj-menu, .proteinj-flyout { width: calc(100vw - 16px); max-width: calc(100vw - 16px); }
  .proteinj-banner-row { align-items: flex-start; }
}
`;

// client/src/modals.jsx
var import_react4 = __toESM(require("react"), 1);
var COLORS = ["#f59e0b", "#a78bfa", "#22c55e", "#f25a5a", "#3b82f6", "#5686fe", "#dd8629", "#7aaaff"];
function localInputValue(ms) {
  const date = new Date(ms);
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function ModalShell({ title, subtitle, onClose, children, footer, small = false, className = "", dismissOnBackdrop = true }) {
  const { t } = useI18n();
  const panelRef = (0, import_react4.useRef)(null);
  const closeRef = (0, import_react4.useRef)(onClose);
  closeRef.current = onClose;
  (0, import_react4.useEffect)(() => {
    const previous = document.activeElement;
    const panel = panelRef.current;
    const preferred = panel?.querySelector("[autofocus]") ?? panel?.querySelector('.proteinj-modal-body input:not([type="hidden"]), .proteinj-modal-body select, .proteinj-modal-body textarea, .proteinj-modal-body button:not(:disabled)') ?? panel?.querySelector("button:not(:disabled)");
    preferred?.focus({ preventScroll: true });
    return () => {
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
      else document.querySelector("[data-proteinj-launch]")?.focus({ preventScroll: true });
    };
  }, []);
  const onPanelKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      event.nativeEvent.stopImmediatePropagation();
      closeRef.current?.();
      return;
    }
    if (event.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = [...panel.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter((element) => element.getClientRects().length > 0);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  return /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      className: "proteinj-modal-backdrop",
      onMouseDown: (event) => {
        if (dismissOnBackdrop && event.target === event.currentTarget) onClose();
      }
    },
    /* @__PURE__ */ import_react4.default.createElement(
      "div",
      {
        ref: panelRef,
        tabIndex: -1,
        onKeyDown: onPanelKeyDown,
        className: `proteinj-modal ${small ? "is-small" : ""} ${className}`,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": title
      },
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-head" }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("h2", { className: "proteinj-modal-title" }, title), subtitle && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-subtitle" }, subtitle)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-icon-btn", "aria-label": t("common.close"), title: t("common.close"), onClick: onClose }, /* @__PURE__ */ import_react4.default.createElement(CloseIcon, { size: 17 }))),
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-body" }, children),
      footer && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-foot" }, footer)
    )
  );
}
function DialogHost({ controller, dialog }) {
  const { t } = useI18n();
  const panelRef = (0, import_react4.useRef)(null);
  const cancelRef = (0, import_react4.useRef)(null);
  const previousFocusRef = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    previousFocusRef.current = document.activeElement;
    cancelRef.current?.focus({ preventScroll: true });
    return () => {
      const previous = previousFocusRef.current;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
      else document.querySelector("[data-proteinj-launch]")?.focus({ preventScroll: true });
    };
  }, []);
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      event.nativeEvent.stopImmediatePropagation();
      controller.closeDialog();
      return;
    }
    if (event.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = [...panel.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter((element) => element.getClientRects().length > 0);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  return /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      className: "proteinj-modal-backdrop is-confirm",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) controller.closeDialog();
      }
    },
    /* @__PURE__ */ import_react4.default.createElement(
      "div",
      {
        ref: panelRef,
        tabIndex: -1,
        onKeyDown,
        className: "proteinj-modal is-small",
        role: "alertdialog",
        "aria-modal": "true",
        "aria-label": dialog.title
      },
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-head" }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("h2", { className: "proteinj-modal-title" }, dialog.title)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-icon-btn", "aria-label": t("common.close"), onClick: () => controller.closeDialog() }, /* @__PURE__ */ import_react4.default.createElement(CloseIcon, { size: 17 }))),
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-body" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-dialog-message" }, dialog.message)),
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-modal-foot" }, /* @__PURE__ */ import_react4.default.createElement("button", { ref: cancelRef, type: "button", className: "proteinj-btn", onClick: () => controller.closeDialog() }, dialog.cancelLabel), /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: `proteinj-btn ${dialog.danger ? "is-danger" : "is-primary"}`,
          onClick: () => {
            void controller.confirmDialog();
          }
        },
        dialog.confirmLabel
      ))
    )
  );
}
function ModalHost({ controller, state }) {
  const modal = state.modal;
  if (!modal) return null;
  if (modal.type === "folder") return /* @__PURE__ */ import_react4.default.createElement(FolderModal, { controller, state, modal });
  if (modal.type === "template") return /* @__PURE__ */ import_react4.default.createElement(TemplateModal, { controller, state, modal });
  if (modal.type === "schedule") return /* @__PURE__ */ import_react4.default.createElement(ScheduleModal, { controller, state, modal });
  if (modal.type === "history") return /* @__PURE__ */ import_react4.default.createElement(HistoryModal, { controller, state });
  if (modal.type === "settings") return /* @__PURE__ */ import_react4.default.createElement(SettingsModal, { controller, state });
  return null;
}
function FolderModal({ controller, state, modal }) {
  const { t, locale } = useI18n();
  const folder = modal.folderId ? state.data?.folders.find((item) => item.id === modal.folderId) : null;
  const scope = folder?.scope ?? modal.scope ?? "global";
  const [name, setName] = (0, import_react4.useState)(folder?.name ?? "");
  const [saving, setSaving] = (0, import_react4.useState)(false);
  const submit = async () => {
    if (!name.trim() || saving) return;
    setSaving(true);
    try {
      const modalAtStart = controller.getSnapshot().modal;
      await controller.rpc("folder.save", { id: folder?.id, scope, name });
      if (controller.getSnapshot().modal === modalAtStart) controller.closeModal();
      controller.notice(folder ? t("notice.folder.renamed") : t("notice.folder.created"));
    } catch (error) {
      controller.notice(describeApiError(error, locale, t), "error");
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ import_react4.default.createElement(
    ModalShell,
    {
      title: folder ? t("modal.folder.rename") : t("common.newFolder"),
      subtitle: folder ? t("modal.folder.subtitle", { scope: SCOPE_LABELS[scope] }) : t("modal.folder.newSubtitle"),
      onClose: () => controller.closeModal(),
      small: true,
      footer: /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => controller.closeModal() }, t("common.cancel")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn is-primary", disabled: !name.trim() || saving, onClick: () => {
        void submit();
      } }, saving ? t("common.saving") : t("common.save")))
    },
    !folder && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-tabs" }, ["global", "workspace", "session"].map((value) => /* @__PURE__ */ import_react4.default.createElement("button", { key: value, type: "button", className: `proteinj-tab ${value === scope ? "is-active" : ""}`, disabled: value === "workspace" && !state.data?.workspaceId, onClick: () => {
      controller.closeModal();
      controller.openFolderEditor(null, value);
    } }, SCOPE_LABELS[value]))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-folder-name" }, t("modal.folder.name")), /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        id: "proteinj-folder-name",
        className: "proteinj-input",
        autoFocus: true,
        maxLength: 80,
        value: name,
        placeholder: t("modal.folder.placeholder"),
        onChange: (event) => setName(event.target.value),
        onKeyDown: (event) => {
          if (event.key === "Enter") void submit();
        }
      }
    )),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("modal.folder.hint", { scope: SCOPE_LABELS[scope] }))
  );
}
function TemplateModal({ controller, state, modal }) {
  const { t, locale } = useI18n();
  const template = modal.templateId ? state.data?.templates.find((item) => item.id === modal.templateId) : null;
  const seed = modal.seed ?? template ?? null;
  const originalFolder = seed ? state.data?.folders.find((item) => item.id === seed.folderId) : null;
  const availableFolders = (state.data?.folders ?? []).filter((folder) => {
    if (!template) return true;
    return folder.scope === originalFolder?.scope && folder.scopeId === originalFolder?.scopeId;
  });
  const initialFolderId = modal.folderId && availableFolders.some((folder) => folder.id === modal.folderId) ? modal.folderId : availableFolders[0]?.id ?? "";
  const [full, setFull] = (0, import_react4.useState)(seed?.full ?? "");
  const [short, setShort] = (0, import_react4.useState)(seed?.short ?? "");
  const [folderId, setFolderId] = (0, import_react4.useState)(initialFolderId);
  const [color, setColor] = (0, import_react4.useState)(seed?.color ?? null);
  const [font, setFont] = (0, import_react4.useState)(seed?.font ?? "default");
  const [favorite, setFavorite] = (0, import_react4.useState)(Boolean(seed?.favorite));
  const [generating, setGenerating] = (0, import_react4.useState)(false);
  const [saving, setSaving] = (0, import_react4.useState)(false);
  const [dirty, setDirty] = (0, import_react4.useState)(false);
  const generationRef = (0, import_react4.useRef)(0);
  const selectedFolder = availableFolders.find((folder) => folder.id === folderId);
  (0, import_react4.useEffect)(() => () => {
    generationRef.current += 1;
  }, []);
  const requestClose = () => {
    if (!dirty) {
      controller.closeModal();
      return;
    }
    controller.ask({
      title: t("modal.dirty.title"),
      message: t("modal.dirty.message"),
      confirmLabel: t("modal.dirty.confirm"),
      cancelLabel: t("modal.dirty.cancel"),
      danger: true,
      onConfirm: () => controller.closeModal()
    });
  };
  const generate = async () => {
    if (!full.trim() || generating) return;
    const ticket = ++generationRef.current;
    setGenerating(true);
    try {
      const result = await controller.rpc("template.generateTitle", { full });
      if (ticket === generationRef.current && typeof result?.title === "string") {
        setShort(result.title);
        setDirty(true);
      }
    } catch (error) {
      if (ticket === generationRef.current) controller.notice(describeApiError(error, locale, t), "error");
    } finally {
      if (ticket === generationRef.current) setGenerating(false);
    }
  };
  const save = async (asCopy = false) => {
    if (saving) return;
    if (!full.trim()) {
      controller.notice(t("notice.template.fullRequired"), "error");
      return;
    }
    if (!short.trim()) {
      controller.notice(t("notice.template.shortRequired"), "error");
      return;
    }
    if (!folderId) {
      controller.notice(t("notice.template.folderRequired"), "error");
      return;
    }
    setSaving(true);
    try {
      const modalAtStart = controller.getSnapshot().modal;
      const copySuffix = t("modal.template.copySuffix");
      const copyShort = `${short.trim().slice(0, 120 - copySuffix.length).trimEnd()}${copySuffix}`;
      await controller.rpc("template.save", {
        id: asCopy ? void 0 : template?.id,
        folderId,
        full,
        short: asCopy ? copyShort : short.trim(),
        color,
        font,
        favorite: asCopy ? false : favorite
      });
      if (controller.getSnapshot().modal === modalAtStart) controller.closeModal();
      controller.notice(asCopy ? t("notice.template.copyCreated") : template ? t("notice.template.saved") : t("notice.template.created"));
    } catch (error) {
      controller.notice(describeApiError(error, locale, t), "error");
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ import_react4.default.createElement(
    ModalShell,
    {
      title: template ? t("modal.template.editTitle") : t("modal.template.newTitle"),
      subtitle: template ? t("modal.template.editSubtitle", { scope: SCOPE_LABELS[template.scope] }) : t("modal.template.newSubtitle"),
      onClose: requestClose,
      dismissOnBackdrop: false,
      footer: /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, template && /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn is-danger", onClick: () => {
        void controller.deleteTemplate(template);
      } }, t("common.delete")), template && /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => {
        void save(true);
      } }, t("modal.template.copy")), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-spacer" }), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: requestClose }, t("common.cancel")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn is-primary", disabled: saving, onClick: () => {
        void save(false);
      } }, saving ? t("common.saving") : t("common.save")))
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-template-full" }, t("modal.template.full")), /* @__PURE__ */ import_react4.default.createElement(
      "textarea",
      {
        id: "proteinj-template-full",
        className: "proteinj-textarea",
        autoFocus: true,
        readOnly: generating,
        value: full,
        placeholder: t("modal.template.fullPlaceholder"),
        onChange: (event) => {
          setFull(event.target.value);
          setDirty(true);
        }
      }
    ), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("modal.template.fullHint"))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-template-short" }, t("modal.template.short")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-inline" }, /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        id: "proteinj-template-short",
        className: "proteinj-input",
        maxLength: 120,
        readOnly: generating,
        value: short,
        placeholder: t("modal.template.shortPlaceholder"),
        onChange: (event) => {
          setShort(event.target.value);
          setDirty(true);
        }
      }
    ), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: "proteinj-btn",
        disabled: generating || !full.trim(),
        title: t("modal.template.generateTitle"),
        onClick: () => {
          void generate();
        }
      },
      generating ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-spin" }), t("modal.template.generating")) : t("modal.template.generate")
    )), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("modal.template.generateHint"))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-grid-2" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-template-folder" }, t("modal.template.folder")), /* @__PURE__ */ import_react4.default.createElement(
      "select",
      {
        id: "proteinj-template-folder",
        className: "proteinj-select",
        value: folderId,
        onChange: (event) => {
          setFolderId(event.target.value);
          setDirty(true);
        },
        disabled: !availableFolders.length
      },
      availableFolders.length === 0 && /* @__PURE__ */ import_react4.default.createElement("option", { value: "" }, t("modal.template.noFolders")),
      ["global", "workspace", "session"].map((scope) => {
        const group = availableFolders.filter((folder) => folder.scope === scope);
        if (!group.length) return null;
        return /* @__PURE__ */ import_react4.default.createElement("optgroup", { key: scope, label: SCOPE_LABELS[scope] }, group.map((folder) => /* @__PURE__ */ import_react4.default.createElement("option", { key: folder.id, value: folder.id }, folder.name)));
      })
    ), !availableFolders.length && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("modal.template.createFolderHint"))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-template-font" }, t("modal.template.appearance")), /* @__PURE__ */ import_react4.default.createElement("select", { id: "proteinj-template-font", className: "proteinj-select", value: font, onChange: (event) => {
      setFont(event.target.value);
      setDirty(true);
    } }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "default" }, t("modal.template.font.default")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "bold" }, t("modal.template.font.bold")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "italic" }, t("modal.template.font.italic")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "serif" }, t("modal.template.font.serif")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "mono" }, t("modal.template.font.mono"))))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", null, t("modal.template.colorLabel")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-swatches" }, /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: `proteinj-swatch is-none ${color === null ? "is-active" : ""}`,
        title: t("modal.template.noColor"),
        "aria-label": t("modal.template.noColor"),
        onClick: () => {
          setColor(null);
          setDirty(true);
        }
      }
    ), COLORS.map((value) => /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        key: value,
        type: "button",
        className: `proteinj-swatch ${color === value ? "is-active" : ""}`,
        style: { background: value },
        title: value,
        "aria-label": t("modal.template.colorAria", { value }),
        onClick: () => {
          setColor(value);
          setDirty(true);
        }
      }
    )), /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        type: "color",
        className: "proteinj-color-custom",
        "aria-label": t("modal.template.customColor"),
        title: t("modal.template.customColor"),
        value: color ?? "#5686fe",
        onChange: (event) => {
          setColor(event.target.value);
          setDirty(true);
        }
      }
    ))),
    /* @__PURE__ */ import_react4.default.createElement("label", { className: "proteinj-check-row" }, /* @__PURE__ */ import_react4.default.createElement("input", { type: "checkbox", checked: favorite, onChange: (event) => {
      setFavorite(event.target.checked);
      setDirty(true);
    } }), /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("modal.template.favorite")), /* @__PURE__ */ import_react4.default.createElement("br", null), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-hint" }, t("modal.template.favoriteHint")))),
    selectedFolder && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-scheduled-preview", style: scopeStyle(selectedFolder.scope) }, t("modal.template.preview", { scope: SCOPE_LABELS[selectedFolder.scope] }), " ", /* @__PURE__ */ import_react4.default.createElement("span", { className: `proteinj-prompt-title proteinj-template-title-text proteinj-font-${font}`, style: { display: "inline-flex", "--proteinj-template-color": color ?? "transparent" } }, /* @__PURE__ */ import_react4.default.createElement(StarIcon, { size: 13, filled: favorite }), " ", short.trim() || t("modal.template.shortFallback")))
  );
}
function ScheduleModal({ controller, state, modal }) {
  const { t } = useI18n();
  const template = state.data?.templates.find((item) => item.id === modal.templateId);
  const timezone = (0, import_react4.useMemo)(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Moscow";
    } catch {
      return "Europe/Moscow";
    }
  }, []);
  const [mode, setMode] = (0, import_react4.useState)("after");
  const [minutes, setMinutes] = (0, import_react4.useState)("20");
  const [atValue, setAtValue] = (0, import_react4.useState)(() => localInputValue(Date.now() + 60 * 6e4));
  const [dailyTime, setDailyTime] = (0, import_react4.useState)("08:00");
  const [tz, setTz] = (0, import_react4.useState)(timezone);
  const [rounds, setRounds] = (0, import_react4.useState)("5");
  const [saving, setSaving] = (0, import_react4.useState)(false);
  if (!template) return null;
  const save = async () => {
    if (saving) return;
    const payload = { mode };
    if (mode === "after" || mode === "interval") payload.minutes = Number(minutes);
    if (mode === "at") payload.at = new Date(atValue).getTime();
    if (mode === "daily") {
      payload.time = dailyTime;
      payload.timezone = tz.trim();
    }
    if (mode === "afterRounds" || mode === "everyRounds") payload.rounds = Number(rounds);
    if (mode === "at" && !Number.isFinite(payload.at)) {
      controller.notice(t("notice.schedule.invalidAt"), "error");
      return;
    }
    if ((mode === "after" || mode === "interval") && (!Number.isInteger(payload.minutes) || payload.minutes < 1)) {
      controller.notice(t("notice.schedule.invalidMinutes"), "error");
      return;
    }
    if ((mode === "afterRounds" || mode === "everyRounds") && (!Number.isInteger(payload.rounds) || payload.rounds <= 0)) {
      controller.notice(t("notice.schedule.invalidRounds"), "error");
      return;
    }
    setSaving(true);
    await controller.saveRule(template.id, payload);
    setSaving(false);
  };
  const hint = t(`schedule.hint.${mode}`);
  return /* @__PURE__ */ import_react4.default.createElement(
    ModalShell,
    {
      title: t("schedule.title"),
      subtitle: t("schedule.subtitle", { name: template.short }),
      onClose: () => controller.closeModal(),
      small: true,
      footer: /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => controller.closeModal() }, t("common.cancel")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn is-primary", disabled: saving, onClick: () => {
        void save();
      } }, saving ? t("schedule.saving") : t("schedule.save")))
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-schedule-mode" }, t("schedule.modeLabel")), /* @__PURE__ */ import_react4.default.createElement("select", { id: "proteinj-schedule-mode", className: "proteinj-select", value: mode, onChange: (event) => setMode(event.target.value) }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "after" }, t("schedule.mode.after")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "interval" }, t("schedule.mode.interval")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "at" }, t("schedule.mode.at")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "daily" }, t("schedule.mode.daily")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "afterRounds" }, t("schedule.mode.afterRounds")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "everyRounds" }, t("schedule.mode.everyRounds")))),
    (mode === "after" || mode === "interval") && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-schedule-minutes" }, mode === "after" ? t("schedule.minutesAfter") : t("schedule.intervalLabel")), /* @__PURE__ */ import_react4.default.createElement("input", { id: "proteinj-schedule-minutes", className: "proteinj-input", type: "number", min: "1", step: "1", value: minutes, onChange: (event) => setMinutes(event.target.value) })),
    mode === "at" && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-schedule-at" }, t("schedule.atLabel")), /* @__PURE__ */ import_react4.default.createElement("input", { id: "proteinj-schedule-at", className: "proteinj-input", type: "datetime-local", value: atValue, onChange: (event) => setAtValue(event.target.value) }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("schedule.localTimezone", { timezone }))),
    mode === "daily" && /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-schedule-daily-time" }, t("schedule.timeLabel")), /* @__PURE__ */ import_react4.default.createElement("input", { id: "proteinj-schedule-daily-time", className: "proteinj-input", type: "time", value: dailyTime, onChange: (event) => setDailyTime(event.target.value) })), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-schedule-timezone" }, t("schedule.tzLabel")), /* @__PURE__ */ import_react4.default.createElement("input", { id: "proteinj-schedule-timezone", className: "proteinj-input", value: tz, onChange: (event) => setTz(event.target.value) }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("schedule.tzHint")))),
    (mode === "afterRounds" || mode === "everyRounds") && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("label", { htmlFor: "proteinj-schedule-rounds" }, t("schedule.roundsLabel")), /* @__PURE__ */ import_react4.default.createElement("input", { id: "proteinj-schedule-rounds", className: "proteinj-input", type: "number", min: "1", step: "1", value: rounds, onChange: (event) => setRounds(event.target.value) }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, t("schedule.roundsHint"))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-scheduled-preview" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-inline", style: { marginBottom: 4 } }, mode === "after" || mode === "at" || mode === "afterRounds" ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(OnceIcon, { size: 14 }), " ", t("recurrence.oneoffChip")) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(RepeatIcon, { size: 14 }), " ", t("recurrence.repeatChip"))), /* @__PURE__ */ import_react4.default.createElement("div", null, hint), /* @__PURE__ */ import_react4.default.createElement("div", { style: { marginTop: 4 } }, t("schedule.scopeNote")))
  );
}
function HistoryModal({ controller, state }) {
  const { t, locale } = useI18n();
  const s = (0, import_react4.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
  const sessionId = s.activeSessionId;
  const [view, setView] = (0, import_react4.useState)("sends");
  const [scope, setScope] = (0, import_react4.useState)("current");
  const [query, setQuery] = (0, import_react4.useState)("");
  const [debouncedQuery, setDebouncedQuery] = (0, import_react4.useState)("");
  const [offset, setOffset] = (0, import_react4.useState)(0);
  const [result, setResult] = (0, import_react4.useState)(null);
  const [loading, setLoading] = (0, import_react4.useState)(true);
  const [error, setError] = (0, import_react4.useState)(null);
  const [expanded, setExpanded] = (0, import_react4.useState)(null);
  const limit = 30;
  (0, import_react4.useEffect)(() => {
    const handle = window.setTimeout(() => {
      setDebouncedQuery(query);
      setOffset(0);
    }, 240);
    return () => window.clearTimeout(handle);
  }, [query]);
  (0, import_react4.useEffect)(() => {
    setOffset(0);
    setExpanded(null);
  }, [view, scope]);
  (0, import_react4.useEffect)(() => {
    if (!sessionId) return void 0;
    const abort = new AbortController();
    setLoading(true);
    setError(null);
    controller.api.history(sessionId, { view, scope, q: debouncedQuery, offset, limit }, abort.signal).then((value) => {
      setResult(value);
      setLoading(false);
    }).catch((err) => {
      if (err?.name === "AbortError") return;
      setError(describeApiError(err, locale, t));
      setLoading(false);
    });
    return () => abort.abort();
  }, [controller, sessionId, view, scope, debouncedQuery, offset]);
  const views = [
    ["sends", t("history.view.sends")],
    ["auto", t("history.view.auto")],
    ["manual", t("history.view.manual")],
    ["other", t("history.view.other")],
    ["all", t("history.view.all")]
  ];
  return /* @__PURE__ */ import_react4.default.createElement(
    ModalShell,
    {
      title: t("history.title"),
      subtitle: t("history.subtitle"),
      onClose: () => controller.closeModal(),
      footer: /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => controller.closeModal() }, t("common.close"))
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-history-toolbar" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-tabs" }, views.map(([value, label]) => /* @__PURE__ */ import_react4.default.createElement("button", { key: value, type: "button", className: `proteinj-tab ${view === value ? "is-active" : ""}`, onClick: () => setView(value) }, label))), /* @__PURE__ */ import_react4.default.createElement("select", { className: "proteinj-select", style: { width: "auto" }, value: scope, onChange: (event) => setScope(event.target.value), "aria-label": t("history.scopeAria") }, /* @__PURE__ */ import_react4.default.createElement("option", { value: "current" }, t("history.scope.current")), /* @__PURE__ */ import_react4.default.createElement("option", { value: "all" }, t("history.scope.all"))), /* @__PURE__ */ import_react4.default.createElement("input", { className: "proteinj-input", value: query, placeholder: t("history.search"), onChange: (event) => setQuery(event.target.value) })),
    loading && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-loading" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-spin" }), t("history.loading")),
    error && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-empty" }, error),
    !loading && !error && result && /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-history-list" }, result.items.length === 0 && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-empty" }, t("history.noMatches")), result.items.map((entry) => {
      const open = expanded === entry.id;
      const canJump = entry.status === "sent";
      return /* @__PURE__ */ import_react4.default.createElement("div", { key: entry.id }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-history-row" }, /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "proteinj-history-expand",
          "aria-expanded": canJump ? void 0 : open,
          title: canJump ? t("history.jumpTitle") : void 0,
          onClick: () => {
            if (canJump) void controller.goToHistoryEntry(entry);
            else setExpanded(open ? null : entry.id);
          },
          style: scopeStyle(entry.templateScope)
        },
        /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-history-title" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-history-dot", style: { marginTop: 0 } }), /* @__PURE__ */ import_react4.default.createElement("span", null, entry.templateShort), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-scope-pill" }, SCOPE_LABELS[entry.templateScope] ?? entry.templateScope), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-history-pill" }, sourceKindLabel(entry, t)), /* @__PURE__ */ import_react4.default.createElement("span", { className: `proteinj-history-pill is-${entry.status}` }, statusLabel(entry.status, t))),
        /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-history-sub" }, formatHistoryTime(entry.at, Date.now(), t, locale), " \xB7 ", entry.kind === "injection" ? t("history.injection") : t("history.manualSend"), scope === "all" ? ` \xB7 ${t("history.chat", { id: String(entry.sessionId).slice(0, 8) })}` : "")
      ), /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "proteinj-history-more",
          "aria-label": t("history.details"),
          "aria-expanded": open,
          title: t("history.details"),
          onClick: () => setExpanded(open ? null : entry.id)
        },
        open ? /* @__PURE__ */ import_react4.default.createElement(ChevronUp, { size: 16 }) : /* @__PURE__ */ import_react4.default.createElement(ChevronDown, { size: 16 })
      )), open && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-history-detail" }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("history.when")), " ", new Date(entry.at).toLocaleString(locale)), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("history.reason")), " ", reasonLabel(entry.reasonKind, t)), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("history.result")), " ", statusLabel(entry.status, t), entry.detail ? ` \u2014 ${entry.detail}` : ""), scope === "all" && /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("history.chatLabel")), " ", entry.sessionId), /* @__PURE__ */ import_react4.default.createElement("pre", null, entry.templateText || t("history.textUnavailable"))));
    })), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-pager" }, /* @__PURE__ */ import_react4.default.createElement("span", null, result.total === 0 ? t("history.zero") : t("history.range", {
      from: result.offset + 1,
      to: Math.min(result.offset + result.items.length, result.total),
      total: result.total
    })), /* @__PURE__ */ import_react4.default.createElement("span", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", disabled: offset === 0 || loading, onClick: () => setOffset(Math.max(0, offset - limit)) }, t("history.prev")), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", disabled: !result.hasMore || loading, onClick: () => setOffset(offset + limit) }, t("history.next")))))
  );
}
function SettingsModal({ controller, state }) {
  const { t, tp, locale } = useI18n();
  const s = (0, import_react4.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
  const data = s.data;
  const [scope, setScope] = (0, import_react4.useState)(s.scope === "workspace" && !data?.workspaceId ? "global" : s.scope || "global");
  const folders = (data?.folders ?? []).filter((folder) => folder.scope === scope);
  const move = async (folder, direction) => {
    try {
      await controller.rpc("folder.move", { id: folder.id, direction });
    } catch (error) {
      controller.notice(describeApiError(error, locale, t), "error");
    }
  };
  return /* @__PURE__ */ import_react4.default.createElement(
    ModalShell,
    {
      title: t("settings.title"),
      subtitle: t("settings.subtitle"),
      onClose: () => controller.closeModal(),
      footer: /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => controller.closeModal() }, t("common.done"))
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-label" }, t("settings.scopeSection")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-tabs" }, ["global", "workspace", "session"].map((value) => /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        key: value,
        type: "button",
        className: `proteinj-tab ${scope === value ? "is-active" : ""}`,
        disabled: value === "workspace" && !data?.workspaceId,
        onClick: () => setScope(value)
      },
      SCOPE_LABELS[value]
    ))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field-hint" }, scope === "global" ? t("settings.scope.globalHint") : scope === "workspace" ? t("settings.scope.workspaceHint") : t("settings.scope.sessionHint"))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-inline", style: { justifyContent: "space-between" } }, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("menu.foldersHeading", { scope: SCOPE_LABELS[scope] })), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => controller.openFolderEditor(null, scope) }, /* @__PURE__ */ import_react4.default.createElement(PlusIcon, { size: 13 }), " ", t("common.newFolder"))),
    /* @__PURE__ */ import_react4.default.createElement("div", null, folders.length === 0 && /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-empty" }, t("settings.foldersEmpty")), folders.map((folder, index) => {
      const count = data.templates.filter((template) => template.folderId === folder.id).length;
      return /* @__PURE__ */ import_react4.default.createElement("div", { key: folder.id, className: "proteinj-settings-folder", style: scopeStyle(folder.scope) }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-folder-glyph" }, /* @__PURE__ */ import_react4.default.createElement(FolderIcon, { size: 17, filled: true })), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-settings-folder-name" }, folder.name), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-folder-count", style: { marginLeft: 0 } }, tp("count.templates", count)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-icon-btn", title: t("settings.moveUp"), "aria-label": t("settings.moveUpAria"), disabled: index === 0, onClick: () => {
        void move(folder, -1);
      } }, /* @__PURE__ */ import_react4.default.createElement(ArrowUpIcon, null)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-icon-btn", title: t("settings.moveDown"), "aria-label": t("settings.moveDownAria"), disabled: index === folders.length - 1, onClick: () => {
        void move(folder, 1);
      } }, /* @__PURE__ */ import_react4.default.createElement(ArrowDownIcon, null)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-icon-btn", title: t("settings.renameFolder"), "aria-label": t("settings.renameFolder"), onClick: () => controller.openFolderEditor(folder.id, scope) }, /* @__PURE__ */ import_react4.default.createElement(EditIcon, null)), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-icon-btn is-danger", title: t("settings.deleteFolder"), "aria-label": t("settings.deleteFolder"), onClick: () => {
        void controller.deleteFolder(folder);
      } }, /* @__PURE__ */ import_react4.default.createElement(CloseIcon, null)));
    })),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-settings-note" }, t("settings.note")),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-label" }, t("settings.behavior")), /* @__PURE__ */ import_react4.default.createElement("label", { className: "proteinj-check-row" }, /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: Boolean(data?.settings?.confirmSend),
        onChange: (event) => {
          void controller.saveSettings({ confirmSend: event.target.checked });
        }
      }
    ), /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("settings.confirmSend")), /* @__PURE__ */ import_react4.default.createElement("br", null), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-hint" }, t("settings.confirmSendHint")))), /* @__PURE__ */ import_react4.default.createElement("label", { className: "proteinj-check-row" }, /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: data?.settings?.showCountdown !== false,
        onChange: (event) => {
          void controller.saveSettings({ showCountdown: event.target.checked });
        }
      }
    ), /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("settings.showCountdown")), /* @__PURE__ */ import_react4.default.createElement("br", null), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-hint" }, t("settings.showCountdownHint")))), /* @__PURE__ */ import_react4.default.createElement("label", { className: "proteinj-check-row" }, /* @__PURE__ */ import_react4.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: data?.settings?.showSourceBadge !== false,
        onChange: (event) => {
          void controller.saveSettings({ showSourceBadge: event.target.checked });
        }
      }
    ), /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, t("settings.showSourceBadge")), /* @__PURE__ */ import_react4.default.createElement("br", null), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-hint" }, t("settings.showSourceBadgeHint"))))),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-field" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-label" }, t("settings.historySection")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "proteinj-inline" }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "proteinj-btn is-danger", onClick: () => controller.clearHistory() }, t("settings.clearHistory")), /* @__PURE__ */ import_react4.default.createElement("span", { className: "proteinj-field-hint" }, t("settings.clearHistoryHint"))))
  );
}

// client/src/App.jsx
function useNow(active) {
  const [now, setNow] = (0, import_react5.useState)(Date.now());
  (0, import_react5.useEffect)(() => {
    if (!active) return void 0;
    setNow(Date.now());
    const handle = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(handle);
  }, [active]);
  return now;
}
function focusLaunchButton(sessionId) {
  window.requestAnimationFrame(() => {
    for (const element of document.querySelectorAll("[data-proteinj-launch]")) {
      if (element.dataset.sessionId === String(sessionId)) {
        element.focus({ preventScroll: true });
        break;
      }
    }
  });
}
function App({ controller }) {
  const s = (0, import_react5.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
  const now = useNow(s.open || (s.data?.rules?.length ?? 0) > 0);
  (0, import_react5.useEffect)(() => {
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      if (s.dialog) controller.closeDialog();
      else if (s.modal) {
        const panel = document.querySelector(".proteinj-modal-backdrop:not(.is-confirm) .proteinj-modal");
        panel?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
      } else if (s.open) {
        if (s.submenu) controller.setSubmenu(null);
        else {
          controller.closeMenu();
          focusLaunchButton(s.activeSessionId);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [controller, s.activeSessionId, s.dialog, s.modal, s.open, s.submenu]);
  (0, import_react5.useEffect)(() => {
    if (s.data && s.scope === "workspace" && !s.data.workspaceId) controller.setScope("global");
  }, [controller, s.data, s.scope]);
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("style", null, styles), s.open && /* @__PURE__ */ import_react5.default.createElement(Menu, { controller, state: s, now }), s.modal && /* @__PURE__ */ import_react5.default.createElement(ModalHost, { controller, state: s }), s.dialog && /* @__PURE__ */ import_react5.default.createElement(DialogHost, { controller, dialog: s.dialog }), s.notice && /* @__PURE__ */ import_react5.default.createElement("div", { className: `proteinj-toast ${s.notice.kind === "error" ? "is-error" : ""}`, role: "status" }, s.notice.message));
}
function Menu({ controller, state, now }) {
  const { anchor, data, submenu, scope } = state;
  const { t } = useI18n();
  const menuRef = (0, import_react5.useRef)(null);
  const hoverTimer = (0, import_react5.useRef)(0);
  const leaveTimer = (0, import_react5.useRef)(0);
  const viewportWidth = typeof window === "undefined" ? 1366 : window.innerWidth;
  const viewportHeight = typeof window === "undefined" ? 900 : window.innerHeight;
  const width = Math.min(390, viewportWidth - 20);
  const left = Math.max(10, Math.min(viewportWidth - width - 10, anchor.left + anchor.width / 2 - width / 2));
  const bottom = Math.max(10, viewportHeight - anchor.top + 10);
  const cancelLeave = () => {
    if (leaveTimer.current) {
      window.clearTimeout(leaveTimer.current);
      leaveTimer.current = 0;
    }
  };
  const scheduleLeave = () => {
    if (leaveTimer.current) return;
    leaveTimer.current = window.setTimeout(() => {
      leaveTimer.current = 0;
      controller.setSubmenu(null);
    }, 260);
  };
  const hover = (item) => {
    cancelLeave();
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => controller.setSubmenu(item), 130);
  };
  const leaveItem = () => window.clearTimeout(hoverTimer.current);
  (0, import_react5.useEffect)(() => {
    const active = menuRef.current?.querySelector("[data-autofocus]") ?? menuRef.current?.querySelector("button:not(:disabled)");
    active?.focus({ preventScroll: true });
    return () => {
      window.clearTimeout(hoverTimer.current);
      window.clearTimeout(leaveTimer.current);
    };
  }, []);
  const focusSubmenuTrigger = (item) => {
    const key = item?.kind === "folder" ? `folder:${item.id}` : item?.kind;
    window.setTimeout(() => {
      menuRef.current?.querySelector(`[data-proteinj-submenu-key="${key}"]`)?.focus({ preventScroll: true });
    }, 0);
  };
  const handleKeyDown = (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const panel = target.closest(".proteinj-menu, .proteinj-flyout");
    if (!panel) return;
    if (event.key === "Escape" && target.closest(".proteinj-flyout")) {
      event.preventDefault();
      event.stopPropagation();
      const item = state.submenu;
      controller.setSubmenu(null);
      focusSubmenuTrigger(item);
      return;
    }
    if (event.key === "ArrowRight") {
      const trigger = target.closest("[data-proteinj-submenu-key]");
      if (trigger?.getAttribute("aria-haspopup") === "true") {
        event.preventDefault();
        if (trigger.getAttribute("aria-expanded") !== "true") trigger.click();
        window.setTimeout(() => {
          const flyout = document.querySelector(".proteinj-flyout");
          const first = flyout && [...flyout.querySelectorAll("button:not(:disabled)")].find((item) => item.getClientRects().length > 0);
          first?.focus({ preventScroll: true });
        }, 80);
      }
      return;
    }
    if (event.key === "ArrowLeft" && target.closest(".proteinj-flyout")) {
      event.preventDefault();
      const item = state.submenu;
      controller.setSubmenu(null);
      focusSubmenuTrigger(item);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const focusable = [...panel.querySelectorAll("button:not(:disabled)")].filter((item) => item.getClientRects().length > 0);
    if (focusable.length === 0) return;
    event.preventDefault();
    const index = focusable.indexOf(document.activeElement);
    if (event.key === "Home") focusable[0].focus();
    else if (event.key === "End") focusable.at(-1).focus();
    else if (event.key === "ArrowDown") focusable[(index + 1 + focusable.length) % focusable.length].focus();
    else focusable[(index - 1 + focusable.length) % focusable.length].focus();
  };
  const flyoutWidth = Math.min(370, viewportWidth - 20);
  let flyoutLeft = left + width + 8;
  if (flyoutLeft + flyoutWidth > viewportWidth - 8) flyoutLeft = left - flyoutWidth - 8;
  if (flyoutLeft < 8) flyoutLeft = 8;
  const folderFor = (template) => data?.folders.find((folder) => folder.id === template.folderId);
  const activeRuleFor = (templateId) => data?.rules.find((rule) => rule.templateId === templateId);
  const selectedFolder = submenu?.kind === "folder" ? data?.folders.find((folder) => folder.id === submenu.id) : null;
  return /* @__PURE__ */ import_react5.default.createElement(
    "div",
    {
      className: "proteinj-layer proteinj-click-layer",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) controller.closeMenu();
      }
    },
    /* @__PURE__ */ import_react5.default.createElement("div", { onMouseEnter: cancelLeave, onMouseLeave: scheduleLeave }, /* @__PURE__ */ import_react5.default.createElement("div", { ref: menuRef, className: "proteinj-menu", role: "dialog", "aria-label": t("menu.label"), onKeyDown: handleKeyDown, style: { left, bottom, width, zIndex: 9e3 } }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-menu-pad" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-menu-head" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-brandline" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-brand-mark" }, /* @__PURE__ */ import_react5.default.createElement(TemplatesIcon, { size: 14 })), /* @__PURE__ */ import_react5.default.createElement("span", null, "PROTEINJ")), /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        type: "button",
        className: "proteinj-icon-btn",
        title: t("common.settings"),
        "aria-label": t("common.settings"),
        onClick: () => controller.openSettings()
      },
      /* @__PURE__ */ import_react5.default.createElement(SettingsIcon, { size: 16 })
    )), !data && !state.error && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-loading" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-spin" }), t("common.loading")), !data && state.error && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty" }, /* @__PURE__ */ import_react5.default.createElement("div", null, t("menu.loadFailed")), /* @__PURE__ */ import_react5.default.createElement("div", { style: { marginTop: 4 } }, state.error), /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "proteinj-btn", style: { marginTop: 8 }, onClick: () => {
      void controller.refresh();
    } }, t("common.retry"))), data && state.error && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty", style: { padding: "6px 8px" } }, t("menu.stale", { error: state.error }), " ", /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "proteinj-small-btn", onClick: () => {
      void controller.refresh();
    } }, t("common.retry"))), data && /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(ScopeCards, { controller, data, scope }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-section-label" }, /* @__PURE__ */ import_react5.default.createElement("span", null, t("menu.foldersHeading", { scope: SCOPE_LABELS[scope] })), /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        type: "button",
        className: "proteinj-small-btn",
        onClick: () => controller.openFolderEditor(null, scope)
      },
      /* @__PURE__ */ import_react5.default.createElement(FolderPlusIcon, { size: 12 }),
      " ",
      t("common.newFolder")
    )), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-folder-list" }, data.folders.filter((folder) => folder.scope === scope).length === 0 && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty", style: { padding: "9px 8px" } }, t("menu.noFolders", { scope: SCOPE_LABELS[scope] }), " ", /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "proteinj-small-btn", onClick: () => controller.openFolderEditor(null, scope) }, t("menu.createFolder"))), data.folders.filter((folder) => folder.scope === scope).map((folder) => /* @__PURE__ */ import_react5.default.createElement(
      FolderRow,
      {
        key: folder.id,
        folder,
        count: data.templates.filter((template) => template.folderId === folder.id).length,
        selected: submenu?.kind === "folder" && submenu.id === folder.id,
        onHover: () => hover({ kind: "folder", id: folder.id }),
        onLeave: leaveItem,
        onOpen: () => controller.setSubmenu({ kind: "folder", id: folder.id })
      }
    ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-divider" }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-section-label" }, /* @__PURE__ */ import_react5.default.createElement("span", null, t("menu.favorites"))), data.templates.filter((template) => template.favorite).length === 0 && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty" }, t("menu.favoritesEmpty")), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-favorites-list" }, data.templates.filter((template) => template.favorite).map((template) => /* @__PURE__ */ import_react5.default.createElement(
      PromptRow,
      {
        key: template.id,
        template,
        folder: folderFor(template),
        activeRule: activeRuleFor(template.id),
        controller
      }
    ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-divider" }), /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        "data-proteinj-submenu-key": "active",
        "aria-haspopup": "true",
        "aria-controls": "proteinj-flyout",
        "aria-expanded": submenu?.kind === "active",
        type: "button",
        className: `proteinj-footer-item ${submenu?.kind === "active" ? "is-selected" : ""}`,
        onMouseEnter: () => hover({ kind: "active" }),
        onMouseLeave: leaveItem,
        onClick: () => controller.setSubmenu({ kind: "active" })
      },
      /* @__PURE__ */ import_react5.default.createElement(CalendarIcon, { size: 16 }),
      /* @__PURE__ */ import_react5.default.createElement("span", null, t("menu.active")),
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-spacer" }),
      data.rules.length > 0 && /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-count-bubble" }, data.rules.length),
      /* @__PURE__ */ import_react5.default.createElement(ChevronRight, null)
    ), /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        "data-proteinj-submenu-key": "history",
        "aria-haspopup": "true",
        "aria-controls": "proteinj-flyout",
        "aria-expanded": submenu?.kind === "history",
        type: "button",
        className: `proteinj-footer-item ${submenu?.kind === "history" ? "is-selected" : ""}`,
        onMouseEnter: () => hover({ kind: "history" }),
        onMouseLeave: leaveItem,
        onClick: () => controller.setSubmenu({ kind: "history" })
      },
      /* @__PURE__ */ import_react5.default.createElement(HistoryIcon, { size: 16 }),
      /* @__PURE__ */ import_react5.default.createElement("span", null, t("common.history")),
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-spacer" }),
      /* @__PURE__ */ import_react5.default.createElement(ChevronRight, null)
    ), /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "proteinj-footer-item", onClick: () => controller.openSettings() }, /* @__PURE__ */ import_react5.default.createElement(SettingsIcon, { size: 16 }), /* @__PURE__ */ import_react5.default.createElement("span", null, t("common.settings")))))), data && submenu && /* @__PURE__ */ import_react5.default.createElement("div", { id: "proteinj-flyout", className: "proteinj-flyout", onKeyDown: handleKeyDown, style: { left: flyoutLeft, bottom, zIndex: 9001 }, role: "dialog", "aria-label": t("menu.submenu") }, submenu.kind === "folder" && selectedFolder && /* @__PURE__ */ import_react5.default.createElement(
      FolderFlyout,
      {
        folder: selectedFolder,
        templates: data.templates.filter((template) => template.folderId === selectedFolder.id),
        controller
      }
    ), submenu.kind === "active" && /* @__PURE__ */ import_react5.default.createElement(ActiveFlyout, { controller, rules: data.rules, now }), submenu.kind === "history" && /* @__PURE__ */ import_react5.default.createElement(HistoryFlyout, { controller, history: data.history, now })))
  );
}
function ScopeCards({ controller, data, scope }) {
  const { t, tp } = useI18n();
  const scopes = [
    { id: "global", label: "Global", hint: t("scope.global.hint") },
    { id: "workspace", label: "Workspace", hint: t("scope.workspace.hint") },
    { id: "session", label: "Session", hint: t("scope.session.hint") }
  ];
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-scopes" }, scopes.map((item) => {
    const unavailable = item.id === "workspace" && !data.workspaceId;
    const count = data.folders.filter((folder) => folder.scope === item.id).length;
    return /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        key: item.id,
        type: "button",
        className: `proteinj-scope ${scope === item.id ? "is-active" : ""}`,
        style: scopeStyle(item.id),
        disabled: unavailable,
        "data-autofocus": scope === item.id ? "" : void 0,
        title: unavailable ? t("scope.noWorkspace") : item.hint,
        "aria-pressed": scope === item.id,
        onClick: () => controller.setScope(item.id)
      },
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-scope-icon" }, scope === item.id ? /* @__PURE__ */ import_react5.default.createElement(FolderOpenIcon, { size: 21 }) : /* @__PURE__ */ import_react5.default.createElement(FolderIcon, { size: 21 })),
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-scope-text" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-scope-name" }, item.label), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-scope-count" }, unavailable ? t("scope.noWorkspaceShort") : tp("count.folders", count)))
    );
  }));
}
function FolderRow({ folder, count, selected, onHover, onLeave, onOpen }) {
  const { t } = useI18n();
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: `proteinj-row ${selected ? "is-selected" : ""}`, style: scopeStyle(folder.scope), onMouseEnter: onHover, onMouseLeave: onLeave }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-row-main",
      "data-proteinj-submenu-key": `folder:${folder.id}`,
      "aria-haspopup": "true",
      "aria-controls": "proteinj-flyout",
      "aria-expanded": selected,
      onClick: onOpen,
      title: t("folder.open", { name: folder.name })
    },
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-folder-glyph" }, /* @__PURE__ */ import_react5.default.createElement(FolderIcon, { size: 18, filled: selected })),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-folder-name" }, folder.name),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-folder-count" }, count),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-chevron" }, /* @__PURE__ */ import_react5.default.createElement(ChevronRight, null))
  ));
}
function PromptRow({ template, folder, activeRule, controller, hideFolder = false }) {
  const { t } = useI18n();
  const style = {
    ...scopeStyle(template.scope),
    "--proteinj-template-color": template.color ?? "transparent"
  };
  const recurrenceTitle = activeRule?.recurrence === "repeat" ? t("recurrence.repeat") : t("recurrence.oneoff");
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-row proteinj-prompt-row", style }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-row-main",
      title: t("prompt.sendTitle"),
      onClick: () => controller.sendManual(template)
    },
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-template-mark", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-prompt-copy" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: `proteinj-prompt-title proteinj-font-${template.font ?? "default"}` }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-scope-pill" }, SCOPE_LABELS[template.scope]), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-template-title-text" }, template.short)), !hideFolder && /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-prompt-meta" }, folder?.name ?? t("common.noFolder")))
  ), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-icons" }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-icon-btn",
      title: t("prompt.copyTitle"),
      "aria-label": t("prompt.copyAria"),
      onClick: () => controller.copyTemplate(template)
    },
    /* @__PURE__ */ import_react5.default.createElement(CopyIcon, null)
  ), activeRule ? /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-icon-btn is-danger",
      title: t("prompt.cancelTitle", { recurrence: recurrenceTitle }),
      "aria-label": t("prompt.cancelAria", { recurrence: recurrenceTitle }),
      onClick: () => {
        void controller.ruleAction(activeRule, "cancel");
      }
    },
    /* @__PURE__ */ import_react5.default.createElement(CancelIcon, null),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-recurrence-badge", "aria-hidden": "true" }, activeRule.recurrence === "repeat" ? "\u21BB" : "1")
  ) : /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-icon-btn",
      title: t("prompt.scheduleTitle"),
      "aria-label": t("prompt.scheduleAria"),
      onClick: () => controller.openSchedule(template.id)
    },
    /* @__PURE__ */ import_react5.default.createElement(CalendarIcon, null)
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-icon-btn",
      title: t("prompt.edit"),
      "aria-label": t("prompt.edit"),
      onClick: () => controller.openTemplateEditor(template.folderId, template.id)
    },
    /* @__PURE__ */ import_react5.default.createElement(EditIcon, null)
  ), /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: `proteinj-icon-btn proteinj-star-btn ${template.favorite ? "" : "is-off"}`,
      title: template.favorite ? t("prompt.unfavorite") : t("prompt.favorite"),
      "aria-label": template.favorite ? t("prompt.unfavorite") : t("prompt.favorite"),
      "aria-pressed": template.favorite,
      onClick: () => {
        void controller.toggleFavorite(template);
      }
    },
    /* @__PURE__ */ import_react5.default.createElement(StarIcon, { filled: template.favorite })
  )));
}
function FolderFlyout({ folder, templates, controller }) {
  const { t } = useI18n();
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-head", style: scopeStyle(folder.scope) }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-folder-glyph" }, /* @__PURE__ */ import_react5.default.createElement(FolderIcon, { size: 19, filled: true })), /* @__PURE__ */ import_react5.default.createElement("span", null, folder.name), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-scope-pill" }, SCOPE_LABELS[folder.scope]), /* @__PURE__ */ import_react5.default.createElement("span", { style: { flex: 1 } }), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-folder-count" }, templates.length)), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-body" }, templates.length === 0 && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty" }, t("folder.empty")), templates.map((template) => /* @__PURE__ */ import_react5.default.createElement(
    PromptRow,
    {
      key: template.id,
      template,
      folder,
      activeRule: controller.getSnapshot().data?.rules.find((rule) => rule.templateId === template.id),
      controller,
      hideFolder: true
    }
  ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-foot" }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-btn",
      onClick: () => controller.openTemplateEditor(folder.id, null)
    },
    /* @__PURE__ */ import_react5.default.createElement(PlusIcon, { size: 14 }),
    " ",
    t("common.newTemplate")
  )));
}
function ActiveFlyout({ controller, rules, now }) {
  const { t } = useI18n();
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-head" }, /* @__PURE__ */ import_react5.default.createElement(CalendarIcon, { size: 17 }), /* @__PURE__ */ import_react5.default.createElement("span", null, t("menu.active")), /* @__PURE__ */ import_react5.default.createElement("span", { style: { flex: 1 } }), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-count-bubble" }, rules.length)), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-body" }, rules.length === 0 && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty" }, t("active.empty")), rules.map((rule) => /* @__PURE__ */ import_react5.default.createElement(RuleCard, { key: rule.id, rule, now, controller }))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-foot proteinj-field-hint" }, t("active.note")));
}
function HistoryFlyout({ controller, history, now }) {
  const { t, locale } = useI18n();
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-head" }, /* @__PURE__ */ import_react5.default.createElement(HistoryIcon, { size: 17 }), /* @__PURE__ */ import_react5.default.createElement("span", null, t("common.history")), /* @__PURE__ */ import_react5.default.createElement("span", { style: { flex: 1 } }), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-folder-count" }, t("history.count", { n: history.length }))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-body" }, history.length === 0 && /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-empty" }, t("history.empty")), history.map((entry) => /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-history-item",
      key: entry.id,
      style: scopeStyle(entry.templateScope),
      title: t("history.jumpTitle"),
      onClick: () => {
        void controller.goToHistoryEntry(entry);
      }
    },
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-history-dot" }),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-history-main" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-history-title" }, entry.templateShort), /* @__PURE__ */ import_react5.default.createElement("span", { className: "proteinj-history-sub" }, formatHistoryTime(entry.at, now, t, locale), " \xB7 ", sourceKindLabel(entry, t)))
  ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "proteinj-flyout-foot" }, /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", className: "proteinj-btn", onClick: () => controller.openHistory() }, t("history.more"))));
}

// client/src/banner.jsx
var import_react6 = __toESM(require("react"), 1);
var TIME_HIDDEN_STORAGE_KEY = "proteinj.countdown-times-hidden";
function initialTimeVisible() {
  try {
    return window.localStorage.getItem(TIME_HIDDEN_STORAGE_KEY) !== "1";
  } catch {
    return true;
  }
}
function InjectionBanner({ controller, sessionId }) {
  const { t } = useI18n();
  const s = (0, import_react6.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
  const [expanded, setExpanded] = (0, import_react6.useState)(false);
  const [now, setNow] = (0, import_react6.useState)(Date.now());
  const [timeVisible, setTimeVisible] = (0, import_react6.useState)(initialTimeVisible);
  (0, import_react6.useEffect)(() => {
    controller.setSession(sessionId);
    setExpanded(false);
  }, [controller, sessionId]);
  const data = s.activeSessionId === sessionId ? s.data : null;
  const rules = data?.rules ?? [];
  const active = rules.length > 0 && data?.settings?.showCountdown !== false;
  (0, import_react6.useEffect)(() => {
    if (!active) return void 0;
    setNow(Date.now());
    const handle = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(handle);
  }, [active]);
  if (!active) return null;
  const toggleTime = () => {
    setTimeVisible((visible) => {
      const next = !visible;
      try {
        window.localStorage.setItem(TIME_HIDDEN_STORAGE_KEY, next ? "0" : "1");
      } catch {
      }
      return next;
    });
  };
  const firstTime = rules.find((rule) => rule.triggerKind === "time");
  const firstRound = rules.find((rule) => rule.triggerKind === "round");
  const shown = expanded ? rules : [firstTime, firstRound].filter(Boolean);
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "proteinj-banner", "data-proteinj-banner": true }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "proteinj-banner-inner" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "proteinj-banner-head" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "proteinj-banner-title" }, /* @__PURE__ */ import_react6.default.createElement(CalendarIcon, { size: 15 }), /* @__PURE__ */ import_react6.default.createElement("span", null, expanded ? t("menu.active") : t("banner.upcoming")), /* @__PURE__ */ import_react6.default.createElement("small", null, expanded ? t("banner.inChatCount", { n: rules.length }) : t("banner.inChat"))), /* @__PURE__ */ import_react6.default.createElement("span", { className: "proteinj-spacer" }), /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-banner-toggle",
      title: expanded ? t("banner.collapse") : t("banner.expand"),
      "aria-label": expanded ? t("banner.collapse") : t("banner.expand"),
      "aria-expanded": expanded,
      onClick: () => setExpanded((value) => !value)
    },
    expanded ? /* @__PURE__ */ import_react6.default.createElement(ChevronDown, { size: 16 }) : /* @__PURE__ */ import_react6.default.createElement(ChevronUp, { size: 16 })
  ), /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "proteinj-banner-toggle",
      title: t("banner.hide"),
      "aria-label": t("banner.hide"),
      onClick: () => {
        void controller.saveSettings({ showCountdown: false });
      }
    },
    /* @__PURE__ */ import_react6.default.createElement(CloseIcon, { size: 14 })
  )), /* @__PURE__ */ import_react6.default.createElement("div", { className: "proteinj-banner-list" }, shown.map((rule) => /* @__PURE__ */ import_react6.default.createElement(
    BannerRow,
    {
      key: rule.id,
      rule,
      now,
      controller,
      timeVisible,
      onToggleTime: toggleTime
    }
  )))));
}
function BannerRow({ rule, now, controller, timeVisible, onToggleTime }) {
  const style = {
    ...scopeStyle(rule.templateScope),
    "--proteinj-template-color": rule.templateColor ?? "transparent"
  };
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "proteinj-banner-row", style }, /* @__PURE__ */ import_react6.default.createElement("span", { className: "proteinj-template-mark", "aria-hidden": "true" }), /* @__PURE__ */ import_react6.default.createElement(RecurrenceMark, { rule, iconOnly: true }), /* @__PURE__ */ import_react6.default.createElement("span", { className: "proteinj-rule-name", title: rule.templateShort }, rule.templateShort), /* @__PURE__ */ import_react6.default.createElement(RuleCountdown, { rule, now, timeVisible, onToggleTime }), /* @__PURE__ */ import_react6.default.createElement(RuleActions, { rule, controller, iconOnly: true }));
}

// client/src/api.js
var BASE = "/api/proteinj";
var ProteinjApiError = class extends Error {
  constructor(code, message, details) {
    super(message);
    this.name = "ProteinjApiError";
    this.code = code;
    this.details = details;
  }
};
async function parseResponse(response, t) {
  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ProteinjApiError("bad-response", t("api.badResponse", { status: response.status }));
  }
  if (!response.ok || payload.ok === false) {
    const error = payload.error ?? {};
    throw new ProteinjApiError(error.code ?? "request-failed", error.message ?? t("api.requestFailed", { status: response.status }), error.details);
  }
  return payload;
}
function createApi(i18n) {
  const t = i18n?.t ?? ((key, params) => params ? `${key} ${JSON.stringify(params)}` : key);
  const state = async (sessionId, signal) => {
    const url = `${BASE}/state?sessionId=${encodeURIComponent(sessionId)}`;
    const response = await fetch(url, { credentials: "same-origin", cache: "no-store", signal });
    const payload = await parseResponse(response, t);
    return payload.state;
  };
  const history = async (sessionId, params, signal) => {
    const search = new URLSearchParams({ sessionId });
    for (const [key, value] of Object.entries(params)) {
      if (value !== void 0 && value !== null && value !== "") search.set(key, String(value));
    }
    const response = await fetch(`${BASE}/history?${search.toString()}`, {
      credentials: "same-origin",
      cache: "no-store",
      signal
    });
    return await parseResponse(response, t);
  };
  const rpc = async (sessionId, method, payload = {}) => {
    const response = await fetch(`${BASE}/rpc`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId, method, payload })
    });
    const result = await parseResponse(response, t);
    return result.result;
  };
  return { state, history, rpc };
}

// client/src/controller.js
function focusComposer() {
  const editable = [...document.querySelectorAll('[contenteditable="true"]')].filter((el) => {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }).sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom);
  editable[0]?.focus();
}
var MESSAGE_NODE_KINDS = ["input-message", "proteinj-injection-message"];
function messageNodeKeys(messageId) {
  return new Set(MESSAGE_NODE_KINDS.map((kind) => `${kind.length}:${kind}${messageId}`));
}
function findMessageElement(messageId) {
  const wanted = messageNodeKeys(messageId);
  for (const element of document.querySelectorAll("[data-chat-node-key]")) {
    if (wanted.has(element.dataset.chatNodeKey)) return element;
  }
  return null;
}
function waitForMessageElement(messageId, timeoutMs = 8e3) {
  return new Promise((resolve) => {
    const started = Date.now();
    const check = () => {
      const element = findMessageElement(messageId);
      if (element) {
        resolve(element);
        return;
      }
      if (Date.now() - started >= timeoutMs) {
        resolve(null);
        return;
      }
      window.setTimeout(check, 80);
    };
    check();
  });
}
async function scrollToMessageElement(messageId, timeoutMs = 8e3) {
  const element = await waitForMessageElement(messageId, timeoutMs);
  if (!element) return false;
  await new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center", inline: "nearest" });
  element.classList.remove("proteinj-jump-target");
  void element.offsetWidth;
  element.classList.add("proteinj-jump-target");
  window.setTimeout(() => element.classList.remove("proteinj-jump-target"), 2200);
  return true;
}
function findTurnMark(turn) {
  for (const button of document.querySelectorAll("nav button[data-index]")) {
    const numbers = (button.getAttribute("aria-label") ?? "").match(/\d+/g);
    if (numbers?.some((value) => Number(value) === turn)) return button;
  }
  return null;
}
function waitForTurnMark(turn, timeoutMs = 6e3) {
  return new Promise((resolve) => {
    const started = Date.now();
    const check = () => {
      const button = findTurnMark(turn);
      if (button) {
        resolve(button);
        return;
      }
      if (Date.now() - started >= timeoutMs) {
        resolve(null);
        return;
      }
      window.setTimeout(check, 80);
    };
    check();
  });
}
async function loadEarlierUntilFound(messageId, timeoutMs = 12e3) {
  const started = Date.now();
  let lastClick = 0;
  while (Date.now() - started < timeoutMs) {
    if (findMessageElement(messageId)) return true;
    const older = document.querySelector("[data-chat-history] button");
    if (older && !older.disabled && Date.now() - lastClick >= 1200) {
      older.click();
      lastClick = Date.now();
    }
    await new Promise((resolve) => window.setTimeout(resolve, 180));
  }
  return Boolean(findMessageElement(messageId));
}
function createController(i18n, runtime = {}) {
  const api = createApi(i18n);
  const t = i18n?.t ?? ((key) => key);
  const errorText = (error) => describeApiError(error, i18n?.getLocale?.() ?? "ru", t);
  const listeners = /* @__PURE__ */ new Set();
  let refreshSeq = 0;
  let pollHandle = 0;
  let noticeSeq = 0;
  let noticeTimer = 0;
  let inputBridge = null;
  const pendingActions = /* @__PURE__ */ new Set();
  let snapshot = {
    activeSessionId: null,
    open: false,
    anchor: null,
    scope: "global",
    submenu: null,
    data: null,
    loading: false,
    error: null,
    modal: null,
    dialog: null,
    notice: null
  };
  const getSnapshot = () => snapshot;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const publish = (patch) => {
    snapshot = typeof patch === "function" ? patch(snapshot) : { ...snapshot, ...patch };
    for (const listener of [...listeners]) listener();
  };
  const notice = (message, kind = "info") => {
    const seq = ++noticeSeq;
    if (noticeTimer) window.clearTimeout(noticeTimer);
    publish({ notice: { message, kind, seq } });
    noticeTimer = window.setTimeout(() => {
      if (snapshot.notice?.seq === seq) publish({ notice: null });
    }, 4500);
  };
  const withPending = async (key, operation) => {
    if (pendingActions.has(key)) return void 0;
    pendingActions.add(key);
    try {
      return await operation();
    } finally {
      pendingActions.delete(key);
    }
  };
  const refresh = async () => {
    const sessionId = snapshot.activeSessionId;
    if (!sessionId) return;
    const seq = ++refreshSeq;
    try {
      const data = await api.state(sessionId);
      if (seq === refreshSeq && snapshot.activeSessionId === sessionId) {
        publish({ data, error: null, loading: false });
      }
    } catch (error) {
      if (seq === refreshSeq && snapshot.activeSessionId === sessionId) {
        publish({ error: errorText(error), loading: false });
      }
    }
  };
  const setSession = (sessionId) => {
    if (!sessionId) return;
    if (snapshot.activeSessionId === sessionId) return;
    refreshSeq += 1;
    inputBridge = null;
    publish({
      activeSessionId: sessionId,
      open: false,
      anchor: null,
      submenu: null,
      data: null,
      loading: true,
      error: null,
      modal: null,
      dialog: null
    });
    void refresh();
  };
  const setInput = (sessionId, inputActions) => {
    if (snapshot.activeSessionId === sessionId) inputBridge = { sessionId, inputActions };
  };
  const openMenu = (sessionId, anchor) => {
    if (snapshot.activeSessionId !== sessionId) {
      refreshSeq += 1;
      inputBridge = null;
      publish({
        activeSessionId: sessionId,
        data: null,
        loading: true,
        error: null,
        modal: null,
        dialog: null
      });
    }
    publish({ open: true, anchor, submenu: null });
    void refresh();
  };
  const closeMenu = () => publish({ open: false, submenu: null, anchor: null });
  const setScope = (scope) => publish({ scope, submenu: null });
  const setSubmenu = (submenu) => publish(snapshot.submenu === submenu ? snapshot : { submenu });
  const rpc = async (method, payload = {}) => {
    const sessionId = snapshot.activeSessionId;
    if (!sessionId) throw new Error(t("controller.noChat"));
    const result = await api.rpc(sessionId, method, payload);
    await refresh();
    return result;
  };
  const closeModal = () => publish({ modal: null });
  const openSettings = () => publish({ open: false, submenu: null, anchor: null, modal: { type: "settings" } });
  const openHistory = () => publish({ open: false, submenu: null, anchor: null, modal: { type: "history" } });
  const openFolderEditor = (folderId, scope) => publish({
    open: false,
    submenu: null,
    anchor: null,
    modal: { type: "folder", folderId: folderId ?? null, scope: scope ?? snapshot.scope }
  });
  const openTemplateEditor = (folderId, templateId = null, seed = null) => publish({
    open: false,
    submenu: null,
    anchor: null,
    modal: { type: "template", folderId, templateId, seed }
  });
  const openSchedule = (templateId) => publish({
    open: false,
    submenu: null,
    anchor: null,
    modal: { type: "schedule", templateId }
  });
  const ask = ({ title, message, confirmLabel = t("controller.confirm"), cancelLabel = t("common.cancel"), danger = false, onConfirm }) => {
    publish({ dialog: { title, message, confirmLabel, cancelLabel, danger, onConfirm } });
  };
  const closeDialog = () => publish({ dialog: null });
  const confirmDialog = async () => {
    const dialog = snapshot.dialog;
    if (!dialog) return;
    publish({ dialog: null });
    try {
      await dialog.onConfirm?.();
    } catch (error) {
      notice(errorText(error), "error");
    }
  };
  const toggleFavorite = async (template) => {
    await withPending(`favorite:${template.id}`, async () => {
      try {
        await rpc("template.favorite", { id: template.id, favorite: !template.favorite });
      } catch (error) {
        notice(errorText(error), "error");
      }
    });
  };
  const deleteTemplate = async (template) => {
    const modalAtStart = snapshot.modal;
    try {
      await rpc("template.delete", { id: template.id });
      if (snapshot.modal === modalAtStart) publish({ modal: null });
      notice(t("notice.template.deleted"));
    } catch (error) {
      if (error?.code === "template-in-use") {
        ask({
          title: t("ask.deleteTemplate.title"),
          message: t("ask.deleteTemplate.message", {
            name: template.short,
            rules: error.details?.rules ?? 0,
            sessions: error.details?.sessions ?? 0
          }),
          confirmLabel: t("ask.deleteTemplate.confirm"),
          danger: true,
          onConfirm: async () => {
            await rpc("template.delete", { id: template.id, force: true });
            if (snapshot.modal === modalAtStart) publish({ modal: null });
            notice(t("notice.template.deletedCancelled"));
          }
        });
      } else {
        notice(errorText(error), "error");
      }
    }
  };
  const deleteFolder = async (folder) => {
    try {
      await rpc("folder.delete", { id: folder.id });
      notice(t("notice.folder.deleted"));
    } catch (error) {
      if (error?.code === "folder-not-empty") {
        ask({
          title: t("ask.deleteFolder.title"),
          message: t("ask.deleteFolder.message", {
            name: folder.name,
            templates: error.details?.templates ?? 0,
            rules: error.details?.rules ?? 0
          }),
          confirmLabel: t("ask.deleteFolder.confirm"),
          danger: true,
          onConfirm: async () => {
            await rpc("folder.delete", { id: folder.id, force: true });
            notice(t("notice.folder.deletedWithTemplates"));
          }
        });
      } else {
        notice(errorText(error), "error");
      }
    }
  };
  const ruleAction = async (rule, action) => {
    if (action === "cancel") {
      ask({
        title: t("ask.cancelRule.title"),
        message: t("ask.cancelRule.message", { name: rule.templateShort }),
        confirmLabel: t("ask.cancelRule.confirm"),
        cancelLabel: t("ask.cancelRule.cancel"),
        danger: true,
        onConfirm: async () => {
          await withPending(`rule:${rule.id}:cancel`, async () => {
            await rpc("rule.action", { id: rule.id, action: "cancel" });
            notice(t("notice.injection.cancelled"));
          });
        }
      });
      return;
    }
    await withPending(`rule:${rule.id}:${action}`, async () => {
      try {
        const result = await rpc("rule.action", { id: rule.id, action });
        if (action === "sendNow") {
          if (result?.ok === false) notice(result.error ?? t("notice.injection.sendFailed"), "error");
          else notice(t("notice.injection.sentNow"));
        } else if (action === "skip") {
          notice(t("notice.injection.skipped"));
        } else if (action === "pause") {
          notice(t("notice.injection.paused"));
        } else if (action === "resume") {
          notice(t("notice.injection.resumed"));
        } else if (action === "reset") {
          notice(t("notice.injection.reset"));
        }
      } catch (error) {
        notice(errorText(error), "error");
      }
    });
  };
  const sendManualNow = (template) => {
    return withPending(`manual:${template.id}`, async () => {
      closeMenu();
      try {
        await rpc("manual.send", { templateId: template.id });
        notice(t("notice.template.sent", { name: template.short }));
      } catch (error) {
        notice(errorText(error), "error");
      }
    });
  };
  const sendManual = (template) => {
    if (!template) return;
    if (snapshot.data?.settings?.confirmSend) {
      ask({
        title: t("ask.sendTemplate.title"),
        message: t("ask.sendTemplate.message", { name: template.short }),
        confirmLabel: t("ask.sendTemplate.confirm"),
        onConfirm: () => sendManualNow(template)
      });
      return;
    }
    void sendManualNow(template);
  };
  const copyTemplate = (template) => {
    const bridge = inputBridge;
    if (!bridge || bridge.sessionId !== snapshot.activeSessionId) {
      notice(t("notice.input.unavailable"), "error");
      return;
    }
    try {
      const span = bridge.inputActions.captureInsertion();
      const ok = bridge.inputActions.insertText(template.full, span);
      if (!ok) {
        notice(t("notice.copy.failed"), "error");
        return;
      }
      closeMenu();
      notice(t("notice.copy.done"));
      window.requestAnimationFrame(() => window.requestAnimationFrame(focusComposer));
    } catch (error) {
      notice(errorText(error), "error");
    }
  };
  const saveRule = async (templateId, payload) => {
    await withPending(`rule.create:${templateId}`, async () => {
      try {
        const modalAtStart = snapshot.modal;
        await rpc("rule.create", { templateId, ...payload });
        if (snapshot.modal === modalAtStart) publish({ modal: null });
        notice(t("notice.rule.scheduled"));
      } catch (error) {
        notice(errorText(error), "error");
      }
    });
  };
  const saveSettings = async (next) => {
    await withPending("settings", async () => {
      try {
        await rpc("settings.save", next);
        notice(t("notice.settings.saved"));
      } catch (error) {
        notice(errorText(error), "error");
      }
    });
  };
  const goToHistoryEntry = (entry) => {
    if (!entry) return Promise.resolve();
    return withPending(`history:jump:${entry.id}`, async () => {
      const menuBefore = snapshot.open;
      const modalBefore = snapshot.modal;
      try {
        let messageId = entry.messageId;
        let turn = null;
        if (!messageId) {
          const resolved = await rpc("history.resolveAnchor", { id: entry.id });
          messageId = resolved?.messageId;
          turn = resolved?.turn ?? null;
        }
        if (snapshot.open !== menuBefore || snapshot.modal !== modalBefore) return;
        if (!messageId) {
          notice(t("notice.history.anchorNotFound"), "error");
          return;
        }
        if (menuBefore) closeMenu();
        if (modalBefore) closeModal();
        if (entry.sessionId && entry.sessionId !== snapshot.activeSessionId) {
          if (typeof runtime.openSession !== "function") {
            notice(t("notice.history.sessionUnavailable"), "error");
            return;
          }
          runtime.openSession(entry.sessionId);
        }
        let found = await scrollToMessageElement(messageId, 1200);
        if (!found) {
          if (turn === null) {
            const resolved = await rpc("history.resolveAnchor", { id: entry.id });
            turn = resolved?.turn ?? null;
          }
          if (turn !== null) {
            const mark = await waitForTurnMark(turn, 900);
            if (mark) {
              mark.click();
              await new Promise((resolve) => window.setTimeout(resolve, 250));
              found = await scrollToMessageElement(messageId, 8e3);
            }
          }
          if (!found && await loadEarlierUntilFound(messageId, 12e3)) {
            found = await scrollToMessageElement(messageId, 1e3);
          }
        }
        if (!found) notice(t("notice.history.messageNotLoaded"), "error");
      } catch (error) {
        notice(errorText(error), "error");
      }
    });
  };
  const clearHistory = () => {
    ask({
      title: t("ask.clearHistory.title"),
      message: t("ask.clearHistory.message"),
      confirmLabel: t("ask.clearHistory.confirm"),
      danger: true,
      onConfirm: async () => {
        await rpc("history.clear");
        notice(t("notice.history.cleared"));
      }
    });
  };
  const start = () => {
    if (pollHandle) return () => {
    };
    pollHandle = window.setInterval(() => {
      if (document.visibilityState !== "hidden" && snapshot.activeSessionId) void refresh();
    }, 1500);
    const onVisible = () => {
      if (document.visibilityState === "visible" && snapshot.activeSessionId) void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(pollHandle);
      pollHandle = 0;
      document.removeEventListener("visibilitychange", onVisible);
      window.clearTimeout(noticeTimer);
    };
  };
  return {
    api,
    getSnapshot,
    subscribe,
    start,
    setSession,
    setInput,
    refresh,
    openMenu,
    closeMenu,
    setScope,
    setSubmenu,
    rpc,
    closeModal,
    closeDialog,
    confirmDialog,
    openSettings,
    openHistory,
    openFolderEditor,
    openTemplateEditor,
    openSchedule,
    ask,
    notice,
    toggleFavorite,
    deleteTemplate,
    deleteFolder,
    ruleAction,
    sendManual,
    copyTemplate,
    saveRule,
    saveSettings,
    goToHistoryEntry,
    clearHistory
  };
}

// client/src/main.jsx
var inject = ["slots", "uiConversation", "locale", "uiWorkspace"];
var proteinjInjectionDefinition = {
  kind: "proteinj-injection-message",
  target: "chat",
  match: (event) => {
    if (event.type !== "user/message" || event.surfaceOp !== "append") return null;
    if (event.data?.source?.kind !== "proteinj") return null;
    return { id: String(event.data.id), role: "start", exclusive: true };
  },
  start: (_context, match) => {
    const event = match.event;
    const data = event.data;
    return {
      kind: "user",
      messageId: data.id,
      seq: event.seq,
      time: event.time,
      content: data.content,
      source: data.source
    };
  },
  update: (context) => context.state,
  buildViewNode: (context) => {
    if (context.state === void 0) return null;
    const location = context.start?.location ?? context.matches[0]?.location ?? { kind: "unresolved" };
    const opensExchange = location.kind === "step" && location.step.step === 1;
    return {
      key: context.key,
      kind: "user",
      id: context.id,
      target: "chat",
      anchorSeq: context.state.seq,
      location,
      visibility: "visible",
      groupTree: opensExchange ? "exchange" : "input",
      data: context.state
    };
  }
};
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(LOCALE_NS, PROTEINJ_DICTIONARIES), "proteinj: locale");
  const translate = ctx.locale.bind(LOCALE_NS);
  const controller = createController({
    t: translate,
    getLocale: () => ctx.locale.getSnapshot().active,
    tp: (key, number, params = {}) => {
      const active = ctx.locale.getSnapshot().active;
      const category = String(active).toLowerCase().startsWith("ru") ? new Intl.PluralRules("ru").select(number) : new Intl.PluralRules("en").select(number);
      let text = translate(`${key}.${category}`, { n: number, ...params });
      if (text === `${key}.${category}`) text = translate(`${key}.other`, { n: number, ...params });
      return text;
    }
  }, {
    openSession: (sessionId) => ctx.uiWorkspace.openSession(sessionId)
  });
  ctx.effect(() => controller.start(), "proteinj: polling");
  ctx.uiConversation.events.register(proteinjInjectionDefinition);
  function TemplatesButtonView({ sessionId, inputActions }) {
    const { t } = useI18n();
    const s = (0, import_react7.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
    const buttonRef = (0, import_react7.useRef)(null);
    (0, import_react7.useEffect)(() => {
      controller.setSession(sessionId);
      controller.setInput(sessionId, inputActions);
    }, [sessionId, inputActions]);
    const count = s.activeSessionId === sessionId ? s.data?.rules?.length ?? 0 : 0;
    const open = s.open && s.activeSessionId === sessionId;
    const toggle = () => {
      if (open) {
        controller.closeMenu();
        return;
      }
      const rect = buttonRef.current.getBoundingClientRect();
      controller.openMenu(sessionId, {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height
      });
      controller.setInput(sessionId, inputActions);
    };
    return /* @__PURE__ */ import_react7.default.createElement(
      "button",
      {
        ref: buttonRef,
        type: "button",
        className: `proteinj-trigger ${open ? "is-active" : ""}`,
        "data-proteinj-launch": true,
        "data-session-id": sessionId,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        title: t("trigger.title"),
        onClick: toggle
      },
      /* @__PURE__ */ import_react7.default.createElement(TemplatesIcon, { size: 15 }),
      /* @__PURE__ */ import_react7.default.createElement("span", null, t("trigger.label")),
      count > 0 && /* @__PURE__ */ import_react7.default.createElement("span", { className: "proteinj-trigger-count", title: t("trigger.countTitle") }, count)
    );
  }
  function BannerSeat(props) {
    return /* @__PURE__ */ import_react7.default.createElement(I18nProvider, { localeService: ctx.locale }, /* @__PURE__ */ import_react7.default.createElement(InjectionBanner, { controller, sessionId: props.sessionId }));
  }
  function OverlaySeat() {
    return /* @__PURE__ */ import_react7.default.createElement(I18nProvider, { localeService: ctx.locale }, /* @__PURE__ */ import_react7.default.createElement(App, { controller }));
  }
  function SourceBadgeView({ matched }) {
    const { t } = useI18n();
    const s = (0, import_react7.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
    if (s.data?.settings?.showSourceBadge === false) return null;
    const source = matched ?? {};
    const injection = source.origin === "injection";
    const recurrence = injection && source.recurrence === "repeat" ? t("badge.repeat") : injection ? t("badge.oneoff") : null;
    return /* @__PURE__ */ import_react7.default.createElement("div", { className: "proteinj-badge-wrap", "data-proteinj-badge": true }, /* @__PURE__ */ import_react7.default.createElement("span", { className: "proteinj-source-badge" }, /* @__PURE__ */ import_react7.default.createElement("b", null, "PROTEINJ"), /* @__PURE__ */ import_react7.default.createElement("span", null, injection ? t("badge.injection") : t("badge.template")), source.templateShort ? /* @__PURE__ */ import_react7.default.createElement("span", null, "\xB7 ", source.templateShort) : null, recurrence ? /* @__PURE__ */ import_react7.default.createElement("span", null, "\xB7 ", recurrence) : null));
  }
  const withLocale = (Component) => function Localized(props) {
    return /* @__PURE__ */ import_react7.default.createElement(I18nProvider, { localeService: ctx.locale }, /* @__PURE__ */ import_react7.default.createElement(Component, { ...props }));
  };
  const TemplatesButton = withLocale(TemplatesButtonView);
  const SourceBadge = withLocale(SourceBadgeView);
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay",
    id: "proteinj",
    order: 70
  }, OverlaySeat));
  ctx.slots.inject("conversation.input.left", () => ctx.slots.register({
    name: "conversation.input.left",
    id: "proteinj",
    order: 100
  }, TemplatesButton));
  ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
    name: "conversation.input.dock",
    id: "proteinj",
    order: 15
  }, BannerSeat));
  ctx.slots.inject("conversation.chat.user.before", () => ctx.slots.register({
    name: "conversation.chat.user.before",
    select: (owner) => owner.kind === "user" && owner.source?.kind === "proteinj" ? owner.source : owner.kind === "user" && owner.source?.kind === "user" && owner.source.proteinj ? owner.source.proteinj : null
  }, SourceBadge));
}

    return module.exports;
  },
});
