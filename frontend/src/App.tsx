import axios from 'axios'
import toCamel from 'camelcase-keys'
import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'

import TagDetailSidebar from '@/components/TagDetailSidebar'
import TagSidebar from '@/components/TagSidebar'
import TopNav from '@/components/TopNav'
import { Toaster } from '@/components/ui/toaster'
import { API_BASE_URL } from '@/config'
import NotFound from '@/pages/NotFound'
import PostDetailPage from '@/pages/posts/PostDetailPage'
import PostListPage from '@/pages/posts/PostListPage'
import PostNewPage from '@/pages/posts/PostNewPage'
import SettingPage from '@/pages/users/SettingPage'
import WikiDetailPage from '@/pages/wiki/WikiDetailPage'
import WikiDiffPage from '@/pages/wiki/WikiDiffPage'
import WikiEditPage from '@/pages/wiki/WikiEditPage'
import WikiHistoryPage from '@/pages/wiki/WikiHistoryPage'
import WikiNewPage from '@/pages/wiki/WikiNewPage'
import WikiSearchPage from '@/pages/wiki/WikiSearchPage'

import type { Post, Tag, User } from '@/types'


export default () => {
  const [user, setUser] = useState<User | null> (null)

  useEffect (() => {
    const createUser = () => (
        axios.post (`${ API_BASE_URL }/users`)
        .then (res => {
          if (res.data.code)
            {
              localStorage.setItem ('user_code', res.data.code)
              setUser (toCamel (res.data.user, { deep: true }))
            }
        }))

    const code = localStorage.getItem ('user_code')
    if (code)
      {
        void (axios.post (`${ API_BASE_URL }/users/verify`, { code })
              .then (res => {
                if (res.data.valid)
                  setUser (toCamel (res.data.user, { deep: true }))
                else
                  createUser ()
              }))
      }
    else
      createUser ()

    alert ('このサイトはまだ作りかけです!!!!\n出てけ!!!!!!!!!!!!!!!!!!!!')
  }, [])

  return (
      <>
        <Router>
          <div className="flex flex-col h-screen w-screen">
            <TopNav user={user} setUser={setUser} />
            <div className="flex flex-1">
              <Routes>
                <Route path="/" element={<Navigate to="/posts" replace />} />
                <Route path="/posts" element={<PostListPage />} />
                <Route path="/posts/new" element={<PostNewPage />} />
                <Route path="/posts/:id" element={<PostDetailPage user={user} />} />
                <Route path="/wiki" element={<WikiSearchPage />} />
                <Route path="/wiki/:title" element={<WikiDetailPage />} />
                <Route path="/wiki/new" element={<WikiNewPage />} />
                <Route path="/wiki/:id/edit" element={<WikiEditPage />} />
                <Route path="/wiki/:id/diff" element={<WikiDiffPage />} />
                <Route path="/wiki/changes" element={<WikiHistoryPage />} />
                <Route path="/users/settings" element={<SettingPage user={user} setUser={setUser} />} />
                <Route path="/settings" element={<Navigate to="/users/settings" replace />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
        </Router>
        <Toaster />
      </>)
}
