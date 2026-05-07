import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { Movie } from './models/Moive';
import { AudiencePulseProvider } from './providers/AudiencePulse';
import { BoxOfficeMetricsProvider } from './providers/BoxOfficeMetrics';
import { CriticAggProvider } from './providers/CriticAgg';
import { Pipeline } from './pipline/Pipeline';
import { DefaultMovieMerger } from './utils/mergeMovies';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly logs = signal<string[]>(['Ready to run pipeline']);
  protected readonly movies = signal<Movie[]>([]);
  protected readonly isRunning = signal(false);
  protected readonly hasMovies = computed(() => this.movies().length > 0);

  async run(): Promise<void> {
    const pipeline = new Pipeline(
      [
        new CriticAggProvider(),
        new AudiencePulseProvider(),
        new BoxOfficeMetricsProvider()
      ],
      new DefaultMovieMerger()
    );

    this.isRunning.set(true);
    this.logs.set([
      'Starting movie data pipeline',
      'Loading CriticAgg, AudiencePulse, and BoxOfficeMetrics from /input'
    ]);

    try {
      const movies = await pipeline.run();

      this.movies.set(movies);
      this.logs.update(logs => [
        ...logs,
        `Merged ${movies.length} movies successfully`
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown pipeline error';
      this.movies.set([]);
      this.logs.update(logs => [...logs, `Pipeline failed: ${message}`]);
    } finally {
      this.isRunning.set(false);
    }
  }
}
