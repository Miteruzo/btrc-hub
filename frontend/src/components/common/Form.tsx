import type { ReactNode } from 'react'

<<<<<<< Updated upstream
import type { FC } from 'react'

type Props = { children: React.ReactNode }
=======

type Props = { children: ReactNode }
>>>>>>> Stashed changes


export default (({ children }: Props) => (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      {children}
    </div>)) satisfies FC<Props>
