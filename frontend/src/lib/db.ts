import dayjs from 'dayjs';
import { v4 as uuid } from 'uuid';
import students from '../data/students.json';


export type Student = {
rollNo: string;
name: string;
college: string;
photo: string; // path to photo
};


export type AccessLog = {
id: string;
at: string; // ISO
status: 'allowed' | 'denied';
reason: string;
rollNo?: string;
name?: string;
};


const BLACKLIST_KEY = 'cg.blacklist';
const LOGS_KEY = 'cg.logs';


export function getStudents(): Student[] {
return students as Student[];
}


export function findStudentByRoll(rollNo?: string) {
if (!rollNo) return undefined;
return getStudents().find(s => s.rollNo.toLowerCase() === rollNo.toLowerCase());
}


// Blacklist (localStorage for demo)
export function getBlacklist(): string[] {
try { return JSON.parse(localStorage.getItem(BLACKLIST_KEY) || '[]'); } catch { return []; }
}
export function isBlacklisted(rollNo?: string) {
if (!rollNo) return false;
return getBlacklist().some(r => r.toLowerCase() === rollNo.toLowerCase());
}
export function addToBlacklist(rollNo: string) {
const b = getBlacklist();
if (!b.includes(rollNo)) b.push(rollNo);
localStorage.setItem(BLACKLIST_KEY, JSON.stringify(b));
}


// Logs (attendance + access decisions)
export function addLog(entry: Omit<AccessLog, 'id' | 'at'>) {
const logs = getLogs();
logs.unshift({ id: uuid(), at: dayjs().toISOString(), ...entry });
localStorage.setItem(LOGS_KEY, JSON.stringify(logs.slice(0, 2000)));
}
export function getLogs(): AccessLog[] {
try { return JSON.parse(localStorage.getItem(LOGS_KEY) || '[]'); } catch { return []; }
}