
import { Movie } from "../models/Moive";
import { AudiencePulse } from "../models/AudiencePulse";
import { Provider, RefreshFrequency } from "../models/Provider";

export class AudiencePulseProvider implements Provider {
    name = "AudiencePulse";
    refreshFrequency: RefreshFrequency = "biweekly";
    constructor(
        private readonly readFileSync: (path: string, encoding: string) => string
    ) { }

    async load(): Promise<Movie[]> {
        const data = JSON.parse(this.readFileSync("provider2.json", "utf-8")) as AudiencePulse[];

        return data.map((item: any) => ({
            title: item.title,
            year: Number(item.year),
            audienceScore: item.audience_average_score,
            audienceRatingsCount: item.total_audience_ratings,
            domesticBoxOffice: item.domestic_box_office_gross
        }));
    }
}