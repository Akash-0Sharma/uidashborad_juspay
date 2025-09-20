import React, { useState, useMemo } from "react"
import {
  Box,
  Typography,
  List,
  ListItem,
  Avatar,
  Button,
  IconButton,
  useMediaQuery,
  useTheme as useMuiTheme,
  Drawer,
} from "@mui/material"
import { Add } from "@mui/icons-material"

import NotifIcon1 from "../assets/icons/notification/IconSet.png"
import NotifIcon2 from "../assets/icons/notification/IconSet (1).png"
import NotifIcon3 from "../assets/icons/notification/IconSet (2).png"
import NotifIcon4 from "../assets/icons/notification/IconSet (3).png"
import ActivityIcon1 from "../assets/icons/activity/IconSet.png"
import ActivityIcon2 from "../assets/icons/activity/IconSet (1).png"
import ActivityIcon3 from "../assets/icons/activity/IconSet (2).png"
import ActivityIcon4 from "../assets/icons/activity/IconSet (3).png"
import Male11 from "../assets/icons/activity/Male11.png"
import ContactIcon1 from "../assets/icons/contacts/IconSet (4).png"
import ContactIcon2 from "../assets/icons/contacts/IconSet (5).png"
import ContactIcon3 from "../assets/icons/contacts/IconSet (6).png"
import ContactIcon4 from "../assets/icons/contacts/IconSet (7).png"
import ContactIcon5 from "../assets/icons/contacts/IconSet (8).png"
import ContactIcon6 from "../assets/icons/contacts/IconSet (9).png"

const NOTIFICATIONS = [
  {
    icon: NotifIcon1,
    text: "You have a bug that needs...",
    time: "Just now",
    bgColor: "#e0f7fa",
  },
  {
    icon: NotifIcon2,
    text: "New user registered",
    time: "59 minutes ago",
    bgColor: "#f3f4f6",
  },
  {
    icon: NotifIcon3,
    text: "You have a bug that needs...",
    time: "12 hours ago",
    bgColor: "#e0f7fa",
  },
  {
    icon: NotifIcon4,
    text: "Andi Lane subscribed to you",
    time: "Today, 11:59 AM",
    bgColor: "#f3f4f6",
  },
]

const ACTIVITIES = [
  {
    avatar: ActivityIcon1,
    text: "You have a bug that needs...",
    time: "Just now",
  },
  {
    avatar: ActivityIcon2,
    text: "Released a new version",
    time: "59 minutes ago",
  },
  {
    avatar: ActivityIcon3,
    text: "Submitted a bug",
    time: "12 hours ago",
  },
  {
    avatar: ActivityIcon4,
    text: "Modified A data in Page X",
    time: "Today, 11:59 AM",
  },
  {
    avatar: Male11,
    text: "Deleted a page in Project X",
    time: "Feb 2, 2023",
  },
]

const CONTACTS = [
  { name: "Natali Craig", avatar: ContactIcon1 },
  { name: "Drew Cano", avatar: ContactIcon2 },
  { name: "Orlando Diggs", avatar: ContactIcon3 },
  { name: "Andi Lane", avatar: ContactIcon4 },
  { name: "Kate Morrison", avatar: ContactIcon5 },
  { name: "Koray Okumus", avatar: ContactIcon6 },
]

const commonTextStyle = {
  fontWeight: 400,
  color: "text.primary",
  mb: 0.5,
  lineHeight: 1.4,
}

const timeTextStyle = {
  color: "text.secondary",
  fontSize: "0.75rem",
}

