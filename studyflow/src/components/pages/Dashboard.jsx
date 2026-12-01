import React from 'react';
import { DashboardHeader } from './DashBoardItems/DashboardHeader';
import { SummaryCards } from './DashBoardItems/SummaryCards';



export const Dashboard = () => {
    return (
    <section>
        <DashboardHeader/>
        <SummaryCards/>
    </section>
  )
}
