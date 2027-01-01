export const METRIC_DEFINITION_VERSION=2;
export const TRACKING_CONFIG_VERSION=1;
export const CONSENT_VERSION=1;
export const REPORT_TZ='America/Chicago';

export const TRACKING={
 heartbeatMs:15000,
 maxGapMs:20000,
 navigationIdleMs:60000,
 articleIdleMs:120000,
 intentDebounceMs:1000,
 meaningfulViewMs:30000,
 cityMeaningfulMs:15000,
 hoverDwellMs:800,
 sessionGapMs:30*60*1000,
 activeDayMs:60000,
 searchDebounceMs:400
};

export const EVENT_NAMES=new Set([
 'workspace_entered','session_started','route_viewed','time_slice','measurement_gap',
 'map_state_previewed','map_state_selected','city_profile_opened',
 'comparison_viewed','comparison_item_changed',
 'resource_opened','source_link_opened','external_link_opened',
 'search_performed','search_result_selected',
 'resource_save_changed','knowledge_page_opened',
 'consent_updated'
]);

export const SLICE_KINDS=new Set(['active_estimate','visible_quiet','visible_unfocused','external_viewer_visible']);

export const TOPICS={
 discovery:{id:'discovery',name:'Khám phá',pillar:0},
 housing:{id:'housing',name:'Nhà ở',pillar:1},
 groceries:{id:'groceries',name:'Đi chợ',pillar:1},
 jobs:{id:'jobs',name:'Việc làm',pillar:2},
 finance:{id:'finance',name:'Chi phí sinh hoạt',pillar:2},
 commute:{id:'commute',name:'Di chuyển',pillar:3},
 esl:{id:'esl',name:'Tiếng Anh',pillar:4},
 school:{id:'school',name:'Học tập',pillar:4},
 health:{id:'health',name:'Y tế và an toàn',pillar:5}
};

export const PILLARS=[
 {id:1,name:'Chỗ ở và nhu cầu hằng ngày'},
 {id:2,name:'Việc làm và tài chính'},
 {id:3,name:'Di chuyển'},
 {id:4,name:'Học tập và tiếng Anh'},
 {id:5,name:'Y tế, an toàn và cộng đồng'}
];

export const EXCLUDED_ROUTES=new Set(['mentor','members','shared','admin','monitor','assets','login','account']);
