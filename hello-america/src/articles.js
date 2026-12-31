/** Topic articles summarized from official U.S. government sources. Retrieved 2026-12-26. */
export const retrieved='2026-12-26';

const src=(label,url)=>({label,url});

export const articles={
 'Công việc trong nhà máy':{
  chapter:'career',title:'Công việc trong nhà máy',tag:'Sản xuất',cover:'manufacturing',
  question:true,
  sections:[
   ['Công việc thường làm','gears','honey',[
    'Người lắp ráp và chế tạo dùng dụng cụ cầm tay hoặc máy để ghép các bộ phận thành sản phẩm hoàn chỉnh.',
    'Việc thường gặp: đọc bản vẽ, căn chỉnh linh kiện, kiểm tra lỗi, giữ khu vực làm việc sạch và an toàn.'
   ]],
   ['Yêu cầu tuyển dụng','id','sky',[
    'BLS cho biết hầu hết vị trí cần bằng tốt nghiệp trung học hoặc tương đương.',
    'Người mới thường được đào tạo tại chỗ vài tháng; một số việc lắp ráp nâng cao cần thêm kinh nghiệm.'
   ]],
   ['Ca làm việc và lương','calendar','lilac',[
    'Hầu hết làm toàn thời gian. Một số nhà máy có ca tối, cuối tuần hoặc ca đêm.',
    'Lương trung vị toàn quốc của assemblers and fabricators là $45,450/năm ($21.85/giờ) vào tháng 5/2025.'
   ]]
  ],
  sources:[
   src('BLS Occupational Outlook Handbook: Assemblers and Fabricators','https://www.bls.gov/ooh/production/assemblers-and-fabricators.htm')
  ]
 },
 'Hãng gà / chế biến thực phẩm':{
  chapter:'career',title:'Hãng gà / chế biến thực phẩm',tag:'Chế biến thực phẩm',cover:'manufacturing',
  sections:[
   ['Công việc thường làm','gears','honey',[
    'Công nhân cắt thịt, gia cầm và thủy sản dùng tay hoặc dao để cắt và tỉa sản phẩm trên dây chuyền.',
    'Công nhân vận hành máy chế biến thực phẩm nạp nguyên liệu, theo dõi nhiệt độ và kiểm tra chất lượng mẻ hàng.'
   ]],
   ['An toàn lao động','id','sky',[
    'OSHA nêu rủi ro phổ biến: tiếng ồn lớn, máy móc nguy hiểm, sàn trơn, rối loạn cơ xương và hóa chất như ammonia.',
    'Người lao động cần thiết bị bảo hộ, lối thoát hiểm không bị khóa, và được dùng nhà vệ sinh khi cần.'
   ]],
   ['Lương và ca làm','calendar','lilac',[
    'Lương trung vị meat, poultry, and fish cutters and trimmers là $38,300/năm ($18.41/giờ) theo OEWS tháng 5/2025.',
    'Lương trung vị food processing equipment workers là $41,230/năm. Ca sớm, tối hoặc đêm là phổ biến vì lịch sản xuất.'
   ]]
  ],
  sources:[
   src('CareerOneStop / BLS OEWS: Meat, Poultry, and Fish Cutters and Trimmers','https://www.careeronestop.org/Toolkit/Careers/Occupations/occupation-profile.aspx?keyword=Meat,%20Poultry,%20and%20Fish%20Cutters%20and%20Trimmers&onetcode=51302200'),
   src('BLS: Food Processing Equipment Workers','https://www.bls.gov/ooh/production/food-and-tobacco-processing-workers.htm'),
   src('OSHA: Poultry Processing','https://www.osha.gov/poultry-processing')
  ]
 },
 'Kho vận và giao hàng':{
  chapter:'career',title:'Kho vận và giao hàng',tag:'Kho vận và giao hàng',cover:'manufacturing',
  sections:[
   ['Công việc thường làm','gears','honey',[
    'Hand laborers and material movers di chuyển hàng hóa, đóng gói, xếp kệ và chuẩn bị đơn hàng.',
    'Nhiều người làm trong kho, nhà máy, cửa hàng bán buôn hoặc bán lẻ.'
   ]],
   ['Yêu cầu tuyển dụng','id','sky',[
    'BLS: thường không cần bằng cấp chính thức; đào tạo tại chỗ khoảng 1 tháng hoặc ngắn hơn.',
    'Công việc đòi hỏi đứng lâu, nâng hàng và theo dõi số lượng hoặc mã kiện hàng.'
   ]],
   ['Lương và lịch làm','calendar','lilac',[
    'Lương trung vị toàn quốc là $38,220/năm ($18.38/giờ) vào tháng 5/2025.',
    'Hầu hết làm toàn thời gian, nhưng việc bán thời gian cũng phổ biến. Lịch có thể gồm đêm và cuối tuần.'
   ]]
  ],
  sources:[
   src('BLS: Hand Laborers and Material Movers','https://www.bls.gov/ooh/transportation-and-material-moving/hand-laborers-and-material-movers.htm')
  ]
 },
 'Siêu thị và bán lẻ':{
  chapter:'career',title:'Siêu thị và bán lẻ',tag:'Siêu thị và bán lẻ',cover:'manufacturing',
  sections:[
   ['Công việc thường làm','gears','honey',[
    'Nhân viên bán lẻ bán hàng cho khách. Thu ngân quét hàng, nhận thanh toán và trả lại tiền thừa.',
    '30% việc thu ngân nằm ở cửa hàng thực phẩm và đồ uống, theo BLS.'
   ]],
   ['Yêu cầu tuyển dụng','id','sky',[
    'Thường không cần bằng cấp chính thức; một số nơi thích ứng viên có bằng trung học.',
    'Cần kỹ năng giao tiếp, đứng lâu và làm việc với máy quét hoặc máy tính tiền.'
   ]],
   ['Lương và lịch làm','calendar','lilac',[
    'Lương trung vị retail sales workers là $35,560/năm ($17.10/giờ); cashiers là $32,880/năm ($15.81/giờ) vào tháng 5/2025.',
    'Lịch có thể gồm tối, cuối tuần và ngày lễ. Việc bán thời gian phổ biến với thu ngân.'
   ]]
  ],
  sources:[
   src('BLS: Retail Sales Workers','https://www.bls.gov/ooh/sales/retail-sales-workers.htm'),
   src('BLS: Cashiers','https://www.bls.gov/ooh/sales/cashiers.htm')
  ]
 },
 'Việc làm tại trường học':{
  chapter:'career',title:'Việc làm tại trường học',tag:'Việc hỗ trợ tại trường',cover:'manufacturing',
  sections:[
   ['Trợ giảng','gears','honey',[
    'Teacher assistants hỗ trợ giáo viên: ôn bài, giữ trật tự, điểm danh và giám sát học sinh.',
    '72% việc làm nằm ở trường tiểu học và trung học công lập địa phương.'
   ]],
   ['Nhân viên vệ sinh trường','id','sky',[
    'Janitors and building cleaners giữ trường học sạch sẽ, đổ rác, lau sàn và báo cáo hư hỏng.',
    '17% việc làm nằm trong educational services.'
   ]],
   ['Yêu cầu và lương','calendar','lilac',[
    'Trợ giảng trường công thường cần ít nhất 2 năm đại học hoặc bằng associate. Lương trung vị $36,780/năm (5/2025).',
    'Nhân viên vệ sinh thường không cần bằng cấp chính thức. Lương trung vị $36,840/năm ($17.71/giờ).'
   ]]
  ],
  sources:[
   src('BLS: Teacher Assistants','https://www.bls.gov/ooh/education-training-and-library/teacher-assistants.htm'),
   src('BLS: Janitors and Building Cleaners','https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm')
  ]
 },
 'High school':{
  chapter:'education',title:'Trường trung học',tag:'Trường trung học',cover:'manufacturing',
  sections:[
   ['Ghi danh','gears','honey',[
    'Giáo dục công lập do tiểu bang và học khu địa phương quản lý. Gia đình liên hệ học khu hoặc trường để biết giấy tờ ghi danh.',
    'USAGov hướng dẫn tìm chính quyền tiểu bang và địa phương để lấy thông tin dịch vụ công.'
   ]],
   ['Hỗ trợ học sinh học tiếng Anh','id','sky',[
    'Nếu có con đi học, trang chính phủ khuyên hỏi nhà trường về lớp tiếng Anh trong học khu.',
    'Bộ Giáo dục có văn phòng hỗ trợ học sinh đang học tiếng Anh.'
   ]],
   ['Nhu cầu đặc biệt','calendar','lilac',[
    'Trẻ từ 3 tuổi trở lên có thể được học khu đánh giá nhu cầu giáo dục đặc biệt, kể cả khi chưa đi học công.',
    'Dịch vụ giáo dục đặc biệt đủ điều kiện được cung cấp không thu phí gia đình.'
   ]]
  ],
  sources:[
   src('Cổng chính phủ: giáo dục','https://www.usa.gov/education'),
   src('Cổng chính phủ: chính quyền địa phương','https://www.usa.gov/state-local-governments'),
   src('Cổng chính phủ: giáo dục đặc biệt','https://www.usa.gov/special-education'),
   src('Cổng chính phủ: học tiếng Anh','https://www.usa.gov/learn-english')
  ]
 },
 'Community college':{
  chapter:'education',title:'Cao đẳng cộng đồng',tag:'Cao đẳng cộng đồng',cover:'manufacturing',
  sections:[
   ['Vai trò','gears','honey',[
    'Cao đẳng cộng đồng và trường nghề nằm trong hệ thống hỗ trợ học phí liên bang cùng với đại học.',
    'Trang chính phủ dẫn tới hỗ trợ học phí liên bang cho học sinh học trường nghề, cao đẳng cộng đồng và đại học.'
   ]],
   ['Học phí và hỗ trợ','id','sky',[
    'Hồ sơ xin hỗ trợ học phí liên bang là đơn miễn phí để xét học bổng, việc làm khi đang học và khoản vay.',
    'Học bổng Pell năm học 2026–27 tối đa $7,395 cho sinh viên đại học/cao đẳng đủ điều kiện.'
   ]],
   ['Cách so sánh trường','calendar','lilac',[
    'Bộ Giáo dục có trang so sánh trường và bảng điểm trường để so sánh học phí, ngành học và quy mô trường.',
    'Mỗi trường có công cụ ước tính học phí thực trả sau hỗ trợ.'
   ]]
  ],
  sources:[
   src('Cổng chính phủ: hồ sơ hỗ trợ học phí','https://www.usa.gov/fafsa'),
   src('Học bổng liên bang','https://studentaid.gov/understand-aid/types/grants'),
   src('Cổng chính phủ: ước tính học phí','https://www.usa.gov/estimate-college-cost'),
   src('Trang so sánh trường','https://nces.ed.gov/collegenavigator/')
  ]
 },
 'University':{
  chapter:'education',title:'Đại học',tag:'Đại học',cover:'manufacturing',
  sections:[
   ['Chuẩn bị hồ sơ','gears','honey',[
    'USAGov có mục Study in the U.S. về nộp đơn, tài chính và học đại học.',
    'College Scorecard và College Navigator giúp so sánh chi phí và kết quả tốt nghiệp.'
   ]],
   ['Hỗ trợ tài chính','id','sky',[
    'Sinh viên nộp FAFSA mỗi năm để được xét hỗ trợ liên bang, tiểu bang và của trường.',
    'Grant liên bang thường không phải hoàn trả, trừ một số trường hợp như rút học sớm.'
   ]],
   ['Mốc thời gian','calendar','lilac',[
    'USAGov: hạn liên bang FAFSA năm học 2026–27 là 30/6/2027.',
    'Nhiều tiểu bang có hạn riêng; nộp trễ hạn tiểu bang vẫn có thể xét hỗ trợ liên bang.'
   ]]
  ],
  sources:[
   src('USAGov: Study in the U.S.','https://www.usa.gov/study-in-us'),
   src('USAGov: FAFSA','https://www.usa.gov/fafsa'),
   src('Federal Student Aid: Apply','https://studentaid.gov/h/apply-for-aid/fafsa'),
   src('USAGov: Estimate college cost','https://www.usa.gov/estimate-college-cost')
  ]
 },
 'Học nghề':{
  chapter:'education',title:'Học nghề',tag:'Học nghề',cover:'manufacturing',
  sections:[
   ['Tìm chương trình','gears','honey',[
    'USAGov: hầu hết tiểu bang có chương trình đào tạo việc làm; bắt đầu từ trang labor department của tiểu bang.',
    'CareerOneStop của Bộ Lao động giúp tìm đào tạo, viết hồ sơ và chuẩn bị phỏng vấn.'
   ]],
   ['Chương trình liên bang','id','sky',[
    'Job Corps là chương trình nội trú miễn phí cho thanh niên 16–24 tuổi có thu nhập thấp.',
    'OCTAE thuộc Bộ Giáo dục phụ trách adult education, career and technical education và community college.'
   ]],
   ['Học phí nghề','calendar','lilac',[
    'FAFSA cũng dùng cho career school, không chỉ đại học 4 năm.',
    'Một số người nhận TANF có thể hỏi văn phòng địa phương về hỗ trợ đào tạo việc làm.'
   ]]
  ],
  sources:[
   src('USAGov: Free job training','https://www.usa.gov/job-training'),
   src('USAGov: Job Corps','https://www.usa.gov/agencies/job-corps'),
   src('USAGov: OCTAE','https://www.usa.gov/agencies/office-of-career-technical-and-adult-education'),
   src('USAGov: FAFSA','https://www.usa.gov/fafsa')
  ]
 },
 'Nhà ở':{
  chapter:'living',title:'Nhà ở',tag:'Nhà ở',cover:'manufacturing',
  sections:[
   ['Thuê nhà','gears','honey',[
    'HUD không trực tiếp cho thuê nhà. Public housing và Housing Choice Voucher do Public Housing Agency địa phương quản lý.',
    'Điều kiện voucher thường dựa trên thu nhập, quy mô hộ và tình trạng cư trú hợp lệ.'
   ]],
   ['Tìm hỗ trợ','id','sky',[
    'HUD có danh sách housing counselor được chứng nhận để tư vấn thuê nhà hoặc mua nhà.',
    'Nếu bị phân biệt đối xử về nhà ở, có thể nộp đơn với HUD FHEO hoặc gọi 1-800-669-9777.'
   ]],
   ['Chi phí tham khảo','calendar','lilac',[
    'Hồ sơ từng thành phố trong ứng dụng dùng tiền thuê trung vị ACS 2024, không phải giá một căn cụ thể.',
    'BLS: năm 2025, hộ gia đình Mỹ chi trung bình $27,790 cho nhà ở, bằng 33.9% tổng chi tiêu.'
   ]]
  ],
  sources:[
   src('HUD: Helping Americans / rental assistance','https://www.hud.gov/topics/rental_assistance'),
   src('U.S. Census Bureau ACS 2024 5-year','https://www.census.gov/programs-surveys/acs'),
   src('BLS Consumer Expenditures 2025','https://www.bls.gov/news.release/cesan.nr0.htm')
  ]
 },
 'Đi chợ':{
  chapter:'living',title:'Đi chợ',tag:'Đi chợ',cover:'manufacturing',
  sections:[
   ['Chi tiêu thực phẩm','gears','honey',[
    'BLS: năm 2025, hộ gia đình Mỹ chi trung bình $10,633 cho thực phẩm, trong đó $6,491 là food at home.',
    'Đây là mức trung bình toàn quốc, không phải hóa đơn của một gia đình cụ thể.'
   ]],
   ['SNAP / food stamps','id','sky',[
    'SNAP giúp hộ thu nhập thấp mua thực phẩm bằng thẻ EBT tại cửa hàng được chấp nhận.',
    'Phải nộp đơn tại tiểu bang đang sống. Từ 1/10/2026 đến 30/9/2027, hộ 4 người ở 48 bang lục địa có hạn thu nhập gộp $3,575/tháng.'
   ]],
   ['Ai có thể đủ điều kiện','calendar','lilac',[
    'USDA: SNAP chỉ dành cho công dân Mỹ và một số người không phải công dân hiện diện hợp pháp; người không có giấy tờ không đủ điều kiện.',
    'Một số người không phải công dân cần đã sống tại Mỹ ít nhất 5 năm, trừ các ngoại lệ như trẻ dưới 18 tuổi.'
   ]]
  ],
  sources:[
   src('BLS Consumer Expenditures 2025','https://www.bls.gov/news.release/cesan.nr0.htm'),
   src('USDA FNS: SNAP eligibility','https://www.fns.usda.gov/snap/recipient/eligibility')
  ]
 },
 'Đi lại':{
  chapter:'living',title:'Đi lại',tag:'Đi lại',cover:'manufacturing',
  sections:[
   ['Bằng lái và đăng ký xe','gears','honey',[
    'USAGov dẫn tới cơ quan DMV từng tiểu bang để lấy hoặc gia hạn bằng lái, đăng ký xe và làm Real ID.',
    'Quy định cụ thể khác nhau theo tiểu bang.'
   ]],
   ['Chi phí toàn quốc','id','sky',[
    'BLS: năm 2025, hộ gia đình chi trung bình $13,492 cho transportation, bằng 16.5% tổng chi tiêu.',
    'Trong đó gasoline and other fuels trung bình $2,503; other vehicle expenses $4,765.'
   ]],
   ['Khi có tranh chấp','calendar','lilac',[
    'Khiếu nại về vay mua xe gửi CFPB. Vấn đề an toàn xe gửi NHTSA.',
    'Hồ sơ thành phố trong ứng dụng cho biết tỷ lệ người đi làm bằng xe riêng hoặc phương tiện công cộng theo ACS.'
   ]]
  ],
  sources:[
   src('USAGov: State motor vehicle services','https://www.usa.gov/motor-vehicle-services'),
   src('BLS Consumer Expenditures 2025','https://www.bls.gov/news.release/cesan.nr0.htm'),
   src('USAGov: Car complaints','https://www.usa.gov/car-complaints')
  ]
 },
 'Thời tiết':{
  chapter:'living',title:'Thời tiết',tag:'Thời tiết',cover:'manufacturing',
  sections:[
   ['Nắng nóng','gears','honey',[
    'Ready.gov: nắng nóng cực đoan là trên 32°C trong ít nhất 2–3 ngày. Đây là thiên tai thời tiết gây nhiều ca tử vong nhất mỗi năm.',
    'Không để người hoặc thú nuôi trong xe đóng kín. Uống đủ nước, tìm nơi mát, gọi 9-1-1 nếu nghi heat stroke.'
   ]],
   ['Mùa đông','id','sky',[
    'Bão tuyết có thể cắt điện, sưởi và liên lạc. Cần đèn pin, chăn, nước và bình xăng đầy.',
    'Không dùng lò nướng hoặc bếp gas để sưởi nhà. Máy phát điện phải để ngoài trời, cách cửa sổ ít nhất 6 mét.'
   ]],
   ['Số liệu địa phương','calendar','lilac',[
    'Hồ sơ thành phố dùng NOAA Climate Normals 1991–2020: nhiệt độ trung bình năm, hè, đông và lượng mưa.',
    'Nếu không trả nổi tiền sưởi hoặc làm mát, Ready.gov dẫn tới chương trình LIHEAP.'
   ]]
  ],
  sources:[
   src('Ready.gov: Extreme Heat','https://www.ready.gov/heat'),
   src('Ready.gov: Winter Weather','https://www.ready.gov/winter-weather'),
   src('NOAA NCEI U.S. Climate Normals','https://www.ncei.noaa.gov/access/us-climate-normals/')
  ]
 },
 'Y tế và bảo hiểm':{
  chapter:'living',title:'Y tế và bảo hiểm',tag:'Y tế',cover:'manufacturing',
  sections:[
   ['Bảo hiểm Marketplace','gears','honey',[
    'Mọi gói Marketplace phải có 10 quyền lợi thiết yếu, gồm cấp cứu, nhập viện, thai sản, thuốc kê đơn và chăm sóc phòng ngừa.',
    'HealthCare.gov đang mở đăng ký bảo hiểm năm 2027. Gọi 1-800-318-2596 để được hỗ trợ.'
   ]],
   ['Người nhập cư','id','sky',[
    'HealthCare.gov: công dân, người mang quốc tịch Mỹ và người nhập cư hiện diện hợp pháp có thể mua bảo hiểm Marketplace nếu đủ điều kiện.',
    'Người không có giấy tờ không mua được bảo hiểm Marketplace, nhưng có thể nộp đơn hộ người thân đủ điều kiện.'
   ]],
   ['Chi phí tham khảo','calendar','lilac',[
    'BLS: năm 2025, hộ gia đình chi trung bình $6,470 cho healthcare, trong đó bảo hiểm y tế $4,310.',
    'Medicaid và CHIP là chương trình cho người thu nhập thấp; USAGov có hướng dẫn cách nộp đơn.'
   ]]
  ],
  sources:[
   src('HealthCare.gov: Coverage','https://www.healthcare.gov/coverage/'),
   src('HealthCare.gov: Get coverage','https://www.healthcare.gov/get-coverage/'),
   src('HealthCare.gov: Immigrants','https://www.healthcare.gov/immigrants/'),
   src('BLS Consumer Expenditures 2025','https://www.bls.gov/news.release/cesan.nr0.htm'),
   src('USAGov: Early childhood / Medicaid and CHIP','https://www.usa.gov/early-childhood')
  ]
 },
 'Lớp ESL':{
  chapter:'english',title:'Lớp tiếng Anh',tag:'Học tiếng Anh',cover:'manufacturing',
  sections:[
   ['Học trực tuyến','gears','honey',[
    'USAGov giới thiệu USALearns.org để học tiếng Anh bằng video và bài học trực tuyến.',
    'Có thể nghe hội thoại mẫu để luyện nghe nói.'
   ]],
   ['Học tại chỗ','id','sky',[
    'Tìm chương trình literacy và ESL gần nhà. Thư viện công cộng thường có lớp tiếng Anh.',
    'Phụ huynh có thể hỏi trường của con về lớp ESL trong học khu.'
   ]],
   ['Hỗ trợ thêm','calendar','lilac',[
    'National Literacy Directory giúp tìm lớp đọc viết tiếng Anh trực tiếp.',
    'USAGov: 1-844-USAGOV1 nếu cần người hướng dẫn tìm lớp.'
   ]]
  ],
  sources:[
   src('USAGov: Find courses to help you learn English','https://www.usa.gov/learn-english'),
   src('USAGov: Libraries','https://www.usa.gov/libraries-and-archives'),
   src('USAGov: Office of English Language Acquisition','https://www.usa.gov/agencies/english-language-acquisition-office')
  ]
 },
 'Tiếng Anh tại nơi làm việc':{
  chapter:'english',title:'Tiếng Anh tại nơi làm việc',tag:'Workplace English',cover:'manufacturing',
  sections:[
   ['Vì sao cần','gears','honey',[
    'Nhiều việc phổ biến với gia đình mới đến — lắp ráp, kho, thu ngân, trường học — yêu cầu nghe hướng dẫn an toàn và giao tiếp với quản lý.',
    'BLS mô tả các việc này cần làm theo quy trình, ghi chép và báo cáo sự cố.'
   ]],
   ['Luyện tập','id','sky',[
    'USALearns.org có bài học và hội thoại để luyện tiếng Anh dùng hàng ngày.',
    'CareerOneStop có hồ sơ nghề và video việc làm bằng tiếng Anh đơn giản.'
   ]],
   ['Quyền tại nơi làm','calendar','lilac',[
    'DOL Wage and Hour Division thực thi lương tối thiểu liên bang. Mức liên bang hiện là $7.25/giờ; nếu tiểu bang cao hơn thì được hưởng mức cao hơn.',
    'California có lương tối thiểu $16.90/giờ theo bảng DOL cập nhật 5/11/2026. Texas, North Carolina dùng $7.25; South Carolina, Tennessee và Georgia theo mức liên bang khi luật FLSA áp dụng.'
   ]]
  ],
  sources:[
   src('USAGov: Learn English','https://www.usa.gov/learn-english'),
   src('CareerOneStop','https://www.careeronestop.org/'),
   src('DOL: Minimum wage','https://www.dol.gov/general/topic/wages/minimumwage'),
   src('DOL: State minimum wage laws','https://www.dol.gov/agencies/whd/minimum-wage/state')
  ]
 },
 'Giao tiếp hàng ngày':{
  chapter:'english',title:'Giao tiếp hàng ngày',tag:'Daily life',cover:'manufacturing',
  sections:[
   ['Ở trường và thư viện','gears','honey',[
    'Thư viện công cộng có nhân viên hỗ trợ tìm tài liệu, máy tính và lớp tiếng Anh.',
    'Khi cần dịch vụ công, USAGov là cổng tìm cơ quan liên bang, tiểu bang và địa phương.'
   ]],
   ['Khi gọi cơ quan','id','sky',[
    'USAGov: 1-844-USAGOV1. HealthCare.gov: 1-800-318-2596. HUD counselor giúp hỏi về nhà ở.',
    'Nếu gặp cấp cứu, gọi 9-1-1. Ready.gov có trang tiếng Việt về nắng nóng và thời tiết mùa đông.'
   ]],
   ['Luyện mỗi ngày','calendar','lilac',[
    'USALearns.org phù hợp để luyện nghe các tình huống đời sống.',
    'Hỏi nhà trường, thư viện hoặc chương trình ESL địa phương về lớp giao tiếp.'
   ]]
  ],
  sources:[
   src('USAGov: Learn English','https://www.usa.gov/learn-english'),
   src('USAGov: Libraries','https://www.usa.gov/libraries-and-archives'),
   src('USAGov home','https://www.usa.gov/'),
   src('Ready.gov: Extreme Heat','https://www.ready.gov/heat')
  ]
 },
 'Chi phí sinh hoạt':{
  chapter:'finance',title:'Chi phí sinh hoạt',tag:'Living expenses',cover:'manufacturing',
  sections:[
   ['Mức trung bình toàn quốc','gears','honey',[
    'BLS: năm 2025, hộ gia đình Mỹ chi trung bình $81,905. Thu nhập trước thuế trung bình $110,847.',
    'Ba khoản lớn nhất: nhà ở 33.9%, đi lại 16.5%, thực phẩm 13.0%.'
   ]],
   ['Nhà ở và thực phẩm','id','sky',[
    'Chi nhà ở trung bình $27,790; thực phẩm $10,633; healthcare $6,470.',
    'Hồ sơ thành phố trong ứng dụng dùng tiền thuê và giá nhà trung vị ACS, sát địa phương hơn số trung bình toàn quốc.'
   ]],
   ['Cách dùng số liệu','calendar','lilac',[
    'Số BLS là trung bình của mọi consumer unit, không phải ngân sách bắt buộc.',
    'Hộ thu nhập thấp nhất chi trung bình $37,935; hộ thu nhập cao nhất $159,512.'
   ]]
  ],
  sources:[
   src('BLS Consumer Expenditures 2025','https://www.bls.gov/news.release/cesan.nr0.htm'),
   src('U.S. Census Bureau ACS','https://www.census.gov/programs-surveys/acs')
  ]
 },
 'Thu nhập và ngân sách':{
  chapter:'finance',title:'Thu nhập và ngân sách',tag:'Budget',cover:'manufacturing',
  sections:[
   ['Lập ngân sách','gears','honey',[
    'CFPB khuyên ghi mọi nguồn thu, theo dõi chi tiêu, ghi ngày đến hạn hóa đơn, rồi lập bảng ngân sách tháng.',
    'Ngân sách nên dùng thu nhập thực nhận sau thuế.'
   ]],
   ['Lương tối thiểu','id','sky',[
    'Lương tối thiểu liên bang là $7.25/giờ với người lao động thuộc FLSA.',
    'DOL cập nhật 5/11/2026: California $16.90; Texas và North Carolina $7.25; South Carolina, Tennessee không có luật riêng nên dùng mức liên bang khi FLSA áp dụng.'
   ]],
   ['Thu nhập địa phương','calendar','lilac',[
    'Hồ sơ thành phố dùng thu nhập hộ gia đình trung vị ACS 2024, không phải lương khởi điểm của một nghề.',
    'Lương theo nghề xem BLS Occupational Outlook Handbook hoặc OEWS.'
   ]]
  ],
  sources:[
   src('CFPB: Budgeting how-to','https://www.consumerfinance.gov/archive/blog/budgeting-how-to-create-a-budget-and-stick-with-it/'),
   src('CFPB monthly budget worksheet','https://files.consumerfinance.gov/f/documents/cfpb_well-being_monthly-budget.pdf'),
   src('DOL: Minimum wage','https://www.dol.gov/general/topic/wages/minimumwage'),
   src('DOL: State minimum wage laws','https://www.dol.gov/agencies/whd/minimum-wage/state')
  ]
 },
 'Chi phí sở hữu xe':{
  chapter:'finance',title:'Chi phí sở hữu xe',tag:'Vehicle costs',cover:'manufacturing',
  sections:[
   ['Các khoản chính','gears','honey',[
    'BLS 2025: vehicle purchases net outlay trung bình $5,023; gasoline $2,503; other vehicle expenses $4,765.',
    'Public and other transportation trung bình $1,199.'
   ]],
   ['Giấy tờ','id','sky',[
    'Bằng lái, đăng ký xe và Real ID làm tại DMV tiểu bang. USAGov có danh sách từng bang.',
    'Bảo hiểm xe thường do tiểu bang quản lý; hỏi cơ quan bảo hiểm hoặc DMV của bang đang sống.'
   ]],
   ['Khi mua xe','calendar','lilac',[
    'CFPB có hướng dẫn về khoản vay mua xe, những gì có thể thương lượng, và bảo hiểm đi kèm khoản vay.',
    'Khiếu nại về vay mua xe gửi CFPB.'
   ]]
  ],
  sources:[
   src('BLS Consumer Expenditures 2025','https://www.bls.gov/news.release/cesan.nr0.htm'),
   src('USAGov: State motor vehicle services','https://www.usa.gov/motor-vehicle-services'),
   src('CFPB: auto insurance options when financing a car','https://www.consumerfinance.gov/ask-cfpb/what-kind-of-auto-insurance-options-are-available-when-financing-a-car-en-731/'),
   src('USAGov: Car complaints','https://www.usa.gov/car-complaints')
  ]
 },
 'Ngân hàng và tín dụng':{
  chapter:'finance',title:'Ngân hàng và tín dụng',tag:'Banking and credit',cover:'manufacturing',
  sections:[
   ['Mở tài khoản','gears','honey',[
    'CFPB có checklist mở tài khoản checking hoặc savings tại ngân hàng hoặc credit union.',
    'Luật liên bang giới hạn thời gian ngân hàng được giữ tiền séc mới gửi.'
   ]],
   ['Bảo hiểm tiền gửi','id','sky',[
    'FDIC bảo hiểm ít nhất $250,000 mỗi người gửi, mỗi ngân hàng được bảo hiểm, mỗi loại sở hữu.',
    'Kiểm tra ngân hàng trên BankFind tại FDIC.gov hoặc gọi 1-877-275-3342.'
   ]],
   ['Hồ sơ tín dụng','calendar','lilac',[
    'CFPB: nên xem credit report ít nhất mỗi năm. Yêu cầu báo cáo không làm giảm điểm tín dụng.',
    'Người mới đến có thể chưa có credit history. AnnualCreditReport.com là nơi CFPB dẫn để lấy báo cáo miễn phí.'
   ]]
  ],
  sources:[
   src('CFPB: Bank accounts and services','https://www.consumerfinance.gov/consumer-tools/bank-accounts/'),
   src('CFPB: Credit reports and scores','https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/'),
   src('FDIC: Deposit Insurance','https://www.fdic.gov/resources/deposit-insurance'),
   src('AnnualCreditReport.com','https://www.annualcreditreport.com/')
  ]
 }
};

export const articleByTitle=title=>articles[title];
export const articleList=Object.values(articles);
