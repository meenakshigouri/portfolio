import React, { useEffect, useState } from "react";
import { client } from "../../sanity/client";
import { portableTextToPlain } from "./utils";

type Post = {
  _id: string;
  title: string;
  slug?: { current?: string };
  body?: any[]; // Portable Text
  _createdAt?: string;
};

export const FEInsights: React.FC = () => {
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    (client as any)
      .fetch(`*[_type == "post"]{_id,title,slug,body,_createdAt}`)
      .then((data: Post[]) => {
        setPosts(data || []);
      })
      .catch((err: any) => {
        console.error(err);
        setPosts([]);
      });
  }, []);

  return (
    <section
      id="fe-insights"
      className="min-h-screen bg-light-white px-4 sm:px-6 lg:px-12 py-12"
    >
      <div className="max-w-4xl w-full space-y-4 text-center mx-auto">
        <h2 className="text-3xl sm:text-4xl font-pp italic text-dark-teal mb-2 text-center animate-slideIn">
          🛠️ FE Insights & Blog
        </h2>

        <p className="text-gray-600">
          Short write-ups about frontend techniques, patterns and learnings.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 mt-8">
          {(posts || []).map((p) => {
            const excerpt = portableTextToPlain(p.body).split("\n")[0] || "";
            const date = p._createdAt
              ? new Date(p._createdAt).toLocaleDateString()
              : "";
            const href = p.slug?.current ? `/blog/${p.slug.current}` : "#";

            return (
              <article
                key={p._id}
                className="bg-white/90 rounded-lg p-5 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-medium text-dark-teal">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{date}</span>
                  <a href={href} className="text-sm text-dark-teal underline">
                    Read
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FEInsights;
