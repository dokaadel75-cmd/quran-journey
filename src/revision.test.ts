import { describe,it,expect } from 'vitest';
import { nextInterval,reviewPage,isDue } from './revision';
import type { MemorizedPage } from './types';
const base:MemorizedPage={page:10,memorizedAt:'2026-01-01T00:00:00.000Z',reviewCount:0,streak:0};
describe('adaptive revision',()=>{
 it('schedules red for one day',()=>expect(nextInterval('red',0)).toBe(1));
 it('schedules yellow sooner than green',()=>expect(nextInterval('yellow',0)).toBe(2));
 it('increases green spacing',()=>{expect(nextInterval('green',1)).toBe(3);expect(nextInterval('green',2)).toBe(7);expect(nextInterval('green',3)).toBe(14)});
 it('resets streak on weak ratings',()=>expect(reviewPage({...base,streak:4},'yellow',new Date('2026-01-01')).streak).toBe(0));
 it('records review and due date',()=>{const updated=reviewPage(base,'red',new Date('2026-01-01T00:00:00.000Z'));expect(updated.reviewCount).toBe(1);expect(updated.dueAt).toBe('2026-01-02T00:00:00.000Z')});
 it('detects overdue reviews',()=>expect(isDue({...base,dueAt:'2026-01-01T00:00:00.000Z'},new Date('2026-01-02'))).toBe(true));
});
