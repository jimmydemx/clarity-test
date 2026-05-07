import { Movie } from "./Moive";

export interface Merger {
    merge(data: Movie[][]): Movie[];
}