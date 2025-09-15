import Image from "next/image";
import { getArticles } from "../lib/actions";
import { mediaUrl } from "../lib/helpers";
import Link from "next/link";
import { Article } from "../lib/definitions";
import Pagination from "@/components/ui/pagination";

export default async function Blog({
    searchParams,
}: {
    searchParams?: { [key: string]: string | string[] | undefined };
}) {
    const params = await searchParams;
    const page = isNaN(Number(params?.page)) ? 1 : Number(params?.page);
    const pageSize = isNaN(Number(params?.pageSize)) ? 1 : Number(params?.pageSize);

    const articles = await getArticles(page, pageSize);
    console.log(articles);
    const { curPage = 1, pageCount = 1 } = articles?.meta?.pagination ?? {};

    return (
        <section className="h-dvh bg-black px-[10%] pt-[5%] flex flex-col">
            <h1 className="text-white text-3xl pb-4">Blog</h1>
            {
                articles?.errors ? (
                    <h1 className="text-white">Error cargando blog...</h1>
                ) : !articles?.data ? (
                    <h1 className="text-white">No hay artículos disponibles</h1>
                ) : (
            <section className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {articles.data.map((item: Article) => {

                    const img = item?.cover?.url || null;

                    return (
                        <article key={item.id} className="bg-white border border-solid border-[#eee] rounded-2xl overflow-hidden h-[300px]">
                            <Link href={`/blog/${item.documentId}`} className="block h-full">
                                {img && (
                                    <Image
                                        className="w-full h-[150px] aspect-video object-cover block"
                                        src={mediaUrl(img)}
                                        alt={item?.cover?.alternativeText || item?.title}
                                        width={640}
                                        height={360}
                                        priority={false}
                                    />
                                )}

                                <div className="flex justify-between items-center gap-2 text-[#6b7280] px-[10px] pt-2">
                                    {item?.category?.name && (
                                        <span className="bg-[#f3f4f6] text-[#374151] px-4 font-semibold rounded-full ">{item?.category?.name}</span>
                                    )}
                                    <time dateTime={item?.publishedAt}>
                                        {new Date(item?.publishedAt).toLocaleDateString()}
                                    </time>
                                </div>
                                <div className="px-[10px] pt-2">
                                    <h2 className="">{item?.title}</h2>

                                    <p className="content-clamp">{item?.description}</p>
                                </div>
                            </Link>
                        </article>
                    );
                })}
            </section> )
            }

            {
                !articles.errors && <Pagination page={curPage} pageCount={pageCount} />
            }

        </section>
    );
}
