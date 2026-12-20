import { Suspense } from 'react'
import Link from 'next/link'
import { getAllPosts, getFeaturedPosts } from '@/lib/sanity'
import { BlogCard } from '@/components/ui/BlogCard'
import { BlogSearch } from '@/components/BlogSearch'
import { Button } from '@/components/ui/button'
import Navbar from '@/components/helperComponents/Navbar'
import Footer from '@/components/helperComponents/Footer'

export const revalidate = 60

export default async function BlogPage() {
  const [allPosts, featuredPosts] = await Promise.all([
    getAllPosts().catch(() => []),
    getFeaturedPosts().catch(() => []),
  ])

  const featuredPostIds = new Set(featuredPosts.map((post) => post._id))
  const regularPosts = allPosts.filter((post) => !featuredPostIds.has(post._id))

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Static Ambient Background Elements */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            style={{ top: '10%', left: '10%' }}
          />
          <div
            className="absolute w-80 h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
            style={{ top: '60%', right: '10%' }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-24">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              Blog
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Exploring technology, development, and everything in between
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            <Suspense fallback={null}>
              <BlogSearch />
            </Suspense>
          </div>

          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-white">
                <span className="h-2 w-2 bg-purple-400 rounded-full"></span>
                Featured Posts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.map((post) => (
                  <BlogCard key={post._id} post={post} featured={true} />
                ))}
              </div>
            </section>
          )}

          {/* All Posts */}
          <section>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-white">
              <span className="h-2 w-2 bg-blue-400 rounded-full"></span>
              All Posts
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>

            {regularPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No posts found.</p>
              </div>
            )}
          </section>

          {/* Write Post Button */}
          <div className="text-center mt-16">
            <Link href="/blog/write" prefetch={true}>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Write a Post
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
