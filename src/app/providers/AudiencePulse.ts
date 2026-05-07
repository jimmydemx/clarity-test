
import { Movie } from "../models/Moive";
import { Provider } from "../models/Provider";

export class AudiencePulseProvider implements Provider {
    async load(): Promise<Movie[]> {
        let fs: any
        const data = JSON.parse(fs.readFileSync("provider2.json", "utf-8"));

        return data.map((item: any) => ({
            title: item.title,
            year: Number(item.year),
            audienceScore: item.audience_average_score,
            audienceRatingsCount: item.total_audience_ratings,
            domesticBoxOffice: item.domestic_box_office_gross
        }));
    }
}