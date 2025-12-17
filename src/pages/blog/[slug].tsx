import { useRouter } from "next/router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import Image from "next/image";
import { Post } from "../../../posts/primeiro-post";
import Avatar from "../../templates/components/avatar";
import { Markdown } from "@/components/markdown/markdown";
import { Button } from "@/components/ui/button";
import { useShare } from "@/hooks/use-Share";

export default function BlogPage() {
  const router = useRouter();
  const slug = router.query.slug as string;

  const postUrl = `https://site.set/blog/${slug}`;

  const { shareButtons } = useShare({
    url: postUrl,
  });

  return (
    <main className="text-gray-100 mt-32">
      <div className="cotainer space-y-12 px-4 md:px-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="text-action-sm">
                <Link href="/blog">Blog</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span className="text-blue-200 text-action-sm">{slug}</span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 lg:gap-12">
          <article className="bg-gray-600  rounded-lg overflow-hidden border-gray-400 border-[1px]">
            <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
              <Image
                src="/primeiro-post.png"
                alt="imagem de capa do post"
                fill
                className="object-cover"
              />
            </figure>
            <header className="p-4 md:p-6 lg:p-12 pb-0 mt-8 md:mt-12">
              <h1 className="mb-8 text-balance text-heading-lg md:text-heading-xl lg:text-heading-xl">
                {Post.find((t) => t.title)?.title}
              </h1>

              <Avatar.container>
                <Avatar.content>
                  <Image
                    className="flex flex-col"
                    src="/iconAnna.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                  <Avatar.title>
                    {Post.find((N) => N.author.name)?.author.name}{" "}
                  </Avatar.title>
                  <Avatar.Description>
                    {Post.find((d) => d.date)?.date}
                  </Avatar.Description>
                </Avatar.content>
              </Avatar.container>
            </header>

            <div className="prose prove-invert max-w-none px-4 mt-12 md:px-6 lg:px-12 ">
              <Markdown />
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-lg bg-gray-700 px-4 md:px-6">
              <h2 className="mb-4 text-heading-xs text-gray-100">
                Comparilhar
              </h2>
              <div className=" space-y-3">
                {shareButtons.map((provider) => (
                  <Button
                    key={provider.provider}
                    onClick={() => provider.action()}
                    variant="outline"
                    className="w-full justify-start gap-2"
                  >
                    {provider.icon}
                    {provider.name}
                  </Button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
