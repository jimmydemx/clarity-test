import { Merger } from "../models/Merger";
import { Movie } from "../models/Moive";
import { Provider } from "../models/Provider";

export class Pipeline {
    constructor(
        private providers: Provider[],
        private merger: Merger
    ) { }

    async run(): Promise<Movie[]> {
        const extracted = await Promise.all(
            this.providers.map(p => p.load())
        );

        return this.merger.merge(extracted);
    }
}