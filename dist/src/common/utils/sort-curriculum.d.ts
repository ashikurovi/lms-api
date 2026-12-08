interface OrderableItem {
    order?: number | null;
    created_at?: Date | string | null;
}
export declare function sortByOrderAsc<T extends OrderableItem>(items?: T[] | null): T[];
export declare function sortCourseCurriculum<T extends {
    modules?: Array<OrderableItem & {
        lessons?: OrderableItem[];
    }>;
}>(course?: T | null): void;
export {};
