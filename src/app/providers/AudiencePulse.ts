
import { Movie } from "../models/Moive";
import { AudiencePulse } from "../models/AudiencePulse";
import { Provider, RefreshFrequency } from "../models/Provider";

async function readJson<T>(path: string): Promise<T> {
    const response = await fetch(`/input/${path}`);

    if (!response.ok) {
        throw new Error(`Failed to read input file: ${path}`);
    }

    return response.json() as Promise<T>;
}

export class AudiencePulseProvider implements Provider {
    name = "AudiencePulse";
    refreshFrequency: RefreshFrequency = "biweekly";
    constructor(
        private readonly jsonReader: <T>(path: string) => Promise<T> = readJson
    ) { }

    async load(): Promise<Movie[]> {
        const data = await this.jsonReader<AudiencePulse[]>("provider2.json");

        return data.map(item => ({
            title: item.title,
            year: Number(item.year),
            audienceScore: item.audience_average_score,
            audienceRatingsCount: item.total_audience_ratings,
            domesticBoxOffice: item.domestic_box_office_gross
        }));
    }
}