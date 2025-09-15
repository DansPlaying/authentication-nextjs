import { Article, PaginationStrapi, StrapiCollectionResponse } from "./definitions";
import { BlogById } from "./GraphQl";
import qs from "qs";

const endpoint =
    `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}/environments/${process.env.CONTENTFUL_ENV}`;


export async function fetchDataGraphQL(variables: object, query: string) {
    try {
        const res = await fetch(endpoint, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.CONTENTFUL_ACCESS_TOKEN!}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: query,
                variables: variables
            }),
            next: { revalidate: 300 }
        });

        return await res.json();

    } catch (err: unknown) {
        return {
            errors: [
                {
                    message: err instanceof Error ? err.message : 'Network error',
                    error: String(err)
                }
            ]
        };
    }
}

export async function getBlogs(
    query: string,
    variables: object,
) {
    return await fetchDataGraphQL(variables, query);
}

export async function getBlogById(id: string) {
    return await fetchDataGraphQL({ id: id, preview: false }, BlogById);

}

export async function getCategories(
    query: string,
    variables: object
) {
    return await fetchDataGraphQL(variables, query);
}


export async function fetchDataStrapi(path: string, params: Record<string, unknown> = {}, opts?: { revalidate?: number }) {
    try {
        const query = qs.stringify(params, { encodeValuesOnly: true });
        const url = `http://localhost:1337/api${path}${query ? `?${query}` : ""}`;

        const res = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${process.env.STRAPI_ACCESS_TOKE}`,
                Accept: "application/json",
            },
            next: { revalidate: opts?.revalidate ?? 300 },
        });
       
        if (!res.ok) {     
            let errorBody;
            
            try {
                errorBody = await res.json();
            } catch {
                errorBody = null;
            }

            return {
                errors: [
                    {
                        message: `Strapi request failed with status ${res.status}`,
                        error: errorBody ?? res.statusText,
                        status: res.status,
                    },
                ],
            };
        }

        return await res.json();

    } catch (err: unknown) {
        return {
            errors: [
                {
                    message: err instanceof Error ? err.message : "Network error",
                    error: String(err),
                },
            ],
        };
    }
}


export async function getArticles(currentPage: number = 1, pageSize: number = 12, filter?: Record<string, unknown>) {

    const data = await fetchDataStrapi(
        "/articles",
        {
            populate: ["category", "cover"],
            sort: ["publishedAt:desc"],
            pagination: { page: currentPage, pageSize: pageSize },
            ...(filter ? { filters: filter } : {}),
        },
        { revalidate: 300 }
    );

    console.log("DATA:", data);

    return data;
}