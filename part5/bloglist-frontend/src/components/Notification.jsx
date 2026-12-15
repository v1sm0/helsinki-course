import { Alert } from '@mui/material'

export default function Notification({ notification }) {
  if (!notification) {
    return null
  }

  return (
    <Alert severity={notification.type}>{notification.message}</Alert>
  )
}
