import React from 'react'

type Props = { children: React.ReactNode }


export default ({ children }: Props) => (
    <h1 className="text-2xl font-bold mb-2">
      {children}
    </h1>)
