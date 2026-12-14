import { getTasks } from "./taskServices";

export const  getNotifications = async () =>{
    const tasks = await getTasks();
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const todayKey = today.toLocaleDateString("sv-SE");
    const tomorrowKey = tomorrow.toLocaleDateString("sv-SE");
    const notifications = [];
    tasks.forEach((task) => {
        if (task.status === "completed" || !task.due_date) {
            return;
        }

        const dueDate = task.due_date.slice(0, 10);

        if (dueDate < todayKey) {
            notifications.push({
            id: task.id,
            type: "overdue",
            title: "Tarefa atrasada",
            description: task.title,
            date: dueDate
            });

        } else if (dueDate === todayKey) {
            notifications.push({
            id: task.id,
            type: "today",
            title: "Prazo de entrega hoje",
            description: task.title,
            date: dueDate
            });

        } else if (dueDate === tomorrowKey) {
            notifications.push({
            id: task.id,
            type: "tomorrow",
            title: "Prazo de entrega amanhã",
            description: task.title,
            date: dueDate
            });
        }

});

return notifications;
}