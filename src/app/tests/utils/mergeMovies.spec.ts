import { describe, expect, it } from 'vitest';

import { mergeMovies } from '../../utils/mergeMovies';

describe('mergeMovies', () => {
    it('merges movie fragments that share the same title and year', () => {
        expect(mergeMovies([
            {
                title: 'Alien',
                year: 1979,
                criticScore: 98,
                criticReviewCount: 146
            },
            {
                title: 'Alien',
                year: 1979,
                audienceScore: 94,
                domesticBoxOffice: 80931200
            }
        ])).toEqual([
            {
                title: 'Alien',
                year: 1979,
                criticScore: 98,
                criticReviewCount: 146,
                audienceScore: 94,
                domesticBoxOffice: 80931200
            }
        ]);
    });

    it('keeps movies with different keys as separate records', () => {
        expect(mergeMovies([
            {
                title: 'Alien',
                year: 1979,
                criticScore: 98
            },
            {
                title: 'Aliens',
                year: 1986,
                criticScore: 94
            },
            {
                title: 'Alien',
                year: 2003,
                audienceScore: 12
            }
        ])).toEqual([
            {
                title: 'Alien',
                year: 1979,
                criticScore: 98
            },
            {
                title: 'Aliens',
                year: 1986,
                criticScore: 94
            },
            {
                title: 'Alien',
                year: 2003,
                audienceScore: 12
            }
        ]);
    });
});