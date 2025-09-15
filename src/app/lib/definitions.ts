
export type EntityId = number;
export type DocumentId = string;
export type ISODateString = string;

export type PaginationStrapi = {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number
}


export interface Category {
    id: EntityId;
    documentId: DocumentId;
    name: string;
    slug: string;
    description: string;
    createdAt: ISODateString;
    updatedAt: ISODateString;
    publishedAt: ISODateString;
}

export interface Article {
    id: EntityId;
    documentId: DocumentId;
    title: string;
    description: string;
    slug: string;
    createdAt: ISODateString;
    updatedAt: ISODateString;
    publishedAt: ISODateString;
    content: never;
    category: Category | null;
    cover: UploadFile | null;
}

export type MediaFormats = Partial<Record<"thumbnail" | "small" | "medium" | "large", MediaVariant>>;

export interface MediaVariant {
    name: string;
    hash: string;
    ext: string;
    mime: string;
    path: string | null;
    width: number;
    height: number;
    size: number;
    sizeInBytes?: number;
    url: string;
}

export interface UploadFile {
    id: EntityId;
    documentId: DocumentId;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: MediaFormats;
    hash: string;
    ext: string;
    mime: string;
    size: number;       
    url: string;
    previewUrl: string | null;
    provider: string;     
    provider_metadata: unknown;
    createdAt: ISODateString;
    updatedAt: ISODateString;
    publishedAt: ISODateString;
}

export interface StrapiCollectionResponse<T> {
    data: T[];
    meta: { pagination: PaginationStrapi };
}

export interface StrapiSingleResponse<T> {
    data: T;
    meta?: Record<string, unknown>;
}

