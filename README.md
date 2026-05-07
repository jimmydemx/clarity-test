I used Angular here mostly as a very small UI layer, just enough to run the pipeline and inspect the merged result in the browser.

## Run The Project

1. Clone the repository.
2. Run `npm install`.
3. Run `ng serve`.
4. Open `http://localhost:4200/` in the browser.

## Project Overview

When I first read the requirements, I was thinking the main problem was not really "read some files". The real problem was that each provider describes the same movie in a different shape, so the first thing I wanted was one normalized model to merge into.

Because of that, I introduced `Movie` as the common internal shape.

I was also thinking that all providers share the same basic behavior:

- they have an identity
- they have a refresh frequency
- they know how to load their own source data

So I created `Provider` as the shared contract.

From there, each provider only does one job: read its own source format and map it into partial `Movie` objects.

I did not want the merging logic mixed into the providers, and I also did not want one big function that hardcodes every provider forever. That is why I split the flow into:

- `Provider` implementations for extraction and normalization
- `Pipeline` for orchestration
- `Merger` / `DefaultMovieMerger` for combining partial movie records

I was thinking this would make the code easier to extend later. If a Provider 4 is added, I can implement the same interface and plug it into the pipeline without rewriting the rest of the project.

Example:

```ts
class NewProvider4 implements Provider {
  name = 'NewProvider4';
  refreshFrequency = 'monthly' as const;

  async load(): Promise<Movie[]> {
    return [];
  }
}
```

## Iterative Development

I tried to build this in small steps instead of jumping directly to the final result.

The rough order was:

1. define the normalized models and shared interfaces
2. implement one provider at a time
3. test each provider separately
4. add the merger logic
5. wrap everything with a pipeline class
6. add a very small UI to run and inspect the pipeline

That felt like the safest way to keep each piece understandable and testable.

## Input Data

I placed the input files under `public/input` so the Angular app can read them directly from the browser.

I also kept the provider data slightly different from one source to another, because otherwise there is not much to normalize or merge.

## Project Structure

```text
clarity-test/
├── public/
│   ├── favicon.ico                    # Default Angular favicon
│   └── input/                         # Static input files used by the pipeline
│       ├── provider1.csv              # CriticAgg source file
│       ├── provider2.json             # AudiencePulse source file
│       ├── provider3_domestic.csv     # BoxOfficeMetrics domestic revenue file
│       ├── provider3_international.csv# BoxOfficeMetrics international revenue file
│       └── provider3_financials.csv   # BoxOfficeMetrics budget/marketing file
├── src/
│   ├── index.html                     # Root HTML document for the Angular app
│   ├── main.ts                        # Angular bootstrap entry point
│   ├── styles.css                     # Global application styles
│   └── app/
│       ├── app.ts                     # Root component logic, including running the pipeline
│       ├── app.html                   # UI for the run button, logs, and merged results table
│       ├── app.css                    # Component-specific styles for the pipeline screen
│       ├── app.spec.ts                # Root component test
│       ├── app.config.ts              # Angular application configuration
│       ├── app.routes.ts              # Route configuration
│       ├── models/
│       │   ├── Moive.ts               # Normalized Movie model used across the pipeline
│       │   ├── Provider.ts            # Shared provider contract and refresh-frequency type
│       │   ├── Merger.ts              # Shared merger contract
│       │   ├── CriticAgg.ts           # Provider 1 source-row model
│       │   ├── AudiencePulse.ts       # Provider 2 source-row model
│       │   └── BoxOfficeMetrics.ts    # Provider 3 source-row model
│       ├── providers/
│       │   ├── CriticAgg.ts           # Reads and maps provider1.csv
│       │   ├── AudiencePulse.ts       # Reads and maps provider2.json
│       │   └── BoxOfficeMetrics.ts    # Reads and combines provider3_* CSV files
│       ├── pipline/
│       │   └── Pipeline.ts            # Orchestrates provider execution and merge behavior
│       ├── utils/
│       │   ├── parseCSV.ts            # Generic CSV file reader/parser
│       │   └── mergeMovies.ts         # Default merger implementation for movie records
│       └── tests/
│           ├── providers/
│           │   ├── CriticAgg.spec.ts  # Unit test for CriticAggProvider
│           │   ├── AudiencePulse.spec.ts # Unit test for AudiencePulseProvider
│           │   └── BoxOfficeMetrics.spec.ts # Unit test for BoxOfficeMetricsProvider
│           └── utils/
│               └── mergeMovies.spec.ts # Unit test for DefaultMovieMerger
├── angular.json                       # Angular workspace configuration
├── package.json                       # Scripts and dependencies
├── tsconfig.json                      # Base TypeScript configuration
├── tsconfig.app.json                  # App build TypeScript configuration
├── tsconfig.spec.json                 # Test TypeScript configuration
└── README.md                          # Project documentation
```