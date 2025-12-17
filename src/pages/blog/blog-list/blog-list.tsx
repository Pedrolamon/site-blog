import { Search } from "@/components/search/search";
import { useRouter } from "next/router";
import { PostCard } from "../../../templates/components/post-card/post-card";
import { PostGrid } from "../../../templates/components/post-grid-card/post-grid-card";
import { Post } from "../../../../posts/primeiro-post";

export default function BlogPage() {
  const router = useRouter();
  const query = router.query.q as string;
  const pageTitle = query
    ? `Resultados de busca para: "${query}" `
    : "Dicas e estratégias para impulsionar seu negócio";

  return (
    <div className="flex flex-col  py-24 flex-grow h-full">
      <header className="pb-14">
        <div className="container space-y-6 flex flex-col items-start justify-between md:flex-row md:items-end lg:items-end">
          <div className="flex flex-col gap-4 md:px-0">
            <span
              className="text-body-tag text-cyan-100 w-fit
           rounded-md text-center md:text-left py-2 p-2 bg-cyan-300"
            >
              BLOG
            </span>
            <h1 className="text-balance texte-start md:text-left text-heading-lg md:text-heading-xl text-gray-100 max-w-2xl">
              {pageTitle}
            </h1>
          </div>
          <Search />
        </div>
      </header>

      <PostGrid>
        {Post.map((posts) => (
          <PostCard
            title={posts.title}
            description={posts.description}
            date={posts.date}
            image={posts.image}
            slug={posts.slug}
            author={posts.author}
          />
        ))}
      </PostGrid>
    </div>
  );
}
