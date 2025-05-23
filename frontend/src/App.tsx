import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import TagPage from './pages/TagPage'
import TopNav from './components/TopNav'
import TagSidebar from './components/TagSidebar'
import PostPage from './pages/PostPage'
import PostDetailPage from './pages/PostDetailPage'

const App = () => {
  return (
    <Router>
      <div className="flex flex-col h-screen w-screen">
        <TopNav />
        <div className="flex flex-1">
          <Routes>
            <Route path="/posts/:postId" element={<TagSidebar />} />
            <Route path="*" element={<TagSidebar />} />
          </Routes>
          <main className="flex-1 overflow-y-auto p-4">
            <Routes>
              <Route path="/" element={<PostPage />} />
              <Route path="/posts" element={<PostPage />} />
              <Route path="/posts/:id" element={<PostDetailPage />} />
              <Route path="/tags/:tag" element={<TagPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
