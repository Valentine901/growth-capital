import React from 'react'

const SuccessMsgModal = ({message}) => {
  return (
    <div role="alert" className='mt-4 text-3xl text-green-600 bg-green-50 border border-green-200 rounded-lg p-3 w-full max-w-xs md:max-w-sm mx-auto'>
        <span className='text-green-500'>{message}</span>
    </div>
  )
}

export default SuccessMsgModal;