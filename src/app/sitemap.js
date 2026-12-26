import { localPosts } from "@/data/posts";
import { SITE_URL } from "@/data/profile";

export const dynamic = "force-static";

export default function sitemap() {
  const paths = [
    "/",
    "/projects",
    "/android",
    "/competitive-programming",
    ...localPosts.map((post) => `/blog/${post.slug}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
