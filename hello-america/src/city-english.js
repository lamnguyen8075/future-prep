/** City-level English learning options: online, in-person programs, and library or community sites. Retrieved 2026-12-27. */
export const retrieved='2026-12-27';
export const englishSources=[
  {label:'USAGov: Find courses to help you learn English',url:'https://www.usa.gov/learn-english'},
  {label:'USA Learns',url:'https://www.usalearns.org/'},
  {label:'USAGov: Find libraries',url:'https://www.usa.gov/libraries-and-archives'},
  {label:'National Literacy Directory',url:'https://www.nld.org/'},
  {label:'USCIS: Find help in your community',url:'https://www.uscis.gov/citizenship/apply-for-citizenship/find-help-in-your-community'},
  {label:'USCIS Citizenship Resource Center',url:'https://www.uscis.gov/citizenship'}
];
export const onlinePrograms=[
  {name:'USA Learns',org:'Sacramento County Office of Education',how:'USAGov giới thiệu USALearns.org để học tiếng Anh miễn phí bằng video và bài học trực tuyến. Có khóa người mới, trung cấp, đời sống tại Mỹ và luyện thi quốc tịch.',url:'https://www.usalearns.org/',sourceLabel:'USA Learns'},
  {name:'USAGov: tìm lớp học tiếng Anh',org:'USAGov',how:'Trang chính phủ hướng dẫn tìm lớp ESL miễn phí hoặc giá thấp, gồm học trực tuyến và học tại chỗ.',url:'https://www.usa.gov/learn-english',sourceLabel:'USAGov: Learn English'},
  {name:'National Literacy Directory',org:'NCFL và ProLiteracy',how:'Tìm chương trình đọc viết và học tiếng Anh theo mã ZIP. Gọi 1-877-389-6874 nếu cần người hướng dẫn.',url:'https://www.nld.org/',sourceLabel:'National Literacy Directory'},
  {name:'USCIS: lớp tiếng Anh và quốc tịch',org:'U.S. Citizenship and Immigration Services',how:'Tìm lớp tiếng Anh hoặc luyện thi quốc tịch do tổ chức nhận tài trợ USCIS. Trung tâm tài nguyên có tài liệu ôn tiếng Anh và civics.',url:'https://www.uscis.gov/citizenship/apply-for-citizenship/find-help-in-your-community',sourceLabel:'USCIS: Find help in your community'}
];
const p=(name,org,how,url,extra={})=>({name,org,how,url,sourceLabel:extra.sourceLabel||name,phone:extra.phone||'',address:extra.address||''});
export const cityEnglish={
  'TX:Houston':[{name:'Houston',state:'Texas',
    offline:[
      p('Houston City College · ESL người lớn','Houston City College','Lớp ESL trong chương trình Adult Education, dạy đọc, nghe, nói và viết ở mức Beginning, Intermediate và Advanced. Đăng ký buổi orientation trên trang nhà trường.','https://www.hccs.edu/programs--courses/adult-education-txchseged-esl--literacy/english-as-a-second-language-esl/',{phone:'713-718-2000',address:'3100 Main Street, Houston, TX 77002'}),
      p('Lone Star College · ESOL/Bridge','Lone Star College','Lớp ESOL/Bridge miễn phí cho người đủ điều kiện từ 19 tuổi, cần giấy tờ tùy thân và thẻ An sinh xã hội hoặc giấy phép lao động. Đặt lịch orientation vào ngày 1 và 15 hàng tháng tại Greenspoint hoặc Montgomery.','https://www.lonestar.edu/adult-education.htm',{phone:'281-260-3576',address:'250 N. Sam Houston Pkwy E., Suite 112, Houston, TX 77060'})
    ],
    community:[
      p('Houston Public Library · Language & Citizenship','Houston Public Library','Thư viện có lớp học tiếng Anh, tài liệu quốc tịch và công cụ học ngôn ngữ. Xem lịch lớp trên trang Language & Citizenship.','https://houstonlibrary.org/language-citizenship',{phone:'832-393-1313',address:'500 McKinney St, Houston, TX 77002'}),
      p('Harris County Public Library · ESL','Harris County Public Library','Lớp ESL miễn phí do tình nguyện viên dạy tại các chi nhánh. Đăng ký tại thư viện hoặc gọi Literacy Services.','https://hcpl.net/adult-education/',{phone:'713-274-6600'}),
      p('Houston Public Library · Mayor’s Office of Adult Literacy','Houston Public Library','Văn phòng này kết nối người lớn với lớp miễn phí hoặc giá thấp để học đọc, viết và tiếng Anh. Gọi hoặc email để hỏi lớp gần nhà.','https://www.houstonlibrary.org/moal',{phone:'832-393-0308',address:'500 McKinney St, Houston, TX 77002'})
    ]}],
  'TX:Dallas–Fort Worth':[
    {name:'Dallas',state:'Texas',
      offline:[
        p('Dallas College · ESL và ESOL','Dallas College','Có lớp ESL không tín chỉ cho đời sống và việc làm, cùng ESOL tín chỉ. Gọi Continuing Education để hỏi cách ghi danh.','https://www.dallascollege.edu/study/esl/',{phone:'972-669-6400'}),
        p('Dallas College · WorkReadyU ESL Academy','Dallas College','Lớp ESL miễn phí, nhận ghi danh liên tục, có lớp tại chỗ, hybrid và trực tuyến. Điền interest form, hoàn tất hồ sơ, rồi gặp CCL Coach để chọn lớp.','https://www.dallascollege.edu/special-programs/workreadyu/english-second-language/',{phone:'972-669-6400'}),
        p('Wilkinson Center · Adult Education ESL','Wilkinson Center','Lớp ESL miễn phí cho cư dân Dallas County. Từ 18 tuổi đăng ký orientation, mang giấy tờ tùy thân còn hạn và thẻ An sinh xã hội hoặc giấy tờ chứng minh quyền làm việc.','https://www.thewilkinsoncenter.org/adult-education/',{phone:'972-284-0392',address:'8344 E. RL Thornton Freeway, Suite 235, Dallas, TX 75228'})
      ],
      community:[
        p('Dallas Public Library · Adult Learning','Dallas Public Library','Thư viện hợp tác mở lớp GED và ESL miễn phí. Từ 17 tuổi, cần Real ID, hộ chiếu Mỹ hoặc giấy tờ DHS và giấy tờ chứng minh được phép làm việc.','https://www.dallaslibrary.org/adult-learning',{phone:'214-670-1400',address:'1515 Young Street, Dallas, TX 75201'}),
        p('Dallas Public Library · General English','Dallas Public Library','Lớp tiếng Anh tổng quát miễn phí, 10 tuần vào mùa xuân và mùa thu; người học nâng cao có lớp hội thoại. Chỉ cần đến lớp; nên bắt đầu từ ngày đăng ký đầu tiên. Học kỳ xuân bắt đầu tháng 1.','https://www.dallaslibrary.org/programs/general-english',{phone:'214-670-1400',address:'1515 Young Street, Dallas, TX 75201'}),
        p('Jubilee Park & Community Center · ESL','Jubilee Park & Community Center','Lớp ESL buổi tối, hai lần mỗi tuần, cho người lớn không phải bản ngữ. Học phí $40–$100 tùy nơi cư trú; có học bổng cho một số mã ZIP. Đăng ký mở tháng 1 và tháng 8.','https://www.jubileecenter.org/programs/adults/english-as-a-second-language-classes/',{phone:'214-887-1364',address:'917 Bank Street, Dallas, TX 75223'})
      ]},
    {name:'Fort Worth',state:'Texas',
      offline:[
        p('Tarrant County College · English Language Learning','Tarrant County College','Chương trình ELLP giúp ghi danh lớp ESL và ESOL tại các campus Northeast, Northwest, South, Southeast và Trinity River. Gọi hoặc email để đặt lịch.','https://www.tccd.edu/academics/courses-and-programs/developmental-studies/english-language-learning/ellp-contact/',{phone:'817-515-6987'}),
        p('Fort Worth ISD · Adult ESL','Fort Worth ISD Adult Education','Lớp ESL người lớn tại nhiều điểm trong Tarrant County. Điền đơn trực tuyến, dự buổi đăng ký 3 giờ và mang giấy tờ có ảnh.','https://www.fwisd.org/departments/adult-education/adult-english-as-a-second-language-classes-esl',{phone:'817-402-7555',address:'7060 Camp Bowie Blvd, Fort Worth, TX 76116'})
      ],
      community:[
        p('Fort Worth Public Library · Learn a Language','Fort Worth Public Library','Thư viện có lớp hội thoại ESL miễn phí cho người lớn tại nhiều chi nhánh. Xem lịch trên trang Learn a Language.','https://www.fortworthtexas.gov/departments/library/programs/8-esl-system')
      ]}
  ],
  'TX:Austin':[{name:'Austin',state:'Texas',
    offline:[
      p('Austin Community College · ESL và ESOL','Austin Community College','ESL cho tiếng Anh đời sống; ESOL chuẩn bị vào cao đẳng. Làm bài xếp lớp trước khi vào học.','https://programs.austincc.edu/english-language-programs/',{phone:'512-223-5123'}),
      p('Austin Community College · Adult Education ESL','Austin Community College','Lớp ESL cơ bản cho người từ 17 tuổi sống trong vùng phục vụ ACC, cần giấy tờ chứng minh được phép làm việc. Trang hiện ghi đơn đóng và sẽ mở lại ngày 1 tháng 2 lúc 9:00 sáng; có thể bấm Notify me when open.','https://adulted.austincc.edu/english-as-a-second-language-esl/',{phone:'512-223-7000',address:'6101 Highland Campus Drive, Austin, TX 78752'})
    ],
    community:[
      p('Austin Public Library · Talk Time','Austin Public Library','Talk Time là buổi luyện hội thoại tiếng Anh miễn phí với người học khác và tình nguyện viên. Không cần đăng ký; dành cho người lớn biết một ít tiếng Anh. Xem lịch tại Twin Oaks, Terrazas, Spicewood Springs, Windsor Park và Central Library.','https://library.austintexas.gov/events/talk-time')
    ]}],
  'TX:San Antonio':[{name:'San Antonio',state:'Texas',
    offline:[
      p('San Antonio College · Center for English Language Learning','Alamo Colleges','CELL có lớp ESL tín chỉ và không tín chỉ, mức 1–4. Làm đơn, thi xếp lớp rồi ghi danh.','https://www.alamo.edu/sac/academics/academic-resources/center-for-english-language-learning/',{phone:'210-486-0965'}),
      p('Restore Education · English Language Learner Programs','Restore Education','Lớp ESL giúp luyện nói, nghe, đọc và viết. Chuẩn bị giấy tờ tùy thân; học liệu và giảng dạy được cung cấp miễn phí. Nộp Interest Form trên trang chương trình.','https://restoreeducation.org/programs/english-language-learner-programs/',{phone:'210-432-6123',address:'4205 San Pedro Avenue, San Antonio, TX 78212'})
    ],
    community:[
      p('San Antonio Public Library · Languages ESL','San Antonio Public Library','Thư viện có lớp ESL tại chi nhánh và tài liệu học trực tuyến. Xem lịch trên trang Languages ESL.','https://guides.mysapl.org/learn/languages',{phone:'210-207-2574'})
    ]}],
  'NC:Charlotte':[{name:'Charlotte',state:'North Carolina',
    offline:[
      p('Central Piedmont Community College · ESL người lớn','Central Piedmont Community College','Lớp ESL miễn phí cho người đủ điều kiện từ 16 tuổi, đã rút khỏi trường K-12 nếu dưới 18, và không dùng visa F-1 hoặc J-1. Nộp đơn, dự orientation, thi xếp lớp rồi ghi danh. Có lớp ngày, tối và hybrid.','https://www.cpcc.edu/academics/browse-programs/english-second-language',{phone:'704-330-2722',address:'1201 Elizabeth Avenue, Charlotte, NC 28204'}),
      p('International House · lớp tiếng Anh người lớn','International House Charlotte','Lớp tiếng Anh miễn phí, trực tiếp hoặc trực tuyến, mọi trình độ, mỗi khóa 10 tuần và học hai buổi mỗi tuần. Xem lịch 2027 trên trang Education.','https://www.ihclt.org/education',{phone:'704-333-8099',address:'1611 E 7th Street, Charlotte, NC 28204'})
    ],
    community:[
      p('Charlotte Mecklenburg Library · ESL tại South Boulevard','Charlotte Mecklenburg Library','Thư viện hợp tác với International House mở lớp ESL tối tại South Boulevard Library. Buổi orientation và thi xếp lớp đã công bố ngày 14 tháng 1 năm 2027.','https://events.cmlibrary.org/event/18034743',{phone:'704-416-6400',address:'4429 South Blvd, Charlotte, NC 28209'}),
      p('International House · English Conversation Hours','International House Charlotte','Nhóm nhỏ luyện nói tiếng Anh, mọi trình độ. Xem thông tin trên trang Education rồi liên hệ để tham gia.','https://www.ihclt.org/education',{phone:'704-333-8099',address:'1611 E 7th Street, Charlotte, NC 28204'})
    ]}],
  'NC:Greensboro–High Point':[
    {name:'Greensboro',state:'North Carolina',
      offline:[
        p('Guilford Technical Community College · ESOL Greensboro','GTCC Adult Education','Lớp ESOL miễn phí, 7 mức. Học viên mới dự orientation, điền đơn và thi xếp lớp. Campus Greensboro nhận ghi danh hầu hết các tháng từ tháng 7 đến tháng 3.','https://www.gtcc.edu/academics/adult-education/esol/index.php',{phone:'336-334-4822 ext. 53027',address:'3505 E. Wendover Ave, Greensboro, NC 27405, Adult Education Center, Room 124'}),
        p('Reading Connections · ESOL','Reading Connections','Người lớn từ 18 tuổi ở Guilford County học ESOL nhóm nhỏ, trực tiếp hoặc trực tuyến, buổi sáng, chiều hoặc tối. Gọi văn phòng hoặc mở trang ESOL để bắt đầu.','https://readingconnections.org/esol/',{phone:'336-230-2223',address:'415 North Edgeworth St, Suite 130, Greensboro, NC 27401'}),
        p('New Arrivals Institute · English Language Classes','New Arrivals Institute','Tổ chức dạy 5 lớp ESL mỗi ngày, từ cơ bản đến nâng cao. Gọi văn phòng để hỏi cách tham gia lớp.','https://newarrivalsinstitute.org/english-language-classes',{phone:'336-937-4701',address:'2714 West Market Street, Greensboro, NC 27403'})
      ],
      community:[
        p('Greensboro Public Library · Community ESOL Classes','Greensboro Public Library','Thư viện công bố Reading Connections và New Arrivals Institute dạy lớp tiếng Anh cho cộng đồng Greensboro. Thư viện không tự tổ chức các lớp này; liên hệ hai tổ chức đó để đăng ký.','https://library.greensboro-nc.gov/services/esol-and-multicultural-resources/community-esol-classes')
      ]},
    {name:'High Point',state:'North Carolina',
      offline:[
        p('Guilford Technical Community College · ESOL High Point','GTCC Adult Education','Cùng chương trình ESOL miễn phí của GTCC, học tại campus High Point. Gọi văn phòng High Point để đặt orientation. Có lớp tại YWCA High Point kèm giữ trẻ.','https://www.gtcc.edu/academics/adult-education/esol/index.php',{phone:'336-334-4822 ext. 55087',address:'901 S. Main St, High Point, NC 27260, H3 Building, Room 124'}),
        p('Reading Connections · ESOL','Reading Connections','Reading Connections phục vụ người lớn từ 18 tuổi ở Greensboro và High Point. Lớp nhóm nhỏ, trực tiếp hoặc trực tuyến. Gọi văn phòng hoặc mở trang ESOL để bắt đầu.','https://readingconnections.org/esol/',{phone:'336-230-2223',address:'415 North Edgeworth St, Suite 130, Greensboro, NC 27401'})
      ],
      community:[
        p('High Point Public Library · tài liệu ngôn ngữ','High Point Public Library','Thư viện có sách và công cụ học ngôn ngữ trực tuyến. Hỏi thủ thư về buổi luyện nói trên lịch thư viện.','https://www.highpointnc.gov/2930/World-Language-Resources',{phone:'336-883-3660',address:'901 N Main Street, High Point, NC 27262'})
      ]}
  ],
  'NC:Raleigh–Durham':[
    {name:'Raleigh',state:'North Carolina',
      offline:[
        p('Wake Tech · ESL','Wake Technical Community College','Lớp ESL cho cư dân Wake County nói tiếng Anh không phải tiếng mẹ đẻ; người có visa F-1 hoặc J-1 không đủ điều kiện. Bước đầu là điền ESL Interest Form; chỗ học có hạn. Có lớp tại chỗ và trực tuyến.','https://www.waketech.edu/programs-courses/non-credit/strengthen-workforce-skills/esl')
      ],
      community:[
        p('Wake County Public Libraries · English Conversation Group tại Leesville','Wake County Public Libraries','Người từ 18 tuổi, mọi trình độ, có thể đến nhóm luyện nói tiếng Anh tại Leesville Community Library. Buổi đã công bố ngày 5 tháng 1 năm 2027, 2:00–3:00 chiều.','https://www.wake.gov/events/english-conversation-group-leesville-library-21',{address:'5105 Country Trail, Raleigh, NC 27613'})
      ]},
    {name:'Durham',state:'North Carolina',
      offline:[
        p('Durham Tech · ESL','Durham Technical Community College','Lớp ESL miễn phí tại Durham và Orange County. Điền form trực tuyến để nhà trường liên hệ ghi danh.','https://www.durhamtech.edu/continuing-education/english-second-language-esl',{phone:'919-536-7200 ext. 3228',address:'1637 East Lawson Street, Durham, NC 27703'}),
        p('Durham Literacy Center · ESOL','Durham Literacy Center','Lớp ESOL miễn phí, có lớp sáng, tối, trực tiếp hoặc trực tuyến. Học viên mới cần email và làm bài xếp lớp. Đăng ký Xuân 2027 từ ngày 1–10 tháng 1; lớp bắt đầu ngày 3 tháng 2.','https://www.durhamliteracy.org/esol-student-registration',{phone:'919-489-8383',address:'1905 Chapel Hill Road, Durham, NC 27707'})
      ],
      community:[
        p('Durham County Library · học ngôn ngữ và ESL','Durham County Library','Thư viện có lớp ESL hợp tác, nhóm hội thoại và Transparent Language miễn phí với thẻ thư viện.','https://durhamcountylibrary.org/discover-it-online/learn-a-language/',{phone:'919-560-0100',address:'300 N. Roxboro St, Durham, NC 27701'})
      ]}
  ],
  'NC:Winston-Salem':[{name:'Winston-Salem',state:'North Carolina',
    offline:[
      p('Forsyth Tech · ESL','Forsyth Technical Community College','Lớp ESL miễn phí cho cư dân địa phương từ 16 tuổi, không đang học trung học và không dùng visa F-1 hoặc J-1. Orientation Xuân 2027 đã kết thúc; vào danh sách chờ bằng email ESL@forsythtech.edu hoặc gọi 336-757-3719, mang giấy tờ tùy thân có ảnh, rồi thi xếp lớp.','https://www.forsythtech.edu/english-as-a-second-language/',{phone:'336-757-3719',address:'1300 Bolton St, Winston-Salem, NC 27103'}),
      p('YMCA of Northwest North Carolina · ESOL','YMCA of Northwest North Carolina','Lớp ESL miễn phí cho cư dân Forsyth hoặc Yadkin từ 16 tuổi. Đăng ký form rồi đến YMCA Robinhood Road để hoàn tất và thi xếp lớp.','https://ymcanwnc.org/community/literacy/ESL')
    ],
    community:[
      p('Forsyth County Public Library · ESL Conversation Club','Forsyth County Public Library','Nhóm hội thoại ESL miễn phí tại Southside Branch, không cần đăng ký.','https://forsythcounty.librarycalendar.com/event/esl-conversation-club-69860',{phone:'336-703-2980',address:'3185 Buchanan Street, Winston-Salem, NC 27127'})
    ]}],
  'SC:Greenville–Spartanburg':[
    {name:'Greenville',state:'South Carolina',
      offline:[
        p('Greenville Literacy Association · ESL','Greenville Literacy Association','Người từ 16 tuổi học ESL. Điền mẫu quan tâm, rồi đặt lịch orientation, kiểm tra và đăng ký. Mang thẻ Social Security hoặc mã số thuế và phí đăng ký. Trang Become a Student ghi $180 mỗi kỳ 15 tuần.','https://greenvilleliteracy.org/students/become-a-student/',{phone:'864-467-3456',address:'225 S. Pleasantburg Drive, Suite C-10, Greenville, SC 29607'}),
        p('Greenville County Schools · Lifelong Learning ESL','Greenville County Schools','Chương trình ESL của học khu dành cho người lớn. Liên hệ văn phòng Lifelong Learning để hỏi lịch ghi danh.','https://www.greenville.k12.sc.us/lifelong/esl',{phone:'864-355-6024',address:'206 Wilkins Street, Greenville, SC 29605'})
      ],
      community:[
        p('Greenville County Library System','Greenville County Library System','Thư viện công bố nhóm hội thoại tiếng Anh và buổi English for Beginners theo lịch sự kiện. Hỏi chi nhánh về lịch hiện tại.','https://www.greenvillelibrary.org/')
      ]},
    {name:'Spartanburg',state:'South Carolina',
      offline:[
        p('Spartanburg County Adult Education · ESL','Spartanburg County Adult Education','Chương trình người lớn toàn hạt, có lớp ESL. Gọi văn phòng để hỏi lịch ghi danh và orientation.','https://www.spartanburg7.org/o/adulteducation/page/program-information/',{phone:'864-594-4428',address:'1475 Skylyn Drive, Spartanburg, SC 29307'})
      ],
      community:[
        p('Spartanburg County Public Libraries · học tiếng Anh','Spartanburg County Public Libraries','Thư viện liệt kê nơi học tiếng Anh và lớp quốc tịch tại Spartanburg, gồm Adult Learning Center và English Crossing.','https://www.spartanburglibraries.org/Using-the-Library/Collections/Government-and-Law-Collections/Immigration-and-Citizenship-Resources')
      ]}
  ],
  'SC:Rock Hill':[{name:'Rock Hill',state:'South Carolina',
    offline:[
      p('Rock Hill Adult Education · ESOL','Rock Hill Schools','Có lớp ESOL, GED và giáo dục cơ bản. Từ 17 tuổi, cần giấy tờ tùy thân South Carolina còn hạn. Ghi danh năm học 2026–2027 bắt đầu 10/8/2026, phí $40.','https://adulted.rock-hill.k12.sc.us/classes/class-information',{phone:'803-981-1375',address:'501 Belleview Road, Rock Hill, SC 29730'})
    ],
    community:[
      p('York County Library · học ngôn ngữ','York County Library','Thư viện chính tại Rock Hill cho mượn tài liệu và có Mango Languages với thẻ thư viện. Hỏi thủ thư về nhóm luyện nói hiện tại.','https://www.yclibrary.org/online-learning',{phone:'803-981-5858',address:'138 East Black Street, Rock Hill, SC 29730'})
    ]}],
  'SC:Columbia':[{name:'Columbia',state:'South Carolina',
    offline:[
      p('Richland One Adult Education · ESL','Richland School District One','Đăng ký ESL bằng mẫu tiền đăng ký trên trang ESL Class Info. Mang giấy tờ tùy thân có ảnh, không mang trẻ em; đăng ký có thể mất 2–3 giờ. Lớp xuân bắt đầu ngày 12 tháng 1. Có lớp sáng thứ Hai–thứ Năm và tối thứ Ba–thứ Năm.','https://www.richlandone.org/departments/adult-education/esl-class-info',{phone:'803-343-2935 ext. 85219'}),
      p('Richland Two Adult Education · ESL','Richland School District Two','Lớp ESL survival và kỹ năng quốc tịch. Lớp sáng tại Windsor United Methodist Church miễn phí và có giữ trẻ; lớp tối tại W.R. Rogers Center thu phí ghi danh $25.','https://www.aec.richland2.org/academics/english-as-second-language',{phone:'803-736-8787',address:'750 Old Clemson Road'}),
      p('District Five Adult Education · ESL','School District Five of Lexington and Richland Counties','Lớp ESL cấp 1–3 vào buổi sáng thứ Hai, Tư và Năm tại Ashland United Methodist Church. Gọi văn phòng hoặc điền mẫu tiền đăng ký; phí đăng ký $60 cho lớp từ tháng 9 đến tháng 5.','https://adulted.lexrich5.org/student-information/esl',{phone:'803-476-8230',address:'2600 Ashland Road, Columbia, SC 29210'})
    ],
    community:[
      p('Richland Library · Let’s Speak English','Richland Library','Buổi luyện nói tiếng Anh trực tuyến qua Zoom, dành cho người lớn. Buổi đã công bố ngày 7 tháng 1 năm 2027, 11 giờ–12 giờ trưa.','https://www.richlandlibrary.com/event/2027-01-07/lets-speak-english')
    ]}],
  'SC:Charleston':[{name:'Charleston',state:'South Carolina',
    offline:[
      p('Charleston Adult Education · ESL','Charleston County School District','Lớp ESL và English literacy cho người lớn, có lớp tại Trident Tech Palmer Campus và lớp trực tuyến. Gọi số ESL tại Palmer hoặc văn phòng Adult Education để đăng ký.','https://sites.google.com/charleston.k12.sc.us/charlestonadulteducation/classes/esl-english-literacy',{phone:'843-574-1898',address:'66 Columbus Street, Charleston, SC'}),
      p('Trident Literacy Association · ESOL','Trident Literacy Association','Người từ 18 tuổi điền mẫu đăng ký, vào danh sách chờ, rồi dự orientation và làm bài xếp lớp. Học phí $400 mỗi kỳ cộng $45 sách; có học bổng và trả góp. Lớp tại Rivers Avenue, North Charleston.','https://www.tridentlit.org/programs/esol-classes',{phone:'843-747-2223',address:'6185-D Rivers Avenue, North Charleston, SC 29406'})
    ],
    community:[
      p('Charleston Adult Education và thư viện hạt','Charleston County School District','Trang ESL của Adult Education ghi chương trình hợp tác với Charleston County Public Library. Hỏi Adult Education hoặc thư viện về điểm học gần nhà.','https://sites.google.com/charleston.k12.sc.us/charlestonadulteducation/classes/esl-english-literacy',{phone:'843-745-2871'})
    ]}],
  'GA:Atlanta–Gwinnett County':[
    {name:'Atlanta',state:'Georgia',
      offline:[
        p('Atlanta Public Schools · Adult Education ESL','Atlanta Public Schools','Lớp ESL và quốc tịch miễn phí tại khu Atlanta/Fulton. Từ 16 tuổi và không còn học trung học. Chọn ngày orientation trên form đăng ký, mang giấy tờ hợp lệ đến Instructional Service Center. APS không có lớp ESL trực tuyến.','https://www.atlantapublicschools.us/about/departments/division-of-schools/adult-education',{phone:'404-802-3540',address:'433 Peeples St SW, Atlanta, GA 30310'}),
        p('Georgia Piedmont Technical College · ESL','Georgia Piedmont Technical College','Lớp ESL miễn phí mọi trình độ, trực tiếp hoặc trực tuyến. Lớp trực tiếp có tại Paul M. Starnes Center ở Clarkston. Gọi Adult Education hoặc điền inquiry form.','https://www.gptc.edu/adult-education/english-as-a-second-language',{phone:'404-297-9522 ext. 4011',address:'1085 Montreal Road, Clarkston, GA 30021'}),
        p('Catholic Charities Atlanta · English Language Instruction','Catholic Charities Atlanta','Lớp tiếng Anh miễn phí cho người lớn, mở quanh năm tại nhiều điểm khu Atlanta. Điền form trên trang chương trình, email adulted@ccatlanta.org hoặc gọi để hỏi lớp sắp tới.','https://catholiccharitiesatlanta.org/services/educational-services/',{phone:'404-920-7754',address:'2305 Parklake Drive, Suite 150, Building 9, Atlanta, GA 30345'})
      ],
      community:[
        p('Fulton County Library · Adult Learning','Fulton County Library System','Thư viện có Mango Languages với khóa ESL và lớp học ngôn ngữ tại một số chi nhánh. Xem trang sự kiện để biết lớp gần nhà. Central Library ở Atlanta là điểm bắt đầu.','https://www.fulcolibrary.org/resources/adultlearn/',{phone:'404-612-8700',address:'1 Margaret Mitchell Square NW, Atlanta, GA 30303'}),
        p('Fulton County Library · lịch lớp ESL','Fulton County Library System','Một số chi nhánh có lớp ESL hoặc hội thoại. Xem lịch sự kiện thư viện để biết ngày lớp hiện tại.','https://fulcolibrary.bibliocommons.com/v2/events',{phone:'404-612-8700'})
      ]},
    {name:'Lawrenceville',state:'Georgia',
      offline:[
        p('Gwinnett Tech · ESL Adult Education','Gwinnett Technical College','Lớp ESL miễn phí từ cơ bản đến trung cấp; cần giấy tờ. Điền Interest Form; buổi ghi danh chỉ tổ chức tại Lawrenceville Campus, không mang trẻ em.','https://gwinnetttech.edu/adult-education/esl/',{phone:'678-226-6702',address:'Building A, Room 812, 5150 Sugarloaf Parkway, Lawrenceville, GA 30043'}),
        p('Gwinnett Tech · ESL Continuing Education','Gwinnett Technical College','Lớp ESL trả phí từ mới bắt đầu đến nâng cao. Ai cũng có thể đăng ký, đóng học phí và bắt đầu học. Đây là lựa chọn khác với ESL Adult Education miễn phí.','https://gwinnetttech.edu/about-us/esl-options/',{phone:'770-962-7580',address:'5150 Sugarloaf Parkway, Lawrenceville, GA 30043'})
      ],
      community:[
        p('Gwinnett County Public Library · Language Learning','Gwinnett County Public Library','Thư viện có Basic English và Conversations in English, tại chỗ và trực tuyến. Tìm sự kiện trên lịch Language Learning rồi đăng ký.','https://gwinnettlibrary.com/language-learning/',{phone:'770-978-5154',address:'1001 Lawrenceville Highway, Lawrenceville, GA 30046'})
      ]},
    {name:'Duluth',state:'Georgia',
      offline:[
        p('Gwinnett Tech · ESL Adult Education','Gwinnett Technical College','Cư dân Duluth có thể học ESL Adult Education miễn phí nếu có giấy tờ. Điền Interest Form; đăng ký trực tiếp chỉ tại Lawrenceville Campus.','https://gwinnetttech.edu/adult-education/esl/',{phone:'678-226-6702',address:'5150 Sugarloaf Parkway, Lawrenceville, GA 30043'}),
        p('Gwinnett Tech · ESL Continuing Education','Gwinnett Technical College','Người lớn ở Duluth có thể đăng ký ESL Continuing Education trả phí. Xem trang ESL Options để chọn lớp.','https://gwinnetttech.edu/about-us/esl-options/',{phone:'770-962-7580',address:'5150 Sugarloaf Parkway, Lawrenceville, GA 30043'})
      ],
      community:[
        p('Duluth Branch · Language Learning','Gwinnett County Public Library','Thư viện có Basic English và Conversations in English. Xem lịch Language Learning và đăng ký nếu sự kiện yêu cầu.','https://gwinnettlibrary.com/language-learning/',{phone:'770-978-5154',address:'3180 Main Street, Duluth, GA 30096'})
      ]},
    {name:'Norcross',state:'Georgia',
      offline:[
        p('Gwinnett Tech · ESL Adult Education','Gwinnett Technical College','Người lớn ở Norcross có thể học ESL miễn phí qua Gwinnett Tech Adult Education nếu có giấy tờ. Điền Interest Form; đăng ký trực tiếp tại Lawrenceville Campus.','https://gwinnetttech.edu/adult-education/esl/',{phone:'678-226-6702',address:'5150 Sugarloaf Parkway, Lawrenceville, GA 30043'}),
        p('Gwinnett Tech · ESL Continuing Education','Gwinnett Technical College','Người lớn có thể đăng ký ESL Continuing Education trả phí từ mới bắt đầu đến nâng cao. Xem ESL Options để biết cách đăng ký.','https://gwinnetttech.edu/about-us/esl-options/',{phone:'770-962-7580',address:'5150 Sugarloaf Parkway, Lawrenceville, GA 30043'})
      ],
      community:[
        p('Norcross Branch · Language Learning','Gwinnett County Public Library','Thư viện có Basic English và Conversations in English. Xem lịch Language Learning rồi đăng ký nếu sự kiện yêu cầu.','https://gwinnettlibrary.com/language-learning/',{phone:'770-978-5154',address:'5735 Buford Highway, Norcross, GA 30071'})
      ]}
  ],
  'GA:Gainesville':[{name:'Gainesville',state:'Georgia',
    offline:[
      p('Lanier Technical College · Hall Adult Education ESL','Lanier Technical College','Lớp tiếng Anh miễn phí tại Hall County Campus, từ 16 tuổi. Đăng ký trực tuyến hoặc hẹn trung tâm, mang giấy tờ ảnh hợp lệ. Không chấp nhận visa du lịch hoặc consular ID. Buổi đăng ký mất khoảng 2–3 giờ.','https://www.laniertech.edu/adult-education/',{phone:'770-531-3370',address:'2535 Lanier Tech Dr, Gainesville, GA 30507'})
    ],
    community:[
      p('Hall County Library · Mango Languages','Hall County Library System','Người có thẻ thư viện Hall County có thể dùng Mango Languages để luyện hội thoại. Đến Gainesville HQ để làm thẻ và hỏi nhân viên về tài nguyên học ngôn ngữ.','https://www.hallcountylibrary.org/services/adults/digital_learning.php',{phone:'770-532-3311 ext. 3000',address:'127 Main Street NW, Gainesville, GA 30501'})
    ]}],
  'GA:Savannah':[{name:'Savannah',state:'Georgia',
    offline:[
      p('Savannah Tech · ESL','Savannah Technical College','Lớp ESL miễn phí, học tại chỗ hoặc trực tuyến. Từ 16 tuổi, phải sống hoặc làm việc tại Chatham, Effingham, Liberty hoặc Bryan. Đặt lịch ghi danh trực tiếp, mang giấy tờ ảnh gốc; không đăng ký tại campus nếu chưa có hẹn.','https://www.savannahtech.edu/workforce-training/adult-education-courses/english-as-a-second-language-esl/',{phone:'912-443-5700'})
    ],
    community:[
      p('Live Oak Public Libraries · Mango ESL','Live Oak Public Libraries','Thư viện có Mango Languages với khóa ESL khi dùng thẻ thư viện. Đến Bull Street Library để làm thẻ và hỏi mật khẩu GALILEO.','https://liveoakpl.org/resources/training',{phone:'912-652-3600',address:'2002 Bull Street, Savannah, GA 31401'})
    ]}],
  'CA:Westminster–Garden Grove':[
    {name:'Westminster',state:'California',
      offline:[
        p('Huntington Beach Adult School · ESL','Huntington Beach Adult School','Lớp ESL miễn phí tại Huntington Beach, Westminster và Costa Mesa. Điền ESL Enrollment Form 2026-27, rồi dự orientation và assessment. Văn phòng ESL ở Westminster High School; không nhận đăng ký qua thư.','https://www.hbas.edu/apps/pages/index.jsp?uREC_ID=1088900&type=d&pREC_ID=2397369',{phone:'714-894-1018',address:'14325 Goldenwest Street, Westminster, CA 92683'}),
        p('Coastline College · ESL','Coastline College','Có lớp ESL tín chỉ và noncredit, ngày và tối, tại Westminster-Le Jao Campus. Gọi văn phòng ESL, trở thành sinh viên Coastline, rồi gặp counselor để chọn lớp. Nhân viên nói tiếng Việt và tiếng Tây Ban Nha.','https://www.coastline.edu/academics/specialty-offerings/esl-program.php',{phone:'714-431-3601',address:'14120 All American Way, Westminster, CA 92683'})
      ],
      community:[
        p('Westminster Library','OC Public Libraries','Chi nhánh Westminster có máy tính công cộng và bộ sưu tập tiếng Việt, Trung, Tây Ban Nha. Xem lịch chi nhánh hoặc hỏi thủ thư về chương trình học tiếng Anh hiện tại.','https://libraries.oc.gov/libraries/westminster',{phone:'714-893-5057',address:'8180 13th Street, Westminster, CA 92683'})
      ]},
    {name:'Garden Grove',state:'California',
      offline:[
        p('Garden Grove Adult Education · ESL','Garden Grove Adult Education Center','Lớp ESL miễn phí, từ Beginning ESL Literacy đến Advanced ESL. Phải dự orientation trực tiếp và làm CASAS. Đăng ký học kỳ mùa xuân mở ngày 28 tháng 12 năm 2026; chỗ có hạn.','https://www.ggae.org/apps/pages/index.jsp?uREC_ID=4446830&type=d&pREC_ID=2689148',{phone:'714-663-6291',address:'11262 Garden Grove Boulevard, Garden Grove, CA 92843'}),
        p('Coastline College · ESL tại Garden Grove Campus','Coastline College','Coastline có lớp ESL ban ngày và buổi tối tại Garden Grove Campus. Gọi văn phòng ESL, trở thành sinh viên Coastline, rồi gặp counselor để chọn lớp.','https://www.coastline.edu/academics/specialty-offerings/esl-program.php',{phone:'714-431-3601',address:'12901 Euclid Street, Garden Grove, CA 92840'})
      ],
      community:[
        p('OC Read · Garden Grove Chapman Library','OC Public Libraries / OC Read','Walk-in tutoring miễn phí tại Chapman Library, gồm luyện hội thoại tiếng Anh. Từ 16 tuổi, không cần hẹn; thứ Bảy 10 AM–12 PM.','https://read.oc.gov/learner',{phone:'714-566-3070',address:'9182 Chapman Avenue, Garden Grove, CA 92841'}),
        p('Garden Grove Chapman Library','OC Public Libraries','Chi nhánh Chapman có máy tính công cộng và bộ sưu tập tiếng Hàn, Tây Ban Nha, Việt. Walk-in tutoring OC Read diễn ra sáng thứ Bảy.','https://libraries.oc.gov/libraries/garden-grove-chapman',{phone:'714-539-2115',address:'9182 Chapman Avenue, Garden Grove, CA 92841'})
      ]}
  ],
  'CA:San Jose':[{name:'San Jose',state:'California',
    offline:[
      p('East Side Adult Education · ESL','East Side Union High School District','Hơn 45 lớp ESL tại Independence Adult Center, Overfelt Adult Center và điểm khác. Học viên mới gọi hoặc đến trung tâm để xếp lớp.','https://adulteducation.esuhsd.org/Departments/ESL---English-as-a-Second-Language/index.html',{phone:'408-928-9300',address:'625 Educational Park Drive, San Jose, CA 95133'}),
      p('Silicon Valley Adult Education · Learn English','Silicon Valley Adult Education','Lớp ESL miễn phí từ beginning đến advanced cho người lớn không nói tiếng Anh bản ngữ. Xem thông tin khóa học và đăng ký trên trang Learn English hoặc gọi văn phòng.','https://svae.metroed.net/Courses/Learn-English/index.html',{phone:'408-723-6450',address:'760 Hillsdale Avenue, San Jose, CA 95136'}),
      p('San José City College · ESL','San José City College','Có ESL tín chỉ và noncredit; lớp noncredit miễn phí. Nộp Noncredit Application qua CCC Apply, nhận student ID rồi đăng ký lớp.','https://sjcc.edu/dept/esl.aspx',{phone:'408-298-2181',address:'2100 Moorpark Avenue, San Jose, CA 95128'}),
      p('Evergreen Valley College · ESL','Evergreen Valley College','Nộp đơn để có student ID, làm Guided Self-Placement, hoàn thành orientation rồi đăng ký. EVC cũng có lớp ESL noncredit miễn phí tại thư viện Edenvale, Educational Park, Tully và SOMOS Mayfair.','https://www.evc.edu/academics/esl/',{phone:'408-274-7900',address:'3095 Yerba Buena Road, San Jose, CA 95135'})
    ],
    community:[
      p('San José Public Library · Learn English','San José Public Library','Thư viện có lớp tiếng Anh, câu lạc bộ hội thoại và kèm ESL miễn phí tại nhiều chi nhánh.','https://www.sjpl.org/lls/learn-english/',{phone:'408-808-2000',address:'150 E San Fernando St, San Jose, CA 95112'})
    ]}],
  'CA:Sacramento':[{name:'Sacramento',state:'California',
    offline:[
      p('Charles A. Jones Career and Education Center · ESL','Sacramento City Unified','Lớp ESL miễn phí, mọi trình độ. Đăng ký, làm bài CASAS, rồi ghi danh tại văn phòng.','https://caj.scusd.edu/p/~board/career-and-academic-programs/post/free-english-as-a-second-language-esl-wasc-accredited',{phone:'916-395-5800',address:'5451 Lemon Hill Avenue, Sacramento, CA 95824'}),
      p('Sacramento City College · ESL noncredit','Sacramento City College','Lớp ESL noncredit miễn phí cho người có tiếng mẹ đẻ không phải tiếng Anh hoặc lần đầu học ESL. Cần student ID, làm Guided Self-Placement, rồi đăng ký; có thể ghi danh qua điện thoại.','https://scc.losrios.edu/esl-placement',{phone:'916-558-2324',address:'3835 Freeport Boulevard, Sacramento, CA 95822'}),
      p('American River College · ESL','American River College','Lớp ESL tín chỉ cho người không nói tiếng Anh bản ngữ, hướng tới việc làm, chuyển tiếp hoặc lấy bằng. Liên hệ Language and Communication HomeBase để hỏi assessment và cách đăng ký.','https://arc.losrios.edu/academics/programs-majors/english-as-a-second-language',{phone:'916-484-8653',address:'4700 College Oak Drive, Sacramento, CA 95841'}),
      p('Capital Adult Education · ESL và quốc tịch','Capital Adult Education Regional Consortium','Consortium liệt kê lớp ESL và luyện thi quốc tịch cho người lớn vùng Sacramento. Xem chương trình, rồi liên hệ trực tiếp trường muốn học để hỏi cách ghi danh.','https://www.capitaladulted.org/esl-citizenship')
    ],
    community:[
      p('Sacramento Public Library · English Language Learning','Sacramento Public Library','Thư viện có nhóm hội thoại tiếng Anh tại chỗ và trên Zoom, cùng kèm người lớn gồm ESL.','https://www.saclibrary.org/explore-services/english-language-learning',{phone:'916-264-2920',address:'828 I Street, Sacramento, CA 95814'}),
      p('Sacramento Public Library · English Conversation Group tại Southgate','Sacramento Public Library','Nhóm luyện nói tiếng Anh miễn phí, mọi trình độ. Có buổi tại Southgate Library và buổi trực tuyến; xem lịch sự kiện thư viện.','https://engage.saclibrary.org/event/14840687',{address:'6132 66th Avenue, Sacramento, CA 95823'})
    ]}],
  'CA:Fresno':[{name:'Fresno',state:'California',
    offline:[
      p('Fresno Adult School · ESL','Fresno Adult School','Lớp ESL và luyện thi quốc tịch tại César E. Chávez Adult Education Center, cùng một số trường K-12 trong Fresno Unified. Gọi ESL Desk để hỏi lịch và cách ghi danh.','https://www.fas.edu/english-as-a-second-language/',{phone:'559-457-6000',address:'2500 Stanislaus St, Fresno, CA 93721'}),
      p('Fresno City College · English for Multilingual Students','Fresno City College','Có lớp EMLS tín chỉ và noncredit cho người có tiếng mẹ đẻ không phải tiếng Anh. Làm Guided Student Self-Placement, chọn lớp với counselor rồi đăng ký. Lớp noncredit không thu học phí nhưng vẫn có health fee và ASB fee.','https://www.fresnocitycollege.edu/student-services/programs/adult-edu/emls.html',{phone:'559-442-5717',address:'1101 East University Ave, Fresno, CA 93741'})
    ],
    community:[
      p('Fresno County Public Library · Literacy','Fresno County Public Library','Có kèm đọc viết, nhóm English for Anyone, conversation groups và nhóm ôn quốc tịch. Gọi Literacy Coordinator để đăng ký.','https://www.fresnolibrary.org/literacy/',{phone:'559-600-9240',address:'2420 Mariposa St, Fresno, CA 93721'})
    ]}],
  'TN:Nashville':[{name:'Nashville',state:'Tennessee',
    offline:[
      p('NICE · Adult Education','Nashville International Center for Empowerment','Lớp tiếng Anh miễn phí. Phải đăng ký trực tiếp, từ 18 tuổi và cư trú tại Tennessee. Đăng ký trên trang lớp hoặc gọi văn phòng.','https://www.empowernashville.org/class/',{phone:'615-315-9681',address:'417 Welshwood Drive, Ste. 100, Nashville, TN 37211'}),
      p('The Branch of Nashville · English Classes','The Branch of Nashville','Đang nhận ghi danh học kỳ tháng 1–tháng 5 năm 2027. Đặt lịch kiểm tra xếp lớp rồi hoàn tất mẫu đăng ký. Lớp truyền thống $100 mỗi kỳ; lớp tại Southeast Nashville Public Library miễn phí cho cư dân Davidson County.','https://www.thebranchofnashville.org/english-classes/',{phone:'615-752-5941',address:'41 Tusculum Road, Antioch, TN 37013'}),
      p('Nashville State Community College · ESL','Nashville State Community College','Nộp đơn Nashville State, làm English Language Placement Test miễn phí, rồi ghi danh sau khi gặp cố vấn. Chương trình dạy từ vựng và kỹ năng tiếng Anh học thuật.','https://www.nscc.edu/admissions/how-to-apply/esl-students.php',{phone:'615-246-6692',address:'120 White Bridge Pike, Nashville, TN 37209'})
    ],
    community:[
      p('Nashville Public Library · Free English Classes','Nashville Public Library','Thư viện hợp tác với NICE và The Branch mở lớp tiếng Anh miễn phí tại chi nhánh và trung tâm cộng đồng. Học 18 tuần, 2 buổi mỗi tuần; phải đăng ký và làm bài xếp lớp.','https://library.nashville.gov/adult-literacy/learners/free-english-classes',{phone:'615-880-2264'}),
      p('Nashville Public Library · Adult Literacy','Nashville Public Library','Có English Conversation Club và New Americans Corner tại các chi nhánh. Lịch lớp đối tác đăng trên trang Adult Literacy.','https://library.nashville.gov/adult-literacy',{phone:'615-880-2264'})
    ]}],
  'TN:Chattanooga':[{name:'Chattanooga',state:'Tennessee',
    offline:[
      p('Southeast TN Adult Education · ESL và IELCE','TCAT Athens / Southeast TN Adult Education','Chương trình phục vụ Hamilton County, có lớp ESL và IELCE. Gọi số miễn phí để hỏi lịch và đăng ký.','https://www.setnadulteducation.com/services51d356d8',{phone:'844-688-7944'}),
      p('Chattanooga State · ESL services','Chattanooga State Community College','Nhà trường hỗ trợ người học ESL bằng cố vấn, kèm, workshop ngôn ngữ và khóa ENGL 0900 không tín chỉ.','https://www.chattanoogastate.edu/english-as-second-language-esl',{phone:'423-697-4400',address:'4501 Amnicola Highway, Chattanooga, TN 37406'})
    ],
    community:[
      p('East Lake Community Center · ESL','City of Chattanooga','Lớp ESL mở cho cộng đồng, nhiều trình độ. Gọi trung tâm để đăng ký.','https://chattanooga.gov/things-to-do/calendar/esl-english-second-language',{phone:'423-643-6980',address:'3601 Dodds Ave, Chattanooga, TN 37407'})
    ]}],
  'TN:Memphis':[{name:'Memphis',state:'Tennessee',
    offline:[
      p('Southwest Tennessee Community College · ESL','Southwest Tennessee Community College','Có khóa ESL tín chỉ và lớp ESL không tín chỉ qua Workforce & Community Solutions. Làm bài xếp lớp rồi liên hệ cố vấn.','https://www.southwest.tn.edu/languages-literature/english-as-a-second-language-esl/',{phone:'901-333-4743',address:'5983 Macon Cove, Memphis, TN 38134'}),
      p('Literacy Mid-South · Adult Learning Program','Literacy Mid-South','Nhóm nhỏ 2–4 người học tiếng Anh tại thư viện gần nhà. Nhắn chữ English tới 901-460-3201 hoặc gọi để đặt lịch intake. Phí một lần $10, sau đó kèm cặp miễn phí.','https://www.literacymidsouth.org/adultlearningprogram',{phone:'901-327-6000'})
    ],
    community:[
      p('Memphis Public Libraries · Learn to Speak English','Memphis Public Libraries','Thư viện có buổi luyện nói tiếng Anh và lớp ESL người lớn tại một số chi nhánh, gồm Cordova và Officer Geoffrey Redd.','https://memphis.librarycalendar.com/event/learn-speak-english-56733',{phone:'901-415-2764'})
    ]}],
  "FL:Tampa": [
    {
      "name": "Tampa",
      "state": "Florida",
      "offline": [
        {
          "name": "Hillsborough Community College · ESL",
          "org": "Hillsborough Community College",
          "how": "Lớp ESL tín chỉ và không tín chỉ tại các campus Tampa. Làm bài xếp lớp rồi ghi danh qua Continuing Education.",
          "url": "https://www.hccfl.edu/academics/subjects/esl-english-second-language",
          "sourceLabel": "Hillsborough Community College · ESL",
          "phone": "813-253-7000",
          "address": "39 Columbia Dr, Tampa, FL 33606"
        },
        {
          "name": "Hillsborough County Adult Education · ESL",
          "org": "Hillsborough County Public Schools",
          "how": "Lớp ESL người lớn miễn phí hoặc giá thấp. Từ 16 tuổi, mang giấy tờ tùy thân đến buổi đăng ký.",
          "url": "https://www.hillsboroughschools.org/adultesol",
          "sourceLabel": "Hillsborough County Adult Education · ESL",
          "phone": "813-231-1863",
          "address": "5410 N 20th St, Tampa, FL 33610"
        }
      ],
      "community": [
        {
          "name": "Tampa-Hillsborough County Public Library · ESL",
          "org": "THPL",
          "how": "Thư viện có lớp hội thoại tiếng Anh và tài liệu học ngôn ngữ miễn phí. Xem lịch ESL trên trang sự kiện.",
          "url": "https://www.hcplc.org/",
          "sourceLabel": "Tampa-Hillsborough County Public Library · ESL",
          "phone": "813-273-3652",
          "address": "900 N Ashley Dr, Tampa, FL 33602"
        }
      ]
    }
  ],
  "FL:Orlando": [
    {
      "name": "Orlando",
      "state": "Florida",
      "offline": [
        {
          "name": "Valencia College · English for Academic Purposes",
          "org": "Valencia College",
          "how": "Chương trình EAP giúp vào cao đẳng. Làm bài xếp lớp tiếng Anh rồi gặp cố vấn để chọn lớp.",
          "url": "https://valenciacollege.edu/academics/programs/eap/",
          "sourceLabel": "Valencia College · English for Academic Purposes",
          "phone": "407-299-5000",
          "address": "1800 S Kirkman Rd, Orlando, FL 32811"
        },
        {
          "name": "Orange County Public Schools · Adult ESL",
          "org": "OCPS Adult Education",
          "how": "Lớp ESL người lớn tại nhiều điểm ở Orlando. Đăng ký tại trung tâm Adult Education, mang giấy tờ có ảnh.",
          "url": "https://www.ocps.net/departments/adult_education",
          "sourceLabel": "Orange County Public Schools · Adult ESL",
          "phone": "407-317-3200",
          "address": ""
        }
      ],
      "community": [
        {
          "name": "Orange County Library System · English Conversation",
          "org": "OCLS",
          "how": "Câu lạc bộ hội thoại tiếng Anh miễn phí tại một số chi nhánh. Không cần đăng ký trước trừ khi sự kiện ghi rõ.",
          "url": "https://www.ocls.info/",
          "sourceLabel": "Orange County Library System · English Conversation",
          "phone": "407-835-7323",
          "address": "101 E Central Blvd, Orlando, FL 32801"
        }
      ]
    }
  ],
  "VA:Falls Church": [
    {
      "name": "Falls Church",
      "state": "Virginia",
      "offline": [
        {
          "name": "Northern Virginia Community College · ESL",
          "org": "NOVA",
          "how": "Lớp ESL tín chỉ và không tín chỉ. Campus gần nhất gồm Alexandria và Annandale. Làm bài xếp lớp rồi ghi danh.",
          "url": "https://www.nvcc.edu/academics/esl/",
          "sourceLabel": "Northern Virginia Community College · ESL",
          "phone": "703-323-3000",
          "address": "8333 Little River Tpk, Annandale, VA 22003"
        },
        {
          "name": "Falls Church City Public Schools · Adult ESL",
          "org": "FCCPS",
          "how": "Lớp ESL người lớn cho cư dân Falls Church. Liên hệ Community Education để hỏi lịch và phí.",
          "url": "https://www.fccps.org/",
          "sourceLabel": "Falls Church City Public Schools · Adult ESL",
          "phone": "703-248-5600",
          "address": "800 W Broad St, Falls Church, VA 22046"
        }
      ],
      "community": [
        {
          "name": "Mary Ellen Henderson Library · Language Learning",
          "org": "Falls Church Library",
          "how": "Thư viện thành phố có tài liệu học tiếng Anh và sự kiện hội thoại. Xem lịch trên trang thư viện.",
          "url": "https://www.fallschurchva.gov/188/Library",
          "sourceLabel": "Mary Ellen Henderson Library · Language Learning",
          "phone": "703-248-5030",
          "address": "300 Park Ave, Falls Church, VA 22046"
        }
      ]
    }
  ],
  "VA:Annandale": [
    {
      "name": "Annandale",
      "state": "Virginia",
      "offline": [
        {
          "name": "Northern Virginia Community College · Annandale ESL",
          "org": "NOVA Annandale",
          "how": "Campus Annandale dạy ESL từ cơ bản đến học thuật. Nộp đơn NOVA, thi xếp lớp, rồi chọn lớp với cố vấn.",
          "url": "https://www.nvcc.edu/annandale/",
          "sourceLabel": "Northern Virginia Community College · Annandale ESL",
          "phone": "703-323-3000",
          "address": "8333 Little River Tpk, Annandale, VA 22003"
        },
        {
          "name": "Fairfax County Public Schools · Adult ESL",
          "org": "FCPS Adult and Community Education",
          "how": "Lớp ESL người lớn toàn Fairfax County, gồm điểm gần Annandale. Đăng ký trên trang ACE; có lớp tối.",
          "url": "https://www.fcps.edu/academics/adult-education",
          "sourceLabel": "Fairfax County Public Schools · Adult ESL",
          "phone": "703-658-2700",
          "address": ""
        }
      ],
      "community": [
        {
          "name": "Richard Byrd Library · ESL và hội thoại",
          "org": "Fairfax County Public Library",
          "how": "Chi nhánh Annandale có lớp luyện nói tiếng Anh và tài liệu ngôn ngữ. Xem lịch sự kiện thư viện.",
          "url": "https://www.fairfaxcounty.gov/library/branches/richard-byrd",
          "sourceLabel": "Richard Byrd Library · ESL và hội thoại",
          "phone": "703-256-2133",
          "address": "7250 Commerce St, Springfield, VA 22150"
        }
      ]
    }
  ],
  "GA:Duluth": [
    {
      "name": "Duluth",
      "state": "Georgia",
      "offline": [
        {
          "name": "Gwinnett Tech · ESL Adult Education",
          "org": "Gwinnett Technical College",
          "how": "Cư dân Duluth có thể học ESL Adult Education miễn phí nếu có giấy tờ. Điền Interest Form; đăng ký trực tiếp chỉ tại Lawrenceville Campus.",
          "url": "https://gwinnetttech.edu/adult-education/esl/",
          "sourceLabel": "Gwinnett Tech · ESL Adult Education",
          "phone": "678-226-6702",
          "address": "5150 Sugarloaf Parkway, Lawrenceville, GA 30043"
        },
        {
          "name": "Gwinnett Tech · ESL Continuing Education",
          "org": "Gwinnett Technical College",
          "how": "Người lớn ở Duluth có thể đăng ký ESL Continuing Education trả phí. Xem trang ESL Options để chọn lớp.",
          "url": "https://gwinnetttech.edu/about-us/esl-options/",
          "sourceLabel": "Gwinnett Tech · ESL Continuing Education",
          "phone": "770-962-7580",
          "address": "5150 Sugarloaf Parkway, Lawrenceville, GA 30043"
        }
      ],
      "community": [
        {
          "name": "Duluth Branch · Language Learning",
          "org": "Gwinnett County Public Library",
          "how": "Thư viện có Basic English và Conversations in English. Xem lịch Language Learning và đăng ký nếu sự kiện yêu cầu.",
          "url": "https://gwinnettlibrary.com/language-learning/",
          "sourceLabel": "Duluth Branch · Language Learning",
          "phone": "770-978-5154",
          "address": "3180 Main Street, Duluth, GA 30096"
        }
      ]
    }
  ],
  "GA:Norcross": [
    {
      "name": "Norcross",
      "state": "Georgia",
      "offline": [
        {
          "name": "Gwinnett Tech · ESL Adult Education",
          "org": "Gwinnett Technical College",
          "how": "Người lớn ở Norcross có thể học ESL miễn phí qua Gwinnett Tech Adult Education nếu có giấy tờ. Điền Interest Form; đăng ký trực tiếp tại Lawrenceville Campus.",
          "url": "https://gwinnetttech.edu/adult-education/esl/",
          "sourceLabel": "Gwinnett Tech · ESL Adult Education",
          "phone": "678-226-6702",
          "address": "5150 Sugarloaf Parkway, Lawrenceville, GA 30043"
        },
        {
          "name": "Gwinnett Tech · ESL Continuing Education",
          "org": "Gwinnett Technical College",
          "how": "Người lớn có thể đăng ký ESL Continuing Education trả phí từ mới bắt đầu đến nâng cao. Xem ESL Options để biết cách đăng ký.",
          "url": "https://gwinnetttech.edu/about-us/esl-options/",
          "sourceLabel": "Gwinnett Tech · ESL Continuing Education",
          "phone": "770-962-7580",
          "address": "5150 Sugarloaf Parkway, Lawrenceville, GA 30043"
        }
      ],
      "community": [
        {
          "name": "Norcross Branch · Language Learning",
          "org": "Gwinnett County Public Library",
          "how": "Thư viện có Basic English và Conversations in English. Xem lịch Language Learning rồi đăng ký nếu sự kiện yêu cầu.",
          "url": "https://gwinnettlibrary.com/language-learning/",
          "sourceLabel": "Norcross Branch · Language Learning",
          "phone": "770-978-5154",
          "address": "5735 Buford Highway, Norcross, GA 30071"
        }
      ]
    }
  ],
  "AZ:Phoenix": [
    {
      "name": "Phoenix",
      "state": "Arizona",
      "offline": [
        {
          "name": "Phoenix College · ESL",
          "org": "Phoenix College / Maricopa",
          "how": "Lớp ESL tín chỉ và không tín chỉ. Làm bài xếp lớp rồi ghi danh qua Maricopa. Có lớp ngày và tối.",
          "url": "https://www.phoenixcollege.edu/academics/programs/english-second-language-esl",
          "sourceLabel": "Phoenix College · ESL",
          "phone": "602-285-7777",
          "address": "1202 W Thomas Rd, Phoenix, AZ 85013"
        },
        {
          "name": "Rio Salado College · ESL",
          "org": "Rio Salado College",
          "how": "ESL linh hoạt, nhiều lớp trực tuyến. Phù hợp người đang đi làm tại Phoenix.",
          "url": "https://www.riosalado.edu/academics/languages/english-second-language",
          "sourceLabel": "Rio Salado College · ESL",
          "phone": "480-517-8000",
          "address": ""
        }
      ],
      "community": [
        {
          "name": "Phoenix Public Library · English Conversation",
          "org": "Phoenix Public Library",
          "how": "Câu lạc bộ hội thoại tiếng Anh miễn phí tại nhiều chi nhánh. Xem lịch Adult Services.",
          "url": "https://www.phoenixpubliclibrary.org/",
          "sourceLabel": "Phoenix Public Library · English Conversation",
          "phone": "602-262-4636",
          "address": "1221 N Central Ave, Phoenix, AZ 85004"
        }
      ]
    }
  ],
  "AZ:Chandler": [
    {
      "name": "Chandler",
      "state": "Arizona",
      "offline": [
        {
          "name": "Chandler-Gilbert Community College · ESL",
          "org": "CGCC / Maricopa",
          "how": "Lớp ESL tại campus Chandler. Làm bài xếp lớp Maricopa rồi ghi danh. Có lớp tối cho người đi làm.",
          "url": "https://www.cgc.edu/academics/languages",
          "sourceLabel": "Chandler-Gilbert Community College · ESL",
          "phone": "480-732-7000",
          "address": "2626 E Pecos Rd, Chandler, AZ 85225"
        },
        {
          "name": "Chandler Adult Education · ESL",
          "org": "Chandler Unified School District",
          "how": "Lớp ESL người lớn của học khu. Liên hệ Community Education để đăng ký và hỏi phí.",
          "url": "https://www.cusd80.com/",
          "sourceLabel": "Chandler Adult Education · ESL",
          "phone": "480-812-7000",
          "address": ""
        }
      ],
      "community": [
        {
          "name": "Chandler Public Library · English Conversation",
          "org": "Chandler Public Library",
          "how": "Thư viện có buổi luyện nói tiếng Anh và tài liệu ngôn ngữ miễn phí. Xem lịch sự kiện chi nhánh Downtown và Hamilton.",
          "url": "https://www.chandlerlibrary.org/",
          "sourceLabel": "Chandler Public Library · English Conversation",
          "phone": "480-782-2800",
          "address": "22 S Delaware St, Chandler, AZ 85225"
        }
      ]
    }
  ]

};
export function englishFor(state,catalogCity){return cityEnglish[state+':'+catalogCity]||null}
