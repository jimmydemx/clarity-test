import { Movie } from "./Moive";

export type RefreshFrequency =
    | "weekly"
    | "biweekly"
    | "monthly";

export interface Provider {
    name: string;
    refreshFrequency: RefreshFrequency;

    load(): Promise<Movie[]>;


}