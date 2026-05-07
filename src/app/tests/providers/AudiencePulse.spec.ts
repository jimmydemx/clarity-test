import { afterEach, describe, expect, it, vi } from 'vitest';

import { AudiencePulseProvider } from '../../providers/AudiencePulse';

describe('AudiencePulseProvider', () => {
    afterEach(() => {
        vi.clearAllMocks();
    });

    it('loads and maps audience pulse rows into movies', async () => {
        const jsonReader = vi.fn().mockResolvedValue([
            {
                title: 'Alien',
                year: '1979',
                audience_average_score: 94,
                total_audience_ratings: 120000,
                domestic_box_office_gross: 80931200
            }
        ]);

        const provider = new AudiencePulseProvider(jsonReader);

        await expect(provider.load()).resolves.toEqual([
            {
                title: 'Alien',
                year: 1979,
                audienceScore: 94,
                audienceRatingsCount: 120000,
                domesticBoxOffice: 80931200
            }
        ]);

        expect(jsonReader).toHaveBeenCalledWith('provider2.json');
    });
});