import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

const TEST_DATA_DIR = path.join(__dirname, '../test-data');

/**
 * Reads a CSV file from the test-data folder and returns its rows as objects
 * keyed by the header row.
 *
 * @param fileName CSV file name inside test-data, e.g. 'login.csv'
 */
export function readCsv<T = Record<string, string>>(fileName: string): T[] {
    return parse(fs.readFileSync(path.join(TEST_DATA_DIR, fileName)), {
        columns: true,
        skip_empty_lines: true,
        bom: true,
    }) as T[];
}
