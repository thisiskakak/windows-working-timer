// Provides reusable SVG icons wrapped with Material UI SvgIcon component

import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

// Power button icon
export const PowerIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.05.88-3.9 2.29-5.18L5.87 5.4C4.1 6.97 3 9.35 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.65-1.1-5.03-2.87-6.6z' />
  </SvgIcon>
)

// Alarm clock icon
export const AlarmIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M22 5.72l-4.6-3.86-1.29 1.53 4.6 3.86L22 5.72zM7.88 3.39L6.6 1.86 2 5.71l1.29 1.53 4.59-3.85zM12.5 8H11v6l4.75 2.85.75-1.23-4-2.37V8zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z' />
  </SvgIcon>
)

// Bell notification icon
export const NotificationIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z' />
  </SvgIcon>
)

// Download tray icon
export const DownloadIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z' />
  </SvgIcon>
)

// Play media icon
export const PlayIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M8 5v14l11-7z' />
  </SvgIcon>
)

// Stop media icon
export const StopIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M6 6h12v12H6z' />
  </SvgIcon>
)

// Checkmark icon
export const CheckIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z' />
  </SvgIcon>
)

// File upload icon
export const UploadIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z' />
  </SvgIcon>
)

// Volume icon
export const VolumeIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z' />
  </SvgIcon>
)

// Lock restriction icon
export const LockIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' />
  </SvgIcon>
)

// Windows logo icon
export const WindowsIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M3 5.55L10.45 4.5v6.95H3V5.55zM3 12.55h7.45v6.95L3 18.45v-5.9zM11.55 4.34L21 3v8.45h-9.45V4.34zM11.55 12.55H21V21l-9.45-1.34v-7.11z' />
  </SvgIcon>
)

// Close icon
export const CloseIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z' />
  </SvgIcon>
)

// Sun icon for light mode
export const SunIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z' />
  </SvgIcon>
)

// Moon icon for dark mode
export const MoonIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M12.3 2a10 10 0 0 0-.19 1.4 10 10 0 0 0 10 10c.5 0 .98-.04 1.45-.11A10 10 0 1 1 12.3 2z' />
  </SvgIcon>
)

// GitHub logo icon
export const GithubIcon = (props: SvgIconProps) => (
  <SvgIcon {...props}>
    <path d='M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z' />
  </SvgIcon>
)

