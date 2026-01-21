/**
 * Example: Post List Component
 * Demonstrates how to use the mock data system
 */

import { Post } from '@/lib/types';

interface PostListProps {
    posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Bài viết về Cần Thơ</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                    <article
                        key={post.id}
                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                    >
                        {/* Post Image */}
                        {post.image && (
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-48 object-cover"
                            />
                        )}

                        {/* Post Content */}
                        <div className="p-6">
                            {/* Category & Featured Badge */}
                            <div className="flex items-center gap-2 mb-3">
                                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                    {post.category}
                                </span>
                                {post.featured && (
                                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
                                        ⭐ Nổi bật
                                    </span>
                                )}
                            </div>

                            {/* Title */}
                            <h2 className="text-xl font-bold mb-2 line-clamp-2">
                                {post.title}
                            </h2>

                            {/* Excerpt */}
                            <p className="text-gray-600 mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {/* Author & Date */}
                            <div className="flex items-center justify-between border-t pt-4">
                                <div className="flex items-center gap-2">
                                    {post.authorImage && (
                                        <img
                                            src={post.authorImage}
                                            alt={post.author}
                                            className="w-8 h-8 rounded-full"
                                        />
                                    )}
                                    <span className="text-sm text-gray-700">{post.author}</span>
                                </div>
                                <span className="text-sm text-gray-500">
                                    {new Date(post.publishedAt).toLocaleDateString('vi-VN')}
                                </span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Empty State */}
            {posts.length === 0 && (
                <div className="text-center py-16">
                    <p className="text-gray-500 text-lg">Chưa có bài viết nào</p>
                </div>
            )}
        </div>
    );
}
