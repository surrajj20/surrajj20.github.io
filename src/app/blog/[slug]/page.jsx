import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { formatDate, localPosts } from "@/data/posts";

export const dynamicParams = false;

export const generateStaticParams = () => localPosts.map(({ slug }) => ({ slug }));

const getPost = async (params) => {
  const { slug } = await params;
  return localPosts.find((post) => post.slug === slug);
};

export async function generateMetadata({ params }) {
  const post = await getPost(params);
  return { title: post.title, description: post.excerpt };
}

const blocks = {
  p: ({ text }) => <p>{text}</p>,
  h2: ({ text }) => <h2>{text}</h2>,
  quote: ({ text }) => <blockquote>{text}</blockquote>,
  strong: ({ text }) => (
    <p>
      <strong>{text}</strong>
    </p>
  ),
};

export default async function PostPage({ params }) {
  const post = await getPost(params);
  return (
    <article className="section page-section">
      <div className="container post">
        <PageHeader eyebrow={post.category} title={post.title}>
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
        </PageHeader>
        <Image className="post-image" src={post.image} alt="" />
        <div className="post-body">
          {post.body.map((block) => {
            const Block = blocks[block.type];
            return <Block key={block.text} text={block.text} />;
          })}
        </div>
      </div>
    </article>
  );
}
