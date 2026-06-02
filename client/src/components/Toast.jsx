import { useState, useEffect } from 'react'
import './Toast.css'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">
        {type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info'}
      </span>
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>Close</button>
    </div>
  )
}