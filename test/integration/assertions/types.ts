export interface BuildStats {
    children: {
        name: string;
        warnings: {message: string}[];
    }[];
}
