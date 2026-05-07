import { Movie } from "../models/Moive";
import { BoxOfficeMetrics } from "../models/BoxOfficeMetrics";
import { Provider, RefreshFrequency } from "../models/Provider";
import { parseCSV } from "../utils/parseCSV";
export class BoxOfficeMetricsProvider implements Provider {
    name = "BoxOfficeMetrics";
    refreshFrequency: RefreshFrequency = "monthly";
    constructor(private readonly csvParser: typeof parseCSV = parseCSV) { }

    async load(): Promise<Movie[]> {
        const domestic = await this.csvParser<BoxOfficeMetrics>("provider3_domestic.csv");
        const international = await this.csvParser<BoxOfficeMetrics>("provider3_international.csv");
        const financials = await this.csvParser<BoxOfficeMetrics>("provider3_financials.csv");

        const map = new Map<string, Movie>();

        const key = (title: string, year: number) => `${title}_${year}`;

        domestic.forEach(row => {
            const k = key(row.film_name, row.year_of_release);
            map.set(k, {
                title: row.film_name,
                year: Number(row.year_of_release),
                domesticBoxOffice: Number(row.box_office_gross_usd)
            });
        });

        international.forEach(row => {
            const k = key(row.film_name, row.year_of_release);
            map.set(k, {
                ...map.get(k),
                title: row.film_name,
                year: Number(row.year_of_release),
                internationalBoxOffice: Number(row.box_office_gross_usd)
            });
        });

        financials.forEach(row => {
            const k = key(row.film_name, row.year_of_release);
            map.set(k, {
                ...map.get(k),
                title: row.film_name,
                year: Number(row.year_of_release),
                productionBudget: Number(row.production_budget_usd),
                marketingSpend: Number(row.marketing_spend_usd)
            });
        });

        return Array.from(map.values());
    }
}