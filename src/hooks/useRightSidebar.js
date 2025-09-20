import { useState, useCallback } from "react"
import { NOTIFICATIONS, ACTIVITIES, CONTACTS } from "../constants/rightSidebarData"

export const useRightSidebar = () => {
  const [notifications, setNotifications] = useState(NOTIFICATIONS.slice(0, 3))
  const [activities, setActivities] = useState(ACTIVITIES.slice(0, 3))
  const [contacts, setContacts] = useState(CONTACTS.slice(0, 4))

  const addNotification = useCallback((newNotification) => {
    setNotifications((prev) => [newNotification, ...prev.slice(0, 2)])
  }, [])

  const removeNotification = useCallback((index) => {
    setNotifications((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const addRandomNotification = useCallback(() => {
    const randomNotifs = [
      {
        text: "New message received",
        time: "Just now",
        bgColor: "#e0f7fa",
        icon: "📧",
      },
      {
        text: "Order status updated",
        time: "2 min ago",
        bgColor: "#f3e5f5",
        icon: "📦",
      },
      {
        text: "Payment processed",
        time: "5 min ago",
        bgColor: "#e8f5e8",
        icon: "💳",
      },
      {
        text: "New user registered",
        time: "10 min ago",
        bgColor: "#fff3e0",
        icon: "👤",
      },
    ]
    const randomNotif = randomNotifs[Math.floor(Math.random() * randomNotifs.length)]
    addNotification(randomNotif)
  }, [addNotification])

  return {
    notifications,
    activities,
    contacts,
    addNotification,
    removeNotification,
    addRandomNotification,
  }
}
