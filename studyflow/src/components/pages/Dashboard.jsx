import React from 'react';
import { DashboardHeader } from './DashBoardItems/DashboardHeader';
import { SummaryCards } from './DashBoardItems/SummaryCards';
import { StudyChart } from './DashBoardItems/StudyChart';
import { WeeklyGoals } from './DashBoardItems/WeeklyGoals';



export const Dashboard = () => {
    return (
    <section>
        <DashboardHeader/>
        <SummaryCards/>

        <section className='grid grid-cols-[70%_auto] gap-5 mt-10'>
          <StudyChart/>
          <WeeklyGoals/>
        </section>
    </section>
  )
}
