import type { AppState } from './types';
const KEY='quran-journey-v1';
export const initialState:AppState={pages:[],readingJuz:1,readingDone:false,readingDate:new Date().toISOString().slice(0,10),completedJuz:[]};
export function loadState():AppState { try { const raw=localStorage.getItem(KEY); return raw?{...initialState,...JSON.parse(raw)}:initialState; } catch { return initialState; } }
export function saveState(state:AppState){localStorage.setItem(KEY,JSON.stringify(state));}
