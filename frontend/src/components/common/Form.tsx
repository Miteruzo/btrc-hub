import type { FC, ReactNode } from 'react'

type Props = { children: ReactNode }


export default (({ children }: Props) => (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      {children}
    </div>)) satisfies FC<Props>
