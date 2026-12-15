import React from 'react'
import { CircleAlert, CalendarClock, CalendarDays, BellOff} from "lucide-react";

export const NotificationDropdown = ({ notifications = [] }) => {
    const notificationStyles = {
        overdue: {
        icon: CircleAlert,
        color: "text-red-600",
        background: "bg-red-50"
        },
        today: {
        icon: CalendarClock,
        color: "text-amber-600",
        background: "bg-amber-50"
        },
        tomorrow: {
        icon: CalendarDays,
        color: "text-indigo-600",
        background: "bg-indigo-50"
        }
  };
 return (
  <div className="absolute md:-left-70 -left-17 md: right-0 top-full mt-3 w-80 max-w-[calc(100vw-2rem)] bg-white border border-gray-200 rounded-xl shadow-lg z-50">

    <div className="flex items-center justify-between  p-4 border-b border-gray-100">

      <h2 className="font-semibold text-gray-800">
        Notificações
      </h2>

      <span className="text-xs text-gray-500">
        {notifications.length} alertas
      </span>

    </div>

    <div className="max-h-80 overflow-y-auto">

      {notifications.length === 0 ? (

        <div className="flex flex-col items-center justify-center py-10 gap-3">

          <BellOff size={32} className="text-gray-300" />

          <p className="text-sm text-gray-500">
            Nenhuma notificação
          </p>

        </div>

      ) : (

        notifications.map((notification) => {

          const style = notificationStyles[notification.type];
          const Icon = style.icon;

          return (
            <div
              key={notification.id}
              className="flex items-start gap-3 p-4 border-b border-gray-100 hover:bg-gray-50 " >

              <div className={`p-2 rounded-lg
                ${style.background} ${style.color}`}>

                <Icon size={20} />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="text-sm font-medium text-gray-800">
                  {notification.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1 break-words">
                  {notification.description}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  {new Date(
                    notification.date + "T00:00:00"
                  ).toLocaleDateString("pt-BR")}
                </p>

              </div>

            </div>
          );
        })

      )}

    </div>

  </div>
);
}
