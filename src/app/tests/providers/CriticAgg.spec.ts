import { CriticAggProvider } from '../../providers/CriticAgg';
import { afterEach, describe, expect, it, vi } from 'vitest';

describe('CriticAggProvider', () => {
    afterEach(() => {
        vi.clearAllMocks();
    });

    it('loads and maps critic aggregate rows into movies', async () => {
        const csvParser = vi.fn().mockResolvedValue([
            {
                movie_title: 'Alien',
                release_year: '1979',
                critic_score_percentage: '98',
                top_critic_score: '100',
                total_critic_reviews_counted: '146'
            }
        ]);

        const provider = new CriticAggProvider(csvParser);

        await expect(provider.load()).resolves.toEqual([
            {
                title: 'Alien',
                year: 1979,
                criticScore: 98,
                topCriticScore: 100,
                criticReviewCount: 146
            }
        ]);

        expect(csvParser).toHaveBeenCalledWith('provider1.csv');
    });
});