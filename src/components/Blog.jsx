import Image from "next/image";
import Link from "next/link";
import { formatDate, posts } from "@/data/posts";
import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";

export default function Blog() {
  return (
    <section id="blog" className="section" aria-labelledby="blog-title">
      <div className="container">
        <SectionHeading id="blog-title" eyebrow="Writing" title="My Recent Writeups" />
        <div className="blog-grid">
          {posts.map((post, index) => {
            const Anchor = post.externalUrl ? ExternalLink : Link;
            return (
              <div key={post.slug} data-reveal style={{ "--reveal-index": index }}>
                <Anchor
                  className="blog-card card"
                  href={post.externalUrl ?? `/blog/${post.slug}`}
                  data-glow=""
                  data-tilt=""
                >
                  <span className="blog-cover">
                    <Image src={post.image} alt="" />
                  </span>
                  <span className="blog-card-body">
                    <span className="kicker">{post.category}</span>
                    <h3 className="blog-title">{post.title}</h3>
                    <span className="blog-excerpt">{post.excerpt}</span>
                    <span className="blog-meta">
                      <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
                    </span>
                    <span className="blog-read">
                      {post.externalUrl ? "Read on Quora" : "Read article"}
                      <span className="blog-go" aria-hidden="true">→</span>
                    </span>
                  </span>
                </Anchor>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
