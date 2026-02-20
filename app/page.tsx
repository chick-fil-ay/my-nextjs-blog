import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="max-w-2xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-semibold mb-10">
        Andrea John
      </h1>

      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="text-xl hover:underline"
            >
              {post.title}
            </Link>
            <p className="text-gray-500 text-sm">
              {post.date}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}