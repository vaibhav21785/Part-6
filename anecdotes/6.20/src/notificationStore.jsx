import React, { createContext, useContext, useState } from 'react'

const NotificationContext = createContext({ notification: '', setNotification: () => {} })

let externalSetNotification = null

export const NotificationProvider = ({ children }) => {
  const [notification, setNotificationState] = useState('')

  const setNotification = (message) => {
    setNotificationState(message)
    setTimeout(() => {
      setNotificationState('')
    }, 5000)
  }

  // expose for non-react modules
  externalSetNotification = setNotification

  return (
    <NotificationContext.Provider value={{ notification, setNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotificationStore = () => useContext(NotificationContext)

export const setNotificationExternal = (message) => {
  if (externalSetNotification) externalSetNotification(message)
}

export default useNotificationStore
