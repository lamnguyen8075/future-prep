export const states=[
 {code:'TX',name:'Texas',color:'honey',cities:['Houston','Dallas–Fort Worth','Austin','San Antonio']},
 {code:'NC',name:'North Carolina',color:'sage',cities:['Charlotte','Greensboro–High Point','Raleigh–Durham','Winston-Salem']},
 {code:'SC',name:'South Carolina',color:'sky',cities:['Greenville–Spartanburg','Rock Hill','Columbia','Charleston']},
 {code:'GA',name:'Georgia',color:'peach',cities:['Atlanta–Gwinnett County','Gainesville','Savannah','Duluth','Norcross']},
 {code:'FL',name:'Florida',color:'honey',cities:['Tampa','Orlando']},
 {code:'VA',name:'Virginia',color:'sky',cities:['Falls Church','Annandale']},
 {code:'CA',name:'California',color:'lilac',cities:['Westminster–Garden Grove','San Jose','Sacramento','Fresno']},
 {code:'TN',name:'Tennessee',color:'rose',cities:['Nashville','Chattanooga','Memphis']},
 {code:'AZ',name:'Arizona',color:'peach',cities:['Phoenix','Chandler']}
];
export const chapters=[
 {id:'living',name:'Cuộc sống',subtitle:'Thời tiết, chợ, đi lại, nhà ở',icon:'home',color:'sage'},
 {id:'english',name:'Tiếng Anh',subtitle:'Bắt đầu học từ bây giờ',icon:'chat',color:'rose'},
 {id:'education',name:'Học tập',subtitle:'Trường cho con và người lớn',icon:'books',color:'lilac'},
 {id:'career',name:'Nghề nghiệp',subtitle:'Nhiều việc để hình dung',icon:'hardhat',color:'peach'},
 {id:'finance',name:'Chi phí sinh hoạt',subtitle:'Tiền lần đầu và hàng tháng',icon:'bank',color:'honey'}
];
export const topicCatalog={
 career:{title:'Xây dựng sự nghiệp',intro:'Việc xếp theo Dễ, Trung bình, Khó, kèm tin tuyển dụng công khai theo từng thành phố.',items:[]},
 education:{title:'Hành trình học tập',intro:'Tìm hiểu các con đường giáo dục phù hợp với mình.',items:[['High school','Trường trung học','books','sky'],['Community college','Cao đẳng cộng đồng','books','sage'],['University','Đại học','books','lilac'],['Học nghề','Vocational training','hardhat','peach']]},
 living:{title:'Cuộc sống thường ngày',intro:'Nhà ở, mua sắm, giao thông và bốn mùa.',items:[['Nhà ở','Housing','home','sage'],['Đi chợ','Grocery','grocery','peach'],['Di chuyển','Transportation','bus','sky'],['Thời tiết','Weather','sunrise','honey'],['Y tế và bảo hiểm','Healthcare','chat','rose']]},
 english:{title:'Học tiếng Anh',intro:'Học trực tuyến, ghi danh lớp tại chỗ, và đến thư viện hoặc trung tâm cộng đồng.',items:[]},
 finance:{title:'Chi phí sinh hoạt',intro:'Ước tính tiền lần đầu và chi phí hàng tháng cho hộ 4 người.',items:[]}
};
export const missions=['So sánh hai thành phố','Tìm một chương trình ESL','Tìm hiểu công việc đầu tiên','Lập ngân sách gia đình','Chọn mục tiêu của mình'];
export const questionOptions=[
 {label:'Có, tôi sẵn sàng',icon:'moon',color:'sage'},
 {label:'Có thể cân nhắc',icon:'signpost',color:'sky'},
 {label:'Tôi ưu tiên ca ngày',icon:'sunrise',color:'peach'},
 {label:'Chưa quyết định',icon:'undecided',color:'lilac'}
];
export const slug=s=>s.toLowerCase().replace(/[–—]/g,'-').replace(/\s+/g,'-').replace(/-+/g,'-');
export const stateByCode=code=>states.find(s=>s.code===code)||states[0];
export const cities=states.flatMap(s=>s.cities.map(name=>({name,state:s.code,slug:slug(name)})));
export function resolveCatalogCity(stateCode,cityName){
 const exact=cities.find(city=>city.state===stateCode&&city.name===cityName);
 if(exact)return exact;
 const named=cities.filter(city=>city.name===cityName);
 return named.length===1?named[0]:null;
}
