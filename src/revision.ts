import type { Rating, MemorizedPage } from './types';
const DAY=24*60*60*1000;
export function nextInterval(rating:Rating, streak:number):number {
  if(rating==='red') return 1;
  if(rating==='yellow') return streak<=1?2:3;
  const green=[3,7,14,30,60,90]; return green[Math.min(Math.max(streak-1,0),green.length-1)];
}
export function reviewPage(page:MemorizedPage,rating:Rating,now=new Date()):MemorizedPage {
  const streak=rating==='green'?page.streak+1:0;
  const interval=nextInterval(rating,streak);
  return {...page,rating,lastReviewedAt:now.toISOString(),reviewCount:page.reviewCount+1,streak,dueAt:new Date(now.getTime()+interval*DAY).toISOString()};
}
export function isDue(page:MemorizedPage,now=new Date()):boolean { return !page.dueAt || new Date(page.dueAt).getTime()<=now.getTime(); }
