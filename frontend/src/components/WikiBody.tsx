import axios from 'axios'
import toCamel from 'camelcase-keys'
import { useEffect, useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Link } from 'react-router-dom'

import SectionTitle from '@/components/common/SectionTitle'
import SubsectionTitle from '@/components/common/SubsectionTitle'
import { API_BASE_URL } from '@/config'
import remarkWikiAutoLink from '@/lib/remark-wiki-autolink'

import type { Components } from 'react-markdown'

import type { WikiPage } from '@/types'

type Props = { title: string
	       body?: string }

const mdComponents = { h1:  ({ children }) => <SectionTitle>{children}</SectionTitle>,
		       h2:  ({ children }) => <SubsectionTitle>{children}</SubsectionTitle>,
		       ol:  ({ children }) => <ol className="list-decimal pl-6">{children}</ol>,
		       ul:  ({ children }) => <ul className="list-disc pl-6">{children}</ul>,
		       a:   (({ href, children }) => (
				['/', '.'].some (e => href?.startsWith (e))
			        ? <Link to={href!}>{children}</Link>
			        : (
				    <a href={href}
				       target="_blank"
				       rel="noopener noreferrer">
				      {children}
				    </a>))) } as const satisfies Components


export default ({ title, body }: Props) => {
  const [pageNames, setPageNames] = useState<string[]> ([])

  const remarkPlugins = useMemo (() => [remarkWikiAutoLink (pageNames)], [pageNames])

  useEffect (() => {
    if (!(body))
      return

    void (async () => {
      try
      {
	const res = await axios.get (`${ API_BASE_URL }/wiki`)
	const data: WikiPage[] = toCamel (res.data as any, { deep: true })
	setPageNames (data.map (page => page.title).sort ((a, b) => b.length - a.length))
      }
      catch
      {
	setPageNames ([])
      }
    }) ()
  }, [body])

  return (
      <ReactMarkdown components={mdComponents} remarkPlugins={remarkPlugins}>
	{body || `このページは存在しません。[新規作成してください](/wiki/new?title=${ encodeURIComponent (title) })。`}
      </ReactMarkdown>)
}
