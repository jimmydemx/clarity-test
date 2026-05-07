import { Movie } from "./Moive";

export interface Provider {

    load(): Promise<Movie[]>;


}