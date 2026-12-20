import React from 'react'

export function Icon({ size = 16, children, className, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {children}
    </svg>
  )
}

export function FolderIcon({ size, filled = false, ...rest }) {
  return (
    <Icon size={size} {...rest}>
      <path
        d="M2.8 5.2c0-.9.7-1.6 1.6-1.6h3.3l1.6 1.8h6.3c.9 0 1.6.7 1.6 1.6v7.8c0 .9-.7 1.6-1.6 1.6H4.4c-.9 0-1.6-.7-1.6-1.6V5.2Z"
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.17 : 0}
      />
    </Icon>
  )
}

export function FolderOpenIcon({ size = 20, ...rest }) {
  return (
    <Icon size={size} {...rest}>
      <path d="M2.8 5.4c0-.9.7-1.6 1.6-1.6h3.3l1.6 1.7h5.1c.9 0 1.6.7 1.6 1.6v1.1" />
      <path
        d="M3.8 8.4h12c.9 0 1.5.8 1.3 1.6l-1.3 4.7c-.2.7-.8 1.1-1.5 1.1H4.6c-.9 0-1.6-.8-1.4-1.7l.9-4.7c.1-.6.7-1 1.3-1Z"
        fill="currentColor"
        fillOpacity="0.32"
      />
    </Icon>
  )
}

export function ChevronRight({ size = 14 }) {
  return <Icon size={size}><path d="m7.5 4.5 5 5.5-5 5.5" /></Icon>
}

export function ChevronUp({ size = 15 }) {
  return <Icon size={size}><path d="m4.5 12.5 5.5-5 5.5 5" /></Icon>
}

export function ChevronDown({ size = 15 }) {
  return <Icon size={size}><path d="m4.5 7.5 5.5 5 5.5-5" /></Icon>
}

export function CopyIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <rect x="7" y="6.5" width="8.5" height="10" rx="1.4" />
      <path d="M4.5 13.5V4.8c0-.7.6-1.3 1.3-1.3h7" />
    </Icon>
  )
}

export function CalendarIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <rect x="3" y="4.5" width="14" height="12" rx="2" />
      <path d="M6.5 2.8v3.1M13.5 2.8v3.1M3 8h14" />
      <path d="M7 11h1.2M11.8 11H13M7 13.6h1.2" />
    </Icon>
  )
}

export function CancelIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <circle cx="10" cy="10" r="7" />
      <path d="m5.2 5.2 9.6 9.6" />
    </Icon>
  )
}

export function EditIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <path d="m4 14.8.9-3.4L13.8 2.5l2.8 2.8-8.9 8.9-3.7.6Z" />
      <path d="m12.2 4.2 2.8 2.8" />
    </Icon>
  )
}

export function StarIcon({ size = 16, filled = false }) {
  return (
    <Icon size={size}>
      <path
        d="m10 2.6 2.2 4.5 4.9.7-3.55 3.47.84 4.9L10 13.87 5.61 16.2l.84-4.9L2.9 7.8l4.9-.7L10 2.6Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Icon>
  )
}

export function ClockIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <circle cx="10" cy="10" r="7" />
      <path d="M10 6v4.3l2.7 1.6" />
    </Icon>
  )
}

export function StepsIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <path d="M4 5.5h2M8.5 5.5h7.5M4 10h2M8.5 10h7.5M4 14.5h2M8.5 14.5h7.5" />
    </Icon>
  )
}

export function RepeatIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <path d="M4 7.4A3.4 3.4 0 0 1 7.4 4h7.8M13 1.8l2.2 2.2L13 6.2" />
      <path d="M16 12.6a3.4 3.4 0 0 1-3.4 3.4H4.8M7 18.2 4.8 16 7 13.8" />
    </Icon>
  )
}

export function OnceIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <circle cx="10" cy="10" r="7" />
      <path d="M9 6.4 10.5 5v10" />
      <path d="M8 15h5" />
    </Icon>
  )
}

export function PlayIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="m6.5 4 8 6-8 6V4Z" fill="currentColor" fillOpacity="0.12" />
    </Icon>
  )
}

export function SkipIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="m4 4 7 6-7 6V4ZM14.5 4v12" />
    </Icon>
  )
}

export function RewindIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="m16 4-7 6 7 6V4ZM5.5 4v12" />
    </Icon>
  )
}

export function PauseIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="M7 5v10M13 5v10" strokeWidth="2.2" />
    </Icon>
  )
}

export function ResumeIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <circle cx="10" cy="10" r="7" />
      <path d="m8.2 6.8 5 3.2-5 3.2V6.8Z" fill="currentColor" fillOpacity="0.14" />
    </Icon>
  )
}

export function CloseIcon({ size = 15 }) {
  return <Icon size={size}><path d="m4.5 4.5 11 11M15.5 4.5l-11 11" /></Icon>
}

export function CheckIcon({ size = 15 }) {
  return <Icon size={size}><path d="m3.8 10.2 4 4.1 8.4-9" /></Icon>
}

export function SettingsIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <g transform="translate(1.36 1.36) scale(0.72)" strokeWidth="2.2">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </g>
    </Icon>
  )
}

export function HistoryIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <path d="M3 10a7 7 0 1 0 2-4.9L3 7" />
      <path d="M3 3.5V7h3.5M10 6.2V10l2.7 1.7" />
    </Icon>
  )
}

export function TemplatesIcon({ size = 16 }) {
  return (
    <Icon size={size}>
      <rect x="4" y="3" width="12" height="14" rx="2" />
      <path d="M7 7h6M7 10h6M7 13h3.5" />
    </Icon>
  )
}

export function PlusIcon({ size = 15 }) {
  return <Icon size={size}><path d="M10 4v12M4 10h12" /></Icon>
}

export function FolderPlusIcon({ size = 15 }) {
  return (
    <Icon size={size}>
      <path d="M2.8 5.2c0-.9.7-1.6 1.6-1.6h3.3l1.6 1.8h6.3c.9 0 1.6.7 1.6 1.6v7.8c0 .9-.7 1.6-1.6 1.6H4.4c-.9 0-1.6-.7-1.6-1.6V5.2Z" />
      <path d="M10 9v4M8 11h4" />
    </Icon>
  )
}

export function ArrowUpIcon({ size = 14 }) {
  return <Icon size={size}><path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" /></Icon>
}

export function ArrowDownIcon({ size = 14 }) {
  return <Icon size={size}><path d="M10 4v12M4.5 10.5 10 16l5.5-5.5" /></Icon>
}
