import NotifIcon1 from "../assets/icons/notifications/IconSet (1).png"
import NotifIcon2 from "../assets/icons/notifications/IconSet (2).png"
import NotifIcon3 from "../assets/icons/notifications/IconSet (3).png"

import ContactIcon1 from "../assets/icons/contacts/IconSet (4).png"
import ContactIcon2 from "../assets/icons/contacts/IconSet (5).png"
import ContactIcon3 from "../assets/icons/contacts/IconSet (6).png"
import ContactIcon4 from "../assets/icons/contacts/IconSet (7).png"
import ContactIcon5 from "../assets/icons/contacts/IconSet (8).png"
import ContactIcon6 from "../assets/icons/contacts/IconSet (9).png"

export const NOTIFICATIONS = [
  {
    text: "New message received",
    time: "Just now",
    bgColor: "#e0f7fa",
    icon: NotifIcon1,
  },
  {
    text: "Order status updated",
    time: "2 min ago",
    bgColor: "#f3e5f5",
    icon: NotifIcon2,
  },
  {
    text: "Payment processed",
    time: "5 min ago",
    bgColor: "#e8f5e8",
    icon: NotifIcon3,
  },
  {
    text: "New user registered",
    time: "10 min ago",
    bgColor: "#fff3e0",
    icon: NotifIcon1,
  },
  {
    text: "System maintenance scheduled",
    time: "1 hour ago",
    bgColor: "#fce4ec",
    icon: NotifIcon2,
  },
]

export const ACTIVITIES = [
  {
    text: "Natali Craig uploaded a new file",
    time: "2 min ago",
    avatar: ContactIcon1,
  },
  {
    text: "Kate Morrison commented on your post",
    time: "5 min ago",
    avatar: ContactIcon5,
  },
  {
    text: "Drew Cano shared a document",
    time: "10 min ago",
    avatar: ContactIcon2,
  },
  {
    text: "Orlando Diggs updated their profile",
    time: "1 hour ago",
    avatar: ContactIcon3,
  },
  {
    text: "Andi Lane joined the team",
    time: "2 hours ago",
    avatar: ContactIcon4,
  },
]

export const CONTACTS = [
  { name: "Natali Craig", avatar: ContactIcon1 },
  { name: "Kate Morrison", avatar: ContactIcon5 },
  { name: "Drew Cano", avatar: ContactIcon2 },
  { name: "Orlando Diggs", avatar: ContactIcon3 },
  { name: "Andi Lane", avatar: ContactIcon4 },
  { name: "Jane Smith", avatar: ContactIcon6 },
]
