export declare abstract class BaseEntity {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}
export interface TranslatedText {
    uz: string;
    ru?: string;
    en?: string;
    kaa?: string;
    ar?: string;
    zh?: string;
    ko?: string;
    tr?: string;
    [key: string]: string | undefined;
}
export declare function resolveTranslation(text: TranslatedText | null | undefined, lang: string): string;
