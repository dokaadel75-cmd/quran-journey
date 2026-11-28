export type Rating = 'green' | 'yellow' | 'red';
export type MemorizedPage = { page:number; memorizedAt:string; lastReviewedAt?:string; rating?:Rating; reviewCount:number; dueAt?:string; streak:number };
export type AppState = { pages:MemorizedPage[]; readingJuz:number; readingDone:boolean; readingDate:string; completedJuz:number[] };
