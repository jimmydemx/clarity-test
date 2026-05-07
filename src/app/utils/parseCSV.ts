function parseValue(value: string): string | number {
    const trimmedValue = value.trim();

    if (trimmedValue === '') {
        return '';
    }

    const numericValue = Number(trimmedValue);

    return Number.isNaN(numericValue) ? trimmedValue : numericValue;
}

export async function parseCSV<T>(csv: string): Promise<T[]> {
    const response = await fetch(`/input/${csv}`);

    if (!response.ok) {
        throw new Error(`Failed to read input file: ${csv}`);
    }

    const text = await response.text();
    const [headerLine, ...dataLines] = text.trim().split(/\r?\n/);

    if (!headerLine) {
        return [];
    }

    const headers = headerLine.split(',').map(header => header.trim());

    return dataLines
        .filter(line => line.trim().length > 0)
        .map(line => {
            const values = line.split(',').map(value => parseValue(value));

            return headers.reduce<Record<string, string | number>>((row, header, index) => {
                row[header] = values[index] ?? '';
                return row;
            }, {}) as T;
        });
}