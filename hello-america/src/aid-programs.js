/** Official financial-aid and student-work programs. Retrieved 2026-12-26. */
export const retrieved='2026-12-26';

export const federalAid=[
 {id:'fafsa',title:'Hồ sơ xin hỗ trợ học phí liên bang',who:'Sinh viên cao đẳng, đại học và trường nghề được hỗ trợ học phí liên bang',how:'Nộp đơn miễn phí tại StudentAid.gov. Hạn liên bang năm học 2026–27 là 30/6/2027.',url:'https://studentaid.gov/h/apply-for-aid/fafsa'},
 {id:'pell',title:'Học bổng Pell',who:'Sinh viên đại học/cao đẳng đủ điều kiện',how:'Năm học 2026–27, học bổng Pell tối đa $7,395. Không phải hoàn trả nếu giữ điều kiện.',url:'https://studentaid.gov/understand-aid/types/grants/pell'},
 {id:'fws',title:'Việc làm hỗ trợ học phí liên bang',who:'Sinh viên có nhu cầu tài chính tại trường tham gia chương trình',how:'Việc làm bán thời gian trong lúc đang học. Hỏi văn phòng hỗ trợ học phí của trường; quỹ có hạn.',url:'https://studentaid.gov/understand-aid/types/work-study'}
];

export const highSchoolAid=[
 {id:'nslp',title:'Chương trình bữa trưa trường học',who:'Học sinh trường công và trường tư phi lợi nhuận tham gia',how:'Bữa trưa miễn phí hoặc giảm giá theo thu nhập hộ. Gia đình nộp đơn với trường hoặc học khu.',url:'https://www.fns.usda.gov/nslp'},
 {id:'school-jobs',title:'Việc hỗ trợ tại trường phổ thông',who:'Người lớn tìm việc trợ giảng hoặc vệ sinh trường',how:'Trợ giảng thường cần ít nhất 2 năm đại học; lương trung vị $36,780/năm (5/2025). Hỏi học khu về vị trí đang tuyển.',url:'https://www.bls.gov/ooh/education-training-and-library/teacher-assistants.htm'}
];

