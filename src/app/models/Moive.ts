export interface Movie {
    title: string;
    year: number;

    criticScore?: number;
    topCriticScore?: number;
    criticReviewCount?: number;

    audienceScore?: number;
    audienceRatingsCount?: number;

    domesticBoxOffice?: number;
    internationalBoxOffice?: number;

    productionBudget?: number;
    marketingSpend?: number;
}