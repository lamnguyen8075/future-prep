export const QUIZ_LEARN_ROUTES=new Set(['city','section','school','housing','cars','resource']);
export const QUIZ_PAUSE_DEST=new Set(['home','city','journey','backpack','compare']);
export const QUIZ_SKIP_DEST=new Set(['quiz','login','account','monitor','assets','mentor','members','shared','admin']);
export const QUIZ_FIRST_PAGES=1;
export const QUIZ_NEXT_PAGES=2;
export const QUIZ_MIN_GAP_MS=45000;

export function quizDestRoute(route){
 return String(route||'').split(':')[0];
}

export function quizShouldAsk({
 learner=false,
 fromRoute='',
 dest='',
 pagesSinceAsk=0,
 lastAskAt=0,
 askedOnce=false,
 now=Date.now()
}={}){
 if(!learner)return false;
 if(!QUIZ_LEARN_ROUTES.has(fromRoute))return false;
 const destRoute=quizDestRoute(dest);
 if(!destRoute||QUIZ_SKIP_DEST.has(destRoute))return false;
 const need=askedOnce?QUIZ_NEXT_PAGES:QUIZ_FIRST_PAGES;
 if(pagesSinceAsk<need)return false;
 if(askedOnce&&lastAskAt&&now-lastAskAt<QUIZ_MIN_GAP_MS)return false;
 return true;
}
