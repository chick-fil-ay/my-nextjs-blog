import { getPostBySlug } from "@/lib/posts";

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);

  return (
    <main className="max-w-2xl mx-auto py-20 px-6">
      <h1 className="text-3xl font-semibold mb-4">
        {post.title}
      </h1>
      <p className="text-gray-500 mb-10">
        {post.date}
      </p>
      <div
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        className="prose"
      />
    </main>
  );
}