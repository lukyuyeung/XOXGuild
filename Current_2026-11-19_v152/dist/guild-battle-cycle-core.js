/* Calendar math shared by the visible battle-cycle frontend and its tests. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.BattleCycle=api})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
 const DAY=86400000,OFFSET=8*3600000;
 const key=ms=>new Date(ms+OFFSET).toISOString().slice(0,10);
 const dayStart=value=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return NaN;const ms=Date.parse(value+'T00:00:00+08:00');return Number.isFinite(ms)&&key(ms)===value?ms:NaN};
 function windows(year,month){const first=new Date(Date.UTC(year,month,1)),monday=1+(8-first.getUTCDay())%7;return [monday,monday+14].map((day,i)=>{const startAt=Date.UTC(year,month,day)-OFFSET;return {id:'window-'+key(startAt),startAt,endAt:startAt+7*DAY,week:i===0?1:3}})}
 function next(after){if(!Number.isFinite(after))throw Error('invalid-time');const d=new Date(after+OFFSET);for(let offset=0;offset<24;offset++){const m=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+offset,1));const found=windows(m.getUTCFullYear(),m.getUTCMonth()).find(w=>w.startAt>after);if(found)return found}throw Error('no-window')}
 function cells(year,month){const first=new Date(Date.UTC(year,month,1)),pad=(first.getUTCDay()+6)%7;return Array.from({length:42},(_,i)=>{const date=new Date(Date.UTC(year,month,i-pad+1));return {key:date.toISOString().slice(0,10),day:date.getUTCDate(),inMonth:date.getUTCMonth()===month}})}
 function overlaps(event,date){const start=dayStart(date);return Number.isFinite(start)&&event.startAt<start+DAY&&event.endAt>start}
 function validPlan(p){return !!p&&typeof p.id==='string'&&Number.isFinite(p.startAt)&&Number.isFinite(p.endAt)&&p.endAt>p.startAt}
 function fold(line){let out='',width=0;for(const ch of line){const bytes=new TextEncoder().encode(ch).length;if(width+bytes>73){out+='\r\n ';width=1}out+=ch;width+=bytes}return out}
 function ics(event,title){if(!validPlan(event))throw Error('invalid-event');const stamp=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const escape=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//XOX//Guild Battles//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+escape(event.id)+'@xox-guild','DTSTAMP:'+stamp(event.startAt),'DTSTART:'+stamp(event.startAt),'DTEND:'+stamp(event.endAt),'SUMMARY:'+escape(title),'DESCRIPTION:Guild battle configuration locks at the event start.','END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n')}
 return {DAY,OFFSET,key,dayStart,windows,next,cells,overlaps,validPlan,ics};
});
