import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoxOfficeMetricsProvider } from '../../providers/BoxOfficeMetrics';

describe('BoxOfficeMetricsProvider', () => {
    afterEach(() => {
        vi.clearAllMocks();
    });

    it('loads and merges box office metrics from all provider files', async () => {
        const csvParser = vi
            .fn()
            .mockResolvedValueOnce([
                {
                    film_name: 'Alien',
                    year_of_release: '1979',
                    box_office_gross_usd: '80931200'
                }
            ])
            .mockResolvedValueOnce([
                {
                    film_name: 'Alien',
                    year_of_release: '1979',
                    box_office_gross_usd: '104931801'
                }
            ])
            .mockResolvedValueOnce([
                {
                    film_name: 'Alien',
                    year_of_release: '1979',
                    production_budget_usd: '11000000',
                    marketing_spend_usd: '6000000'
                }
            ]);

        const provider = new BoxOfficeMetricsProvider(csvParser);

        await expect(provider.load()).resolves.toEqual([
            {
                title: 'Alien',
                year: 1979,
                domesticBoxOffice: 80931200,
                internationalBoxOffice: 104931801,
                productionBudget: 11000000,
                marketingSpend: 6000000
            }
        ]);

        expect(csvParser).toHaveBeenNthCalledWith(1, 'provider3_domestic.csv');
        expect(csvParser).toHaveBeenNthCalledWith(2, 'provider3_international.csv');
        expect(csvParser).toHaveBeenNthCalledWith(3, 'provider3_financials.csv');
    });
});