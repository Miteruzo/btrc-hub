import { visitParents } from 'unist-util-visit-parents'

import type { Parent, Root, RootContent, Text } from 'mdast'

const escapeForRegExp = (s: string) => s.replace (/[.*+?^${}()|[\]\\]/g, '\\$&')


export default (pageNames: string[], basePath = '/wiki'): ((tree: Root) => void) => {
  const names = ([...(new Set(pageNames))]
		 .filter (Boolean)
		 .sort ((a, b) => b.length - a.length))

  if (names.length === 0)
    {
      return () => {
	;
      }
    }

  const re = new RegExp (`(${ names.map (escapeForRegExp).join ('|') })`, 'g')

  return (tree: Root) => {
    visitParents (tree, 'text', (node: Text, ancestors: Parent[]) => {
      if (ancestors.some (ancestor => ['link',
				       'linkReference',
				       'image',
				       'imageReference',
				       'code',
				       'inlineCode'].includes (ancestor.type)))
	return

      const value = node.value
      re.lastIndex = 0
      let match: RegExpExecArray | null
      let last = 0
      const parts: RootContent[] = []

      while (match = re.exec (value))
	{
	  const start = match.index
	  const end = start + match[0].length
	  if (start > last)
	    parts.push ({ type: 'text', value: value.slice (last, start) })

	  const name = match[0]
	  parts.push ({
	      type: 'link',
	      url: `${ basePath }/${ encodeURIComponent (name) }`,
	      title: null,
	      children: [{ type: 'text', value: name }],
	      data: { hProperties: { 'data-wiki': '1' } } })
	  last = end
	}

      if (parts.length === 0)
	return

      if (last < value.length)
	parts.push ({ type: 'text', value: value.slice (last) })

      const parent: Parent = ancestors[ancestors.length - 1]
      const idx = parent.children.indexOf (node)
      parent.children.splice (idx, 1, ...parts)
    })
  }
}
