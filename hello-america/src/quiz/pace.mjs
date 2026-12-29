export const QUIZ_LEARN_ROUTES=new Set(['city','section','school','housing','cars','resource']);
export const QUIZ_PAUSE_DEST=new Set(['home','city','journey','backpack','compare']);
export const QUIZ_FIRST_PAGES=2;
export const QUIZ_NEXT_PAGES=3;
export const QUIZ_MIN_GAP_MS=90000;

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
 questionReady=false,
 now=Date.now()
}={}){
 if(!learner||!questionReady)return false;
 if(!QUIZ_LEARN_ROUTES.has(fromRoute))return false;
 if(!QUIZ_PAUSE_DEST.has(quizDestRoute(dest)))return false;
 const need=askedOnce?QUIZ_NEXT_PAGES:QUIZ_FIRST_PAGES;
 if(pagesSinceAsk<need)return false;
 if(askedOnce&&lastAskAt&&now-lastAskAt<QUIZ_MIN_GAP_MS)return false;
 return true;
}
