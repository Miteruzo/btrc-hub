import React from 'react'

import type { FC } from 'react'

type Props = { children: React.ReactNode }


export default (({ children }: Props) => (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      {children}
    </div>)) satisfies FC<Props>