export const stateAid={
 TX:[
  {id:'texas-grant',title:'TEXAS Grant',levels:['university'],control:'Công lập',how:'Sinh viên cư dân Texas học bậc cử nhân tại trường công đủ điều kiện. Năm tài khóa 2027, mức tối đa $5,399/học kỳ. Nộp FAFSA hoặc TASFA.',url:'https://www.highered.texas.gov/state-financial-aid/grant-loan-programs/'},
  {id:'teog',title:'TEOG',levels:['community','vocational'],control:'Công lập',how:'Dành cho community college, public state college và public technical institute. Mức tối đa năm tài khóa 2027: $2,134/học kỳ tại community college.',url:'https://www.highered.texas.gov/state-financial-aid/grant-loan-programs/'},
  {id:'teg',title:'Tuition Equalization Grant',levels:['university','community','vocational'],control:'Tư thục phi lợi nhuận',how:'Sinh viên đủ điều kiện học tại trường tư thục độc lập ở Texas.',url:'https://www.highered.texas.gov/state-financial-aid/grant-loan-programs/'},
  {id:'tasfa',title:'TASFA',levels:['university','community','vocational'],how:'Đơn hỗ trợ bang Texas cho người không dùng FAFSA. Không nộp cả FAFSA và TASFA. Nhiều trường dùng hạn ưu tiên 15/1.',url:'https://www.highered.texas.gov/students-families/tasfa/'},
  {id:'tcws',title:'Texas College Work-Study',levels:['university','community','vocational'],how:'Việc làm bán thời gian do trường Texas tham gia chương trình sắp xếp. Hỏi financial aid của trường.',url:'https://www.highered.texas.gov/students-families/'}
 ],
 CA:[
  {id:'cal-grant',title:'Cal Grant',levels:['university','community','vocational'],how:'Nộp FAFSA hoặc CA Dream Act Application. Hạn ưu tiên 2/3; 2/9 nếu học California Community College.',url:'https://www.csac.ca.gov/cal-grants'},
  {id:'ccpg',title:'California College Promise Grant',levels:['community'],how:'Miễn phí ghi danh theo đơn vị tại community college California nếu đủ điều kiện. Nộp FAFSA, CADAA hoặc đơn CCPG.',url:'https://www.cccco.edu/students/apply-for-college/'}
 ],
 GA:[
  {id:'hope',title:'HOPE Scholarship',levels:['university'],how:'Học bổng theo thành tích học tập cho cư dân Georgia tại trường đủ điều kiện. Theo dõi qua GAfutures.',url:'https://www.gafutures.org/hope-state-aid-programs/hope-zell-miller-scholarships/hope-scholarship/'},
  {id:'hope-grant',title:'HOPE Grant',levels:['community','vocational'],how:'Hỗ trợ một phần học phí chương trình certificate hoặc diploma tại trường đủ điều kiện, gồm nhiều technical college. Cần GPA 2.0 tại các mốc kiểm tra.',url:'https://www.gafutures.org/hope-state-aid-programs/hope-zell-miller-grants/hope-grant/'}
 ],
 NC:[
  {id:'next-nc',title:'Next NC Scholarship',levels:['university','community'],control:'Công lập',how:'Cư dân NC, AGI hộ $80,000 trở xuống, SAI 7,500 trở xuống. Tối thiểu $5,000/năm tại UNC System hoặc $3,000/năm tại community college. Chỉ cần nộp FAFSA; hạn ưu tiên 1/6.',url:'https://www.cfnc.org/pay-for-college/next-nc-scholarship/'},
  {id:'nbs',title:'NC Need-Based Scholarship',levels:['university','community','vocational'],control:'Tư thục phi lợi nhuận',how:'Hỗ trợ theo nhu cầu cho sinh viên trường tư ở North Carolina.',url:'https://www.ncseaa.edu/programs-2/'}
 ],
 SC:[
  {id:'sc-nbg',title:'SC Need-based Grant',levels:['university','community','vocational'],control:'Công lập',how:'Tối đa $3,500/năm toàn thời gian hoặc $1,750 bán thời gian tại trường công đủ điều kiện. Nộp FAFSA; văn phòng financial aid của trường xét duyệt.',url:'https://www.che.sc.gov/students-families-and-military/scholarships-and-grants-sc-residents'}
 ],
 TN:[
  {id:'tn-promise',title:'Tennessee Promise',levels:['community','vocational'],how:'Học bổng last-dollar cho học phí và phí bắt buộc còn lại tại community college, TCAT hoặc trường đủ điều kiện có associate. Lớp 2027: nộp đơn 2/11/2026, FAFSA 1/4/2027, họp bắt buộc, 16 giờ phục vụ cộng đồng.',url:'https://www.collegefortn.org/tnpromise/'},
  {id:'tn-aid',title:'THEC / College for TN',levels:['university','community','vocational'],how:'Cổng thông tin hỗ trợ tài chính Tennessee, gồm FAFSA, TN Promise và các chương trình bang khác.',url:'https://www.tn.gov/thec/students-families/financial-aid.html'}
 ],
 FL:[
  {id:'bright-futures',title:'Florida Bright Futures',levels:['university','community'],how:'Học bổng theo thành tích cho cư dân Florida. Nộp FAFSA và theo dõi trên Florida Student Scholarship & Grant Services.',url:'https://www.floridastudentfinancialaidsg.org/'},
  {id:'fsag',title:'Florida Student Assistance Grant',levels:['university','community'],control:'Công lập',how:'Hỗ trợ theo nhu cầu cho sinh viên bậc đại học/cao đẳng công lập Florida. Nộp FAFSA; trường xét duyệt.',url:'https://www.floridastudentfinancialaidsg.org/'}
 ],
 VA:[
  {id:'g3',title:'G3 — Get a Skill, Get a Job, Get Ahead',levels:['community','vocational'],control:'Công lập',how:'Miễn học phí một số chương trình nghề ngắn tại Virginia community college nếu đủ điều kiện thu nhập. Nộp FAFSA rồi hỏi nhà trường.',url:'https://www.vccs.edu/g3/'},
  {id:'vgap',title:'Virginia Commonwealth Award / VGAP',levels:['university','community'],how:'Hỗ trợ theo nhu cầu của bang Virginia. Nộp FAFSA; văn phòng financial aid của trường xét.',url:'https://www.schev.edu/financial-aid'}
 ],
 AZ:[
  {id:'az-promise',title:'Arizona Promise',levels:['university'],control:'Công lập',how:'Học bổng last-dollar học phí cho sinh viên đủ điều kiện Pell tại đại học công Arizona. Nộp FAFSA.',url:'https://www.azregents.edu/'},
  {id:'maricopa-promise',title:'Maricopa Promise',levels:['community'],how:'Community college Maricopa (gồm Phoenix College và Chandler-Gilbert) có chương trình Promise cho học sinh đủ điều kiện. Hỏi campus.',url:'https://www.maricopa.edu/paying-for-college'}
 ]
};

export const localWorkforce={
 TX:{label:'Ủy ban Lao động Texas',url:'https://www.twc.texas.gov/'},
 NC:{label:'NCWorks — việc làm Bắc Carolina',url:'https://www.ncworks.gov/'},
 SC:{label:'SC Works — việc làm Nam Carolina',url:'https://scworks.org/'},
 GA:{label:'Sở Lao động Georgia',url:'https://dol.georgia.gov/'},
 CA:{label:'Cơ quan Phát triển Việc làm California',url:'https://edd.ca.gov/'},
 TN:{label:'Sở Lao động và Phát triển Việc làm Tennessee',url:'https://www.tn.gov/workforce.html'},
 FL:{label:'CareerSource Florida',url:'https://careersourceflorida.com/'},
 VA:{label:'Virginia Employment Commission',url:'https://www.vec.virginia.gov/'},
 AZ:{label:'Arizona@Work',url:'https://www.arizonaatwork.com/'}
};

export function programsForSchool(state,level,school){
 const list=[];
 if(level==='high')return highSchoolAid;
 list.push(...federalAid);
 for(const program of stateAid[state]||[]){
  if(program.levels&&!program.levels.includes(level))continue;
  if(program.control&&school.control&&program.control!==school.control)continue;
  list.push(program);
 }
 return list;
}
