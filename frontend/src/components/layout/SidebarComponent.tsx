import React from 'react'

type Props = { children: React.ReactNode }


export default ({ children }: Props) => (
    <div className="p-4 w-full md:w-64 md:h-full">
      {children}
    </div>)
