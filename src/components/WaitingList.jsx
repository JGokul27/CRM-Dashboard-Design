import React from 'react'
import { IoCheckmark } from 'react-icons/io5'

const WaitingList = () => {
  return (
    <div className='waitingList px-6'>
        <div className='grid grid-cols-[1fr_1fr_2fr] gap-4 h-60'>
            {/* Orders card */}
            <div className="relative bg-white p-6 rounded-3xl border border-gray-100 flex flex-col justify-between">
                <div className='w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center'>
                    <IoCheckmark className='text-lg text-gray-800' />
                </div>
            </div>

        </div>
    </div>
  )
}

export default WaitingList