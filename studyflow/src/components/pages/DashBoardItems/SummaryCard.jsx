import React from 'react'

export const SummaryCard = ({title, value, description, icon:Icon, iconColor, iconBackground}) => {
  return (
    <div className='flex flex-col border border-black/10 md:w-100 p-5 gap-2 bg-white rounded-2xl shadow-2xs mt-5 md:mt-0'>
        <div className='flex items-center gap-2'>
            <div className={`${iconBackground} p-2 rounded-2xl`} >
                <Icon size={20} className={iconColor} />
            </div>
            <h3 className='font-semibold text-gray-500'>{title}</h3>
        </div>

        <p className='text-2xl font-bold '>{value}</p>
        <p className='text-sm text-gray-500'>{description}</p>
    </div>
  )
}
