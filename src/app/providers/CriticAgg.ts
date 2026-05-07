import { Provider, RefreshFrequency } from "../models/Provider";
import { Movie } from "../models/Moive";
import { parseCSV } from "../utils/parseCSV";
import { CriticAgg } from "../models/CriticAgg";

export class CriticAggProvider implements Provider {
    name = "CriticAgg";
    refreshFrequency: RefreshFrequency = "weekly";
    constructor(private readonly csvParser: typeof parseCSV = parseCSV) { }

    async load(): Promise<Movie[]> {
        const rows = await this.csvParser<CriticAgg>("provider1.csv");

        return rows.map(row => ({
            title: row.movie_title,
            year: Number(row.release_year),
            criticScore: Number(row.critic_score_percentage),
            topCriticScore: Number(row.top_critic_score),
            criticReviewCount: Number(row.total_critic_reviews_counted)
        }));
    }
}
