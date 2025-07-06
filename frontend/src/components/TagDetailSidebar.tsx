import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import TagSearch from '@/components/TagSearch'
import SubsectionTitle from '@/components/common/SubsectionTitle'
import SidebarComponent from '@/components/layout/SidebarComponent'
import { API_BASE_URL } from '@/config'
import { CATEGORIES } from '@/consts'

import type { Category, Post, Tag } from '@/types'

type TagByCategory = { [key: Category]: Tag[] }

type Props = { post: Post | null }


export default ({ post }: Props) => {
  const [tags, setTags] = useState<TagByCategory> ({ })

  const categoryNames: { [key: Category]: string } = {
      general:    '一般',
      deerjikist: 'ニジラー',
      nico:       'ニコニコタグ' }

  useEffect (() => {
    if (!(post))
      return

    const fetchTags = () => {
      const tagsTmp: TagByCategory = { }
      for (const tag of post.tags)
        {
          if (!(tag.category in tagsTmp))
            tagsTmp[tag.category] = []
          tagsTmp[tag.category].push (tag)
        }
      for (const cat of Object.keys (tagsTmp))
        tagsTmp[cat].sort ((tagA, tagB) => tagA.name < tagB.name ? -1 : 1)
      setTags (tagsTmp)
    }

    fetchTags ()
  }, [post])

  return (
      <SidebarComponent>
        <TagSearch />
        {CATEGORIES.map ((cat: Category) => cat in tags && (
            <div className="my-3" key={cat}>
              <SubsectionTitle>{categoryNames[cat]}</SubsectionTitle>
              <ul>
                {tags[cat].map (tag => (
                    <li key={tag.id} className="mb-1">
                      <Link to={`/posts?${ (new URLSearchParams ({ tags: tag.name })).toString () }`}>
                        {tag.name}
                      </Link>
                    </li>))}
              </ul>
            </div>))}
      </SidebarComponent>)
}
