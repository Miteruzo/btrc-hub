import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import { API_BASE_URL } from '../config'
import TagSearch from './TagSearch'

type Tag = { id:    number
             name:  string }
type TagByCategory = { [key: string]: Tag[] }
type OriginalTag = { id: number
                     name: string
                     category: string }

const tagNameMap: { [key: string]: string } = {
    general:    '一般',
    deerjikist: 'ニジラー',
    nico:       'ニコニコタグ' }

const TagSidebar: React.FC = () => {
  const { postId } = useParams<{ postId?: number }> ()
  const [tags, setTags] = useState<TagByCategory> ({ })

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await axios.get (`${API_BASE_URL}/tags`
            + (postId ? `?post=${ postId }` : ''))
        const tagsTmp: TagByCategory = { }
        for (const tag of response.data)
          {
            if (!(tag.category in tagsTmp))
              tagsTmp[tag.category] = []
            tagsTmp[tag.category].push ({ id: tag.id, name: tag.name })
          }
        setTags (tagsTmp)
      } catch (error) {
        console.error('Failed to fetch tags:', error)
      }
    }

    fetchTags()
  }, [postId])

  return (
      <div className="w-64 bg-gray-100 p-4 border-r border-gray-200 h-full">
        <TagSearch />
        {['general', 'deerjikist', 'nico'].map (cat => (cat in tags) ? (
            <>
              <h2>{tagNameMap[cat]}</h2>
              <ul>
                {tags[cat].map (tag => (
                    <li key={tag.id} className="mb-2">
                      <Link
                        to={`/posts?${ (new URLSearchParams ({ tags: tag.name })).toString () }`}
                        className="text-blue-600 hover:underline"
                      >
                        {tag.name}
                      </Link>
                    </li>
                    ))}
              </ul>
            </>
            ) : <></>)}
      </div>
      )
}

export default TagSidebar
