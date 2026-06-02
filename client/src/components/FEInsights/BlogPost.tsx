import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { client } from "../../sanity/client";
import { PortableText } from "@portabletext/react";

type Post = {
  _id: string;
  title: string;
  slug?: { current?: string };
  body?: any[];
  _createdAt?: string;
};

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    (client as any)
      .fetch(
        `*[_type == "post" && slug.current == $slug]{_id,title,body,_createdAt}[0]`,
        { slug },
      )
      .then((data: Post) => {
        setPost(data || null);
      })
      .catch((err: any) => {
        console.error(err);
        setPost(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="p-8">Loading…</div>;
  if (!post)
    return (
      <div className="p-8">
        Post not found. <Link to="/">Go home</Link>
      </div>
    );

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-8 pt-20">
      <div className="mb-6">
        <Link to="/" className="text-sm text-gray-500 underline">
          ← Back
        </Link>
      </div>
      <div className="max-w-4xl mx-auto">
        <article className="w-full">
          <h1 className="text-3xl font-pp text-dark-teal mb-2">{post.title}</h1>
          {post._createdAt && (
            <div className="text-xs text-gray-500 mb-4">
              {new Date(post._createdAt).toLocaleDateString()}
            </div>
          )}

          <div className="prose prose-lg dark:prose-dark">
            <PortableText
              value={post.body}
              components={{
                block: {
                  h1: ({ children }) => (
                    <h1 className="text-2xl mt-6 mb-2">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-xl mt-6 mb-2">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-lg mt-5 mb-2">{children}</h3>
                  ),
                  normal: ({ children }) => <p className="mb-4">{children}</p>,
                  blockquote: ({ children }) => (
                    <blockquote className="pl-4 border-l-4 italic text-gray-700 my-4">
                      {children}
                    </blockquote>
                  ),
                },
                list: {
                  bullet: ({ children }) => (
                    <ul className="list-disc ml-6 mb-4">{children}</ul>
                  ),
                  number: ({ children }) => (
                    <ol className="list-decimal ml-6 mb-4">{children}</ol>
                  ),
                },
                marks: {
                  strong: ({ children }) => (
                    <strong className="font-semibold">{children}</strong>
                  ),
                  em: ({ children }) => <em className="italic">{children}</em>,
                  code: ({ children }) => (
                    <code className="bg-gray-100 rounded px-1 py-0.5">
                      {children}
                    </code>
                  ),
                  link: ({ children, value }) => {
                    const href = value?.href || value?.slug?.current || "#";
                    const isExternal =
                      typeof href === "string" && /^(https?:)?\/\//.test(href);
                    return (
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer noopener" : undefined}
                        className="text-dark-teal underline"
                      >
                        {children}
                      </a>
                    );
                  },
                },
                types: {
                  image: ({ value }) => {
                    const url = value?.asset?._ref ? undefined : value?.url; // let Sanity image handling remain if used
                    return (
                      <figure className="my-6">
                        <img
                          src={url || ""}
                          alt={value?.alt || ""}
                          className="w-full rounded"
                        />
                        {value?.caption && (
                          <figcaption className="text-sm text-gray-500 mt-2">
                            {value.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  },
                  code: ({ value }: any) => {
                    const code = value?.code || value?.code?.code || "";
                    const language =
                      value?.language ||
                      value?.lang ||
                      value?.code?.language ||
                      "";
                    return (
                      <div className="my-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase">
                            {language || "code"}
                          </span>
                          <button
                            onClick={() => {
                              try {
                                navigator.clipboard.writeText(code);
                              } catch (e) {
                                /* ignore */
                              }
                            }}
                            className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-gray-700"
                          >
                            Copy
                          </button>
                        </div>
                        <pre className="bg-gray-900 text-gray-100 rounded-md overflow-auto text-sm p-4">
                          <code>{code}</code>
                        </pre>
                      </div>
                    );
                  },
                },
              }}
            />
          </div>
        </article>
      </div>
    </section>
  );
};

export default BlogPost;
