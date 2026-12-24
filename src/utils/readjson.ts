import fs from 'fs'

export function getJsonData(pathofJsonFile: string) {
    const data = fs.readFileSync(pathofJsonFile, 'utf-8');
    // return JSON.parse(data);
    const jsonData = JSON.parse(data);
    return jsonData;
}
