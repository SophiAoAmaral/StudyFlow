import React from 'react';
import { DashboardHeader } from './DashBoardItems/DashboardHeader';
import { SummaryCards } from './DashBoardItems/SummaryCards';
import { StudyChart } from './DashBoardItems/StudyChart';
import { WeeklyGoals } from './DashBoardItems/WeeklyGoals';
import { UpcomingTasks } from './DashBoardItems/UpcomingTasks';
import { StudySession } from './DashBoardItems/StudySession';
import { TodayAgenda } from './DashBoardItems/TodayAgenda';



export const Dashboard = () => {
    return (
    <section>
        <DashboardHeader/>
        <SummaryCards/>

        <section className='grid md:grid-cols-[70%_auto] gap-5 mt-10'>
          <StudyChart/>
          <TodayAgenda/>

          <UpcomingTasks/>
          <StudySession/>
        </section>
    </section>
  )
}
