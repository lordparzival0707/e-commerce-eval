import Papa from 'papaparse';

export function csvToObjects(csvData) {
    // Transforme ton format en vrai CSV
    const formatted = csvData
        .replace(/\{\[/g, '')   // enlève {[
        .replace(/\]\}/g, '')   // enlève ]}
        .replace(/\],\[/g, '\n') // sépare les lignes
        .replace(/"/g, '');     // enlève les guillemets

    const result = Papa.parse(formatted, {
        delimiter: ';',
        header: false,
        skipEmptyLines: true
    });

    return result.data.map(([sku, qty]) => ({
        sku,
        qty: Number(qty)
    }));
}