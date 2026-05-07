import { Merger } from "../models/Merger";
import { Movie } from "../models/Moive";

export class DefaultMovieMerger implements Merger {
    merge(data: Movie[][]): Movie[] {
        const map = new Map<string, Movie>();

        const key = (title: string, year: number) => `${title}_${year}`;

        data.flat().forEach(partial => {
            const k = key(partial.title!, partial.year!);

            const existing = map.get(k) || {
                title: partial.title!,
                year: partial.year!
            };

            map.set(k, {
                ...existing,
                ...partial
            });
        });

        return Array.from(map.values());
    }
}
