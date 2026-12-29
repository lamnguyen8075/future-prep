/** Occupation paths ranked Easy / Medium / Hard from BLS OOH and CareerOneStop. Retrieved 2026-12-27. */
export const retrieved='2026-12-27';

export const careerLevels=[
 {
  id:'easy',
  name:'Dễ',
  nameEn:'Easy',
  summary:'Việc lao động, dọn vệ sinh, xếp hàng lên kệ siêu thị, thu ngân, giao hàng. BLS: thường không cần bằng cấp chính thức; học việc tại chỗ ngắn.',
  jobs:[
   {title:'Lao động kho và xếp hàng',pay:'$18.38/giờ',year:'$38,220/năm',need:'Không cần bằng cấp chính thức. Đào tạo tại chỗ ngắn.',url:'https://www.bls.gov/ooh/transportation-and-material-moving/hand-laborers-and-material-movers.htm',source:'BLS: Hand Laborers and Material Movers'},
   {title:'Dọn vệ sinh tòa nhà',pay:'$17.71/giờ',year:'$36,840/năm',need:'Thường không cần bằng cấp chính thức. Học việc tại chỗ.',url:'https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm',source:'BLS: Janitors and Building Cleaners'},
   {title:'Thu ngân',pay:'$15.81/giờ',year:'$32,880/năm',need:'Thường không cần bằng cấp chính thức. Đào tạo tại chỗ vài tuần.',url:'https://www.bls.gov/ooh/sales/cashiers.htm',source:'BLS: Cashiers'},
   {title:'Bán lẻ và siêu thị',pay:'$17.10/giờ',year:'$35,560/năm',need:'Thường không cần bằng cấp chính thức.',url:'https://www.bls.gov/ooh/sales/retail-sales-workers.htm',source:'BLS: Retail Sales Workers'},
   {title:'Giao hàng bằng xe tải nhẹ',pay:'$21.13/giờ',year:'$43,950/năm',need:'Thường cần bằng trung học hoặc tương đương. Cần bằng lái xe hợp lệ.',url:'https://www.bls.gov/ooh/transportation-and-material-moving/delivery-truck-drivers-and-driver-sales-workers.htm',source:'BLS: Delivery Truck Drivers and Driver/Sales Workers'}
  ]
 },
 {
  id:'medium',
  name:'Trung bình',
  nameEn:'Medium',
  summary:'Thủ thư hoặc phụ tá thư viện, hành chính trường học hoặc phòng ban, hành chính thư viện địa phương, việc chính quyền địa phương. Nhiều vị trí cần tiếng Anh và một ít kinh nghiệm.',
  jobs:[
   {title:'Phụ tá thư viện',pay:'$17.74/giờ',year:'',need:'Thường cần bằng trung học và đào tạo tại chỗ ngắn. Làm ở thư viện công cộng, trường học hoặc đại học.',url:'https://www.bls.gov/ooh/education-training-and-library/library-technicians-and-assistants.htm',source:'BLS: Library Technicians and Assistants'},
   {title:'Kỹ thuật viên thư viện',pay:'$21.43/giờ',year:'$44,580/năm',need:'CareerOneStop: thường cần chứng chỉ sau trung học. Hỗ trợ thủ thư, sắp xếp tài liệu, phục vụ bạn đọc.',url:'https://www.careeronestop.org/Toolkit/Careers/Occupations/occupation-profile.aspx?keyword=Library%20Technicians&onetcode=25403100',source:'CareerOneStop: Library Technicians'},
   {title:'Nhân viên văn phòng',pay:'$21.64/giờ',year:'$45,010/năm',need:'Thường cần bằng trung học. Nhiều việc ở trường học, cơ sở y tế và văn phòng chính quyền.',url:'https://www.bls.gov/ooh/office-and-administrative-support/general-office-clerks.htm',source:'BLS: General Office Clerks'},
   {title:'Thư ký và trợ lý hành chính',pay:'$23.23/giờ',year:'$48,310/năm',need:'Tốt nghiệp trung học và dùng được Word, bảng tính. Một số vị trí cần thêm kinh nghiệm.',url:'https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm',source:'BLS: Secretaries and Administrative Assistants'}
  ]
 },
 {
  id:'hard',
  name:'Khó',
  nameEn:'Hard',
  summary:'Kỹ thuật viên, thợ máy, thợ điện lạnh. Nhiều việc cần đào tạo nghề dài hoặc chứng chỉ.',
  jobs:[
   {title:'Thợ sửa chữa và bảo trì chung',pay:'$23.84/giờ',year:'$49,590/năm',need:'Thường cần bằng trung học và đào tạo tại chỗ trung hạn.',url:'https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm',source:'BLS: General Maintenance and Repair Workers'},
   {title:'Kỹ thuật viên và thợ máy ô tô',pay:'$24.34/giờ',year:'$50,620/năm',need:'Thường hoàn thành chương trình kỹ thuật ô tô sau trung học. Một số nơi yêu cầu chứng chỉ.',url:'https://www.bls.gov/ooh/installation-maintenance-and-repair/automotive-service-technicians-and-mechanics.htm',source:'BLS: Automotive Service Technicians and Mechanics'},
   {title:'Thợ điện lạnh và HVAC',pay:'$29.33/giờ',year:'$61,010/năm',need:'Thường cần chứng chỉ nghề sau trung học và đào tạo tại chỗ dài. Có thể cần giấy phép hoặc chứng chỉ EPA về môi chất lạnh.',url:'https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm',source:'BLS: HVAC Mechanics and Installers'}
  ]
 }
];

export const careerPathSources=careerLevels.flatMap(level=>level.jobs.map(job=>({label:job.source,url:job.url})));
