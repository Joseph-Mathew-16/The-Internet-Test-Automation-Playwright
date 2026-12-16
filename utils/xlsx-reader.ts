import path from 'path';
import * as XLSX from 'xlsx';

const TEST_DATA_DIR = path.join(__dirname, '../test-data');

/**
 * Reads an XLSX file from the test-data folder and returns the rows of one
 * sheet as objects keyed by the header row (first row).
 *
 * Empty cells are returned as '' and blank rows are skipped. Numeric cells
 * are returned as numbers, so type T accordingly.
 *
 * @param fileName XLSX file name inside test-data, e.g. 'login.xlsx'
 * @param sheetName Sheet to read; defaults to the first sheet
 */
export function readXlsx<T = Record<string, string>>(fileName: string, sheetName?: string): T[] {
    const workbook = XLSX.readFile(path.join(TEST_DATA_DIR, fileName));
    const sheet = workbook.Sheets[sheetName ?? workbook.SheetNames[0]!];
    if (!sheet) {
        throw new Error(`Sheet '${sheetName ?? '(first)'}' not found in ${fileName}`);
    }
    return XLSX.utils.sheet_to_json<T>(sheet, { defval: '' });
}
