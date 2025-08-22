import Tesseract from 'tesseract.js';


export type IdData = {
raw: string;
rollNo?: string;
name?: string;
college?: string;
};


export async function ocrFromFile(file: File): Promise<IdData> {
const { data } = await Tesseract.recognize(file, 'eng');
return parseText(data.text || '');
}


export async function ocrFromDataUrl(dataUrl: string): Promise<IdData> {
const { data } = await Tesseract.recognize(dataUrl, 'eng');
return parseText(data.text || '');
}


function parseText(text: string): IdData {
const cleaned = text.replace(/\n+/g, '\n');
const rollMatch = cleaned.match(/Roll\s*No\s*[:\-]?\s*([A-Za-z0-9\/-]+)/i);
const nameMatch = cleaned.match(/Name\s*[:\-]?\s*([A-Za-z .]+)/i);
const collegeMatch = cleaned.match(/College\s*[:\-]?\s*([A-Za-z .]+)/i);
return {
raw: cleaned,
rollNo: rollMatch?.[1]?.trim(),
name: nameMatch?.[1]?.trim(),
college: collegeMatch?.[1]?.trim()
};
}