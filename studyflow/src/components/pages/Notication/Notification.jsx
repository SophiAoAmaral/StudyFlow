import React from 'react'
import { useState, useEffect, useRef } from "react";
import { Bell } from "lucide-react";
import { getNotifications } from '../../../services/notificationService';
import { useNotifications } from './NotificationContext';
import { NotificationDropdown } from './NotificationDropdown';

export const Notification = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications } = useNotifications();
  const notificationRef = useRef(null);

  useEffect(() => {
  if (!isOpen) return;

  const handleClickOutside = (event) => {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setIsOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };

}, [isOpen]);



  return (
    <div className="relative" ref={notificationRef}>

      <button
        type="button"
        aria-label="Notificações"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white hover:bg-gray-50   cursor-pointer"
      >
        <Bell size={18} />
        {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1
                min-w-[18px] h-[18px] px-1 rounded-full
                bg-red-500 text-white text-[10px] font-bold
                flex items-center justify-center">

                {notifications.length > 99
                ? "99+"
                : notifications.length}

            </span>
        )}
      </button>

     {isOpen && (
        <NotificationDropdown notifications={notifications} />
    )}

    </div>
  );
};