export const styles = String.raw`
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
