import React from 'react'

type Props = { children: React.ReactNode }


export default ({ children }: Props) => (
    <h3 className="my-2">
      {children}
    </h3>)
