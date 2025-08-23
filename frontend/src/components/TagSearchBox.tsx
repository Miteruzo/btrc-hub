import { cn } from '@/lib/utils'

import type { FC } from 'react'

import type { Tag } from '@/types'

type Props = { suggestions: Tag[]
	       activeIndex: number
	       onSelect:    (tag: Tag) => void }


export default (({ suggestions, activeIndex, onSelect }: Props) => {
  if (!(suggestions.length))
    return

  return (
      <ul className="absolute left-0 right-0 z-50 w-full
		     bg-gray-100 dark:bg-gray-800 border dark:border-gray-600
		     rounded shadow">
	{suggestions.map ((tag, i) => (
	    <li key={tag.id}
		className={cn ('px-3 py-2 cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-700', 
			       i === activeIndex && 'bg-gray-300 dark:bg-gray-700')}
		onMouseDown={() => onSelect (tag)}
	    >
	      {tag.name}
	      {<span className="ml-2 text-sm text-gray-400">{tag.postCount}</span>}
	    </li>))}
      </ul>)
}) satisfies FC<Props>