const RightSidebar = ({ open, onClose }) => {
  const muiTheme = useMuiTheme()
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"))
  const [notifications, setNotifications] = useState(NOTIFICATIONS.slice(0, 3))
  const [activities, setActivities] = useState(ACTIVITIES.slice(0, 3))
  const [contacts, setContacts] = useState(CONTACTS.slice(0, 4))

  const addNotification = (newNotification) => {
    setNotifications((prev) => [newNotification, ...prev.slice(0, 2)])
  }

  const removeNotification = (index) => {
    setNotifications((prev) => prev.filter((_, i) => i !== index))
  }

  const addRandomNotification = () => {
    const randomNotifs = [
      {
        text: "New message received",
        time: "Just now",
        bgColor: "#e0f7fa",
        icon: NotifIcon1,
      },
      {
        text: "System update available",
        time: "2 minutes ago",
        bgColor: "#f3f4f6",
        icon: NotifIcon2,
      },
      {
        text: "Task completed successfully",
        time: "5 minutes ago",
        bgColor: "#e0f7fa",
        icon: NotifIcon3,
      },
      {
        text: "New user joined",
        time: "10 minutes ago",
        bgColor: "#f3f4f6",
        icon: NotifIcon4,
      },
    ]
    const randomNotif =
      randomNotifs[Math.floor(Math.random() * randomNotifs.length)]
    addNotification(randomNotif)
  }

  const sidebarContent = (
    <Box
      sx={{
        width: { xs: 280, sm: 320 },
        height: "100vh",
        backgroundColor: "background.paper",
        borderLeft: isMobile ? "none" : "1px solid",
        borderColor: "divider",
        p: 3,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, color: "text.primary", mb: 1 }}
        >
          Notifications
        </Typography>
        <IconButton
          size="small"
          onClick={addRandomNotification}
          sx={{
            color: "text.secondary",
            "&:hover": { color: "text.primary" },
          }}
        >
          <Add fontSize="small" />
        </IconButton>
      </Box>

      <List sx={{ p: 0, mb: 0, flex: 1, overflow: "hidden" }}>
        {notifications.map((notification, index) => (
          <ListItem key={index} sx={{ p: 0, mb: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                width: "100%",
              }}
            >
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 1.5,
                  backgroundColor: notification.bgColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <img
                  src={notification.icon}
                  alt="notification"
                  style={{ width: 16, height: 16 }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={commonTextStyle}>
                  {notification.text}
                </Typography>
                <Typography variant="caption" sx={timeTextStyle}>
                  {notification.time}
                </Typography>
              </Box>
              <Box
                sx={{
                  cursor: "pointer",
                  color: "text.secondary",
                  "&:hover": { color: "text.primary" },
                  fontSize: "0.75rem",
                  ml: 1,
                }}
                onClick={() => removeNotification(index)}
              >
                ×
              </Box>
            </Box>
          </ListItem>
        ))}
      </List>

      <Typography
        variant="h6"
        sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
      >
        Activities
      </Typography>

      <List sx={{ p: 0, mb: 2 }}>
        {activities.map((activity, index) => (
          <ListItem key={index} sx={{ p: 0, mb: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                width: "100%",
              }}
            >
              <Avatar
                src={activity.avatar}
                sx={{
                  width: 32,
                  height: 32,
                }}
              />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={commonTextStyle}>
                  {activity.text}
                </Typography>
                <Typography variant="caption" sx={timeTextStyle}>
                  {activity.time}
                </Typography>
              </Box>
            </Box>
          </ListItem>
        ))}
      </List>

      <Typography
        variant="h6"
        sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
      >
        Contacts
      </Typography>

      <List sx={{ p: 0 }}>
        {contacts.map((contact, index) => (
          <ListItem key={index} sx={{ p: 0, mb: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                width: "100%",
              }}
            >
              <Avatar
                src={contact.avatar}
                sx={{
                  width: 32,
                  height: 32,
                }}
              />
              <Typography
                variant="body2"
                sx={{ fontWeight: 400, color: "text.primary" }}
              >
                {contact.name}
              </Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  )

  if (isMobile) {
    return (
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        sx={{
          "& .MuiDrawer-paper": {
            width: 280,
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    )
  }

  return sidebarContent
}

export default RightSidebar
