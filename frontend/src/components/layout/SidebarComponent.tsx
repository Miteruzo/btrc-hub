import React from 'react'

type Props = { children: React.ReactNode }


export default ({ children }: Props) => (
    <div className="w-64 bg-gray-100 p-4 border-r border-gray-200 h-full">
      {children}
    </div>)
