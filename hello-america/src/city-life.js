/** City life snapshots: weather, grocery, transit, used cars, food, utilities, health. Retrieved 2026-12-26. */
export const retrieved='2026-12-26';
export const foodPlan={
  "plan": "Kế hoạch ăn uống mức trung bình",
  "month": "tháng 11/2026",
  "household": "2 người lớn 20–50 tuổi và 2 thanh thiếu niên 14–19 tuổi",
  "femaleAdult": 338.8,
  "maleAdult": 400.2,
  "femaleTeen": 324.6,
  "maleTeen": 405.0,
  "monthly": 1468.6,
  "note": "Kế hoạch ăn uống mức trung bình tháng 11/2026 cho hộ 4 người. Đây là chi phí bữa ăn chuẩn nấu tại nhà, không phải hóa đơn siêu thị của một thành phố.",
  "url": "https://www.fns.usda.gov/cnpp/usda-food-plans-cost-food-monthly-reports"
};
export const vietMeal={
  "household": "2 người lớn và 2 thanh thiếu niên",
  "dinner": 13.05,
  "dinnerPerPerson": 3.26,
  "weeklyLow": 270,
  "weeklyHigh": 340,
  "weekly": 270.15,
  "monthlyLow": 1170,
  "monthlyHigh": 1475,
  "monthly": 1171,
  "annual": 14048,
  "basket": 245.59,
  "buffer": 24.56,
  "weeksPerMonth": 4.33,
  "firstTripLow": 20,
  "firstTripHigh": 40,
  "dinnerLow": 10,
  "dinnerHigh": 17,
  "dinnerPersonLow": 2.5,
  "dinnerPersonHigh": 4.25,
  "weekDinnerLow": 87,
  "weekDinnerHigh": 112,
  "blsUrl": "https://www.bls.gov/cpi/factsheets/average-prices.htm",
  "blsTableUrl": "https://www.bls.gov/regions/mid-atlantic/data/averageretailfoodandenergyprices_usandmidwest_table.htm",
  "note": "Ước tính cho hộ 4 người nấu cơm Việt tại nhà, ăn 3 bữa, đi chợ mỗi tuần, mua đồ thường, không gồm ăn ngoài. Giá gạo, thịt heo, trứng, đường, sữa, chuối, khoai tây, cà chua và phô mai lấy từ giá thực phẩm trung bình tháng 11/2026. Rau, gia vị và một số món khác dùng giá siêu thị Mỹ và siêu thị châu Á. Đây là mức mô hình, không phải hóa đơn của một thành phố.",
  "dishes": ["Cơm trắng","Thịt kho trứng","Rau cải xào tỏi","Canh bắp cải"],
  "ingredients": [
    ["Gạo","385 g","$1.12/lb","$0.95"],
    ["Thịt heo","680 g","$3.67/lb","$5.51"],
    ["Trứng gà","4 quả","$2.30/tá","$0.77"],
    ["Cải thìa","454 g","$2.99/lb","$2.99"],
    ["Bắp cải","340 g","$0.78/lb","$0.59"],
    ["Cà rốt","113 g","$0.99/lb","$0.25"],
    ["Hành tây","113 g","$1.08/lb","$0.27"],
    ["Tỏi","½ củ","$0.72/củ","$0.36"],
    ["Hành lá","¼ bó","$1.10/bó","$0.28"],
    ["Nước mắm","3 muỗng canh","$10/17.6 fl oz","$0.85"],
    ["Dầu ăn","2 muỗng canh","$3.82/48 fl oz","$0.08"],
    ["Đường","2 muỗng canh","$0.93/lb","$0.05"],
    ["Muối, tiêu","Vừa đủ","Ước tính","$0.10"]
  ],
  "groups": [
    ["Thịt và trứng",6.28],
    ["Rau và gia vị tươi",4.74],
    ["Gạo",0.95],
    ["Gia vị",1.08]
  ],
  "weekMenu": [
    ["Thứ Hai","Thịt kho trứng, cải xào, canh bắp cải","$13–$15"],
    ["Thứ Ba","Gà kho gừng, rau luộc, canh bí","$10–$13"],
    ["Thứ Tư","Cá kho, cải xào, canh chua","$14–$18"],
    ["Thứ Năm","Đậu hũ sốt cà, trứng chiên, canh rau","$9–$12"],
    ["Thứ Sáu","Bò xào rau củ, cơm, canh","$15–$20"],
    ["Thứ Bảy","Sườn ram, dưa leo, canh cải","$14–$18"],
    ["Chủ Nhật","Phở gà","$12–$16"]
  ],
  "basketGroups": [
    {title:"Tinh bột",subtotal:25.35,items:[["Gạo","10 lb","$11.15"],["Bún, phở","2 lb","$5.00"],["Bánh mì","2 ổ","$4.70"],["Yến mạch","42 oz","$4.50"]]},
    {title:"Thịt, cá, trứng",subtotal:87.41,items:[["Thịt heo","5 lb","$18.35"],["Đùi gà","6 lb","$10.20"],["Gà không xương","3 lb","$12.06"],["Thịt bò xay","2 lb","$13.52"],["Cá rô phi đông lạnh","4 lb","$17.47"],["Đậu hũ","3 hộp","$8.91"],["Trứng gà","36 quả","$6.90"]]},
    {title:"Rau củ",subtotal:47.25,items:[["Cải thìa","3 lb","$8.97"],["Bắp cải","3 lb","$2.34"],["Cà rốt","2 lb","$1.97"],["Hành tây","3 lb","$3.24"],["Cà chua","3 lb","$7.59"],["Khoai tây","5 lb","$4.80"],["Bông cải xanh","2 lb","$4.50"],["Dưa leo","3 quả","$2.40"],["Rau củ đông lạnh","3 lb","$4.50"],["Tỏi","3 củ","$1.74"],["Hành lá","2 bó","$2.20"],["Rau thơm","Một ít","$3.00"]]},
    {title:"Trái cây",subtotal:29.23,items:[["Chuối","5 lb","$3.23"],["Táo","5 lb","$9.00"],["Cam","5 lb","$8.00"],["Trái cây theo mùa","3 lb","$9.00"]]},
    {title:"Sữa",subtotal:26.35,items:[["Sữa tươi","3 gallon","$12.57"],["Sữa chua","2 hộp lớn","$8.00"],["Phô mai","1 lb","$5.78"]]},
    {title:"Gia vị và đồ khác",subtotal:30,items:[["Nước mắm, nước tương, dầu ăn","Phân bổ tuần","$5.00"],["Đường, muối, tiêu, gia vị khác","Phân bổ tuần","$5.00"],["Hạt, đồ ăn nhẹ, đồ phết bánh mì","Phân bổ tuần","$20.00"]]}
  ]
};
export const familyFour={
  "healthcareAnnual": 7284,
  "healthcareMonthly": 607,
  "phoneAnnual": 1878,
  "apparelAnnual": 2816,
  "furnishingsAnnual": 2749,
  "spendAnnual": 108233,
  "note": "BLS Consumer Expenditure Survey 2025: hộ 4 người chi healthcare $7.284/năm, điện thoại $1.878/năm, quần áo $2.816/năm, đồ dùng nhà $2.749/năm. Đây là mức chi trung bình toàn quốc.",
  "url": "https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-size-2025.xlsx"
};
export const carOwnership={
  "year": 2026,
  "annual": 12863,
  "monthly": 1071.92,
  "miles": 15000,
  "years": 5,
  "maintenanceCentsPerMile": 11.7,
  "maintenanceAnnual": 1755,
  "note": "AAA Your Driving Costs 2026: chi phí sở hữu xe mới trung bình $12,863/năm, khoảng $1,071.92/tháng, với 15,000 dặm/năm trong 5 năm. Mức này gồm bảo dưỡng và sửa chữa 11.7¢/dặm. Đây là số liệu toàn quốc, không phải giá tại từng thành phố.",
  "url": "https://newsroom.aaa.com/2026/09/aaa-new-vehicle-ownership-costs-hit-12863-annually/",
  "calculatorUrl": "https://www.aaa.com/autorepair/drivingcosts",
  "fuelAnnual": 2598,
  "insuranceAnnual": 2098
};
export const carBudget={
  "paymentSource": "Experian State of the Automotive Finance Market Q3 2026",
  "paymentUrl": "https://us-preview.experian.com/content/dam/noindex/na/us/automotive/finance-trends/2026/experian-safm-q3-2026.pdf",
  "fuelSource": "AAA Your Driving Costs 2026",
  "fuelUrl": "https://www.ace.aaa.com/automotive/advocacy/cost-of-driving.html",
  "newInsuranceSource": "AAA Your Driving Costs 2026",
  "newInsuranceUrl": "https://newsroom.aaa.com/wp-content/uploads/2026/09/AAA_YDC-Fact-Sheet_2026.pdf",
  "usedInsuranceSource": "Insure.com used car insurance 2026",
  "usedInsuranceUrl": "https://www.insure.com/car-insurance/used-car-insurance/",
  "newPayment": 773,
  "usedPayment": 551,
  "fuelAnnual": 2598,
  "newInsuranceAnnual": 2098,
  "usedInsuranceAnnual": 2496,
  "miles": 15000
};
export const familyTransport={
  "year": 2025,
  "vehicles": 2.4,
  "gasolineAnnual": 3597,
  "insuranceAnnual": 2742,
  "maintenanceAnnual": 1415,
  "licensesAnnual": 1156,
  "note": "BLS Consumer Expenditure Survey 2025: hộ 4 người chi trung bình xăng và nhiên liệu $3,597, bảo hiểm xe $2,742, giấy tờ và phí xe $1,156 mỗi năm. Hộ 4 người có trung bình 2.4 xe. Đây là mức chi cả hộ, gồm xe mới và xe đã qua sử dụng, không phải chi phí của một chiếc xe.",
  "maintenanceNote": "BLS 2025: hộ 4 người chi trung bình bảo dưỡng và sửa chữa $1,415/năm. Khoản này tùy tình trạng xe nên không tính vào chi phí chính.",
  "url": "https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-size-2025.xlsx"
};
export const electricBills={
  "TX": {
    "kwhMonth": 1110,
    "cents": 15.4,
    "billMonth": 171,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,110 kWh/tháng × 15.4¢/kWh ≈ $171/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "NC": {
    "kwhMonth": 1044,
    "cents": 14.0,
    "billMonth": 146,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,044 kWh/tháng × 14.0¢/kWh ≈ $146/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "SC": {
    "kwhMonth": 1066,
    "cents": 15.12,
    "billMonth": 161,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,066 kWh/tháng × 15.12¢/kWh ≈ $161/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "GA": {
    "kwhMonth": 1077,
    "cents": 14.74,
    "billMonth": 159,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,077 kWh/tháng × 14.74¢/kWh ≈ $159/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "CA": {
    "kwhMonth": 494,
    "cents": 31.35,
    "billMonth": 155,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 494 kWh/tháng × 31.35¢/kWh ≈ $155/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "FL": {
    "kwhMonth": 1100,
    "cents": 15.05,
    "billMonth": 166,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,100 kWh/tháng × 15.05¢/kWh ≈ $166/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "VA": {
    "kwhMonth": 1095,
    "cents": 14.41,
    "billMonth": 158,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,095 kWh/tháng × 14.41¢/kWh ≈ $158/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "AZ": {
    "kwhMonth": 1085,
    "cents": 15.07,
    "billMonth": 163,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,085 kWh/tháng × 15.07¢/kWh ≈ $163/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  },
  "TN": {
    "kwhMonth": 1180,
    "cents": 13.22,
    "billMonth": 156,
    "year": 2025,
    "note": "Hóa đơn điện dân dụng trung bình tiểu bang năm 2025: khoảng 1,180 kWh/tháng × 13.22¢/kWh ≈ $156/tháng. Đây là trung bình EIA toàn bang, không phải hóa đơn của một hộ.",
    "sources": [
      {
        "label": "EIA Electric Power Annual Table 2.8",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_08.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.10",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_10.html"
      },
      {
        "label": "EIA Electric Power Annual Table 2.11",
        "url": "https://www.eia.gov/electricity/annual/html/epa_02_11.html"
      }
    ]
  }
};
export const healthRetrieved='2026-12-27';
const marketplaceByState={
  TX:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'},
  NC:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'},
  SC:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'},
  TN:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'},
  CA:{label:'Covered California',url:'https://www.coveredca.com/',phone:'1-800-300-1506'},
  GA:{label:'Georgia Access',url:'https://georgiaaccess.gov/',phone:'1-888-687-1503'},
  FL:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'},
  VA:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'},
  AZ:{label:'Trang bảo hiểm y tế liên bang',url:'https://www.healthcare.gov/get-coverage/',phone:'1-800-318-2596'}
};
const medicaidByState={
  TX:{label:'Texas Medicaid và bảo hiểm y tế trẻ em',url:'https://www.hhs.texas.gov/services/health/medicaid-chip',applyLabel:'Your Texas Benefits',applyUrl:'https://www.yourtexasbenefits.com/Learn/Home'},
  NC:{label:'NC Medicaid',url:'https://medicaid.ncdhhs.gov/',applyLabel:'ePASS North Carolina',applyUrl:'https://epass.nc.gov/'},
  SC:{label:'Healthy Connections Medicaid',url:'https://www.scdhhs.gov/',applyLabel:'SCDHHS application',applyUrl:'https://apply.scdhhs.gov/CitizenPortal/'},
  GA:{label:'Georgia Medicaid và PeachCare for Kids',url:'https://medicaid.georgia.gov/',applyLabel:'Georgia Gateway',applyUrl:'https://gateway.ga.gov/access/'},
  CA:{label:'Medi-Cal',url:'https://www.dhcs.ca.gov/services/medi-cal/Pages/default.aspx',applyLabel:'BenefitsCal',applyUrl:'https://benefitscal.com/'},
  TN:{label:'TennCare',url:'https://www.tn.gov/tenncare.html',applyLabel:'TennCare Connect',applyUrl:'https://tenncareconnect.tn.gov/'},
  FL:{label:'Florida Medicaid',url:'https://www.ahca.myflorida.com/medicaid',applyLabel:'ACCESS Florida',applyUrl:'https://www.myflorida.com/accessflorida/'},
  VA:{label:'Cardinal Care (Virginia Medicaid)',url:'https://www.dmas.virginia.gov/',applyLabel:'CommonHelp Virginia',applyUrl:'https://commonhelp.virginia.gov/'},
  AZ:{label:'AHCCCS',url:'https://www.azahcccs.gov/',applyLabel:'Health-e-Arizona Plus',applyUrl:'https://www.healthearizonaplus.gov/'}
};
const ichiaByState={
  TX:'Texas có thể bỏ thời gian chờ 5 năm cho trẻ em cư trú hợp pháp.',
  NC:'North Carolina có thể bỏ thời gian chờ 5 năm cho trẻ em và phụ nữ mang thai cư trú hợp pháp.',
  SC:'South Carolina có thể bỏ thời gian chờ 5 năm cho trẻ em và phụ nữ mang thai cư trú hợp pháp.',
  GA:'Georgia có thể bỏ thời gian chờ 5 năm cho trẻ em và phụ nữ mang thai cư trú hợp pháp.',
  CA:'California có thể bỏ thời gian chờ 5 năm cho trẻ em và phụ nữ mang thai cư trú hợp pháp.',
  TN:'Tennessee chưa bỏ thời gian chờ 5 năm cho trẻ em hoặc phụ nữ mang thai cư trú hợp pháp.',
  FL:'Florida có thể bỏ thời gian chờ 5 năm cho trẻ em cư trú hợp pháp.',
  VA:'Virginia có thể bỏ thời gian chờ 5 năm cho trẻ em và phụ nữ mang thai cư trú hợp pháp.',
  AZ:'Arizona (AHCCCS) có thể bỏ thời gian chờ 5 năm cho trẻ em cư trú hợp pháp.'
};
export function healthFor(state){
  const market=marketplaceByState[state];
  const medicaid=medicaidByState[state];
  if(!market||!medicaid)return [];
  return [
    {title:market.label,requirement:'Người có thẻ xanh có thể mua bảo hiểm. Từ 1/1/2027, hỗ trợ giảm phí nếu thu nhập khoảng 100–400% mức nghèo liên bang. Gọi '+market.phone+'.',url:market.url},
    {title:medicaid.label,requirement:'Thu nhập thấp, theo quy định bang. Người có thẻ xanh thường chờ 5 năm. '+ichiaByState[state],url:medicaid.url},
    {title:'Bảo hiểm y tế trẻ em',requirement:'Trẻ em trong hộ thu nhập cao hơn mức Medicaid. Một số bang cũng dùng chương trình này khi mang thai.',url:'https://www.insurekidsnow.gov/'},
    {title:'Medicaid cấp cứu',requirement:'Có thể chi trả cấp cứu nếu đủ thu nhập và cư trú của bang nhưng chưa đủ điều kiện nhập cư cho Medicaid đầy đủ.',url:'https://www.healthcare.gov/immigrants/lawfully-present-immigrants/'},
    {title:'Medicare',requirement:'Người 65 tuổi trở lên, hoặc sớm hơn nếu khuyết tật, bệnh thận giai đoạn cuối hoặc bệnh ALS. Người có thẻ xanh phải đáp ứng điều kiện cư trú; nếu chưa có phúc lợi an sinh xã hội thì thường cần sống liên tục tại Mỹ 5 năm.',url:'https://www.medicare.gov/basics/get-started-with-medicare'},
    {title:'Trung tâm y tế cộng đồng',requirement:'Khám khi chưa có bảo hiểm. Phí theo thu nhập và số người trong hộ; không bị từ chối vì không trả được.',url:'https://findahealthcenter.hrsa.gov/'},
    {title:medicaid.applyLabel,requirement:'Cổng nộp Medicaid, bảo hiểm y tế trẻ em và một số phúc lợi của bang.',url:medicaid.applyUrl},
    {title:'Trợ cấp thực phẩm',requirement:'Hộ thu nhập thấp. Người không phải công dân thường cần sống tại Mỹ 5 năm, nhận trợ cấp khuyết tật, hoặc là trẻ dưới 18. Nộp tại bang đang ở.',url:'https://www.fns.usda.gov/snap/recipient/eligibility'},
    {title:'Hỗ trợ dinh dưỡng bà mẹ và trẻ nhỏ',requirement:'Phụ nữ mang thai, mới sinh hoặc đang cho con bú, và trẻ dưới 5 tuổi. Liên hệ cơ quan địa phương.',url:'https://www.fns.usda.gov/wic/apply'},
    {title:'Hỗ trợ tiền điện',requirement:'Hộ thu nhập thấp cần hỗ trợ hóa đơn điện hoặc sưởi. Mỗi bang nhận đơn riêng.',url:'https://www.acf.hhs.gov/ocs/programs/liheap'}
  ];
}
export function healthSources(state){
  return healthFor(state).map(p=>({label:p.title,url:p.url}));
}
export const cityLife={
  "TX:Houston": {
    "weather": {
      "station": "USW00012960",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00012960&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 70.4,
      "summerF": 84.4,
      "autumnF": 71.4,
      "winterF": 55.6,
      "currentF": 50.0,
      "currentText": "Clear",
      "currentStation": "KHOU",
      "currentStationName": "Houston, Houston Hobby Airport",
      "currentUrl": "https://api.weather.gov/stations/KHOU/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "99 Ranch Market",
        "place": "Houston",
        "address": "1005 Blalock Road Houston TX",
        "url": "https://www.openstreetmap.org/way/232394801",
        "osm": "https://www.openstreetmap.org/way/232394801"
      },
      {
        "name": "ALDI",
        "place": "Houston",
        "address": "3938 North Shepherd Drive Houston TX",
        "url": "https://stores.aldi.us/tx/houston/3938-n-shepherd-dr",
        "osm": "https://www.openstreetmap.org/node/4842212281"
      },
      {
        "name": "ALDI",
        "place": "Houston",
        "address": "9525 Westheimer Road Houston TX",
        "url": "https://stores.aldi.us/tx/houston/9525-westheimer",
        "osm": "https://www.openstreetmap.org/node/8619801592"
      },
      {
        "name": "Aldi",
        "place": "Houston",
        "address": "6751 Bissonnet Street Houston TX",
        "url": "https://stores.aldi.us/tx/houston/6751-bissonnet-st",
        "osm": "https://www.openstreetmap.org/way/371183163"
      },
      {
        "name": "ALDI",
        "place": "Houston",
        "address": "3618 Old Spanish Trail Houston TX",
        "url": "https://stores.aldi.us/tx/houston/3618-old-spanish-trl",
        "osm": "https://www.openstreetmap.org/way/518945866"
      },
      {
        "name": "ALDI",
        "place": "Houston",
        "address": "161 West Road Houston TX",
        "url": "https://stores.aldi.us/tx/houston/161-west-road",
        "osm": "https://www.openstreetmap.org/way/897512688"
      },
      {
        "name": "Almadina Supermarket",
        "place": "Houston",
        "address": "3210 Hillcroft Avenue Houston TX",
        "url": "https://www.openstreetmap.org/way/984985123",
        "osm": "https://www.openstreetmap.org/way/984985123"
      },
      {
        "name": "Central City Co-op",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/11685791522",
        "osm": "https://www.openstreetmap.org/node/11685791522"
      },
      {
        "name": "Central Market",
        "place": "Houston",
        "address": "3815 Westheimer Road Houston TX",
        "url": "https://www.centralmarket.com/locations/houston",
        "osm": "https://www.openstreetmap.org/way/625603990"
      },
      {
        "name": "El Ahorro",
        "place": "Houston",
        "address": "3107 Blalock Road Houston TX",
        "url": "https://www.openstreetmap.org/node/2661033422",
        "osm": "https://www.openstreetmap.org/node/2661033422"
      },
      {
        "name": "El Ahorro Supermarket",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/11851106592",
        "osm": "https://www.openstreetmap.org/node/11851106592"
      },
      {
        "name": "El Ahorro Supermarket",
        "place": "Houston",
        "address": "6749 Airline Drive Houston TX",
        "url": "https://www.openstreetmap.org/way/315695424",
        "osm": "https://www.openstreetmap.org/way/315695424"
      },
      {
        "name": "El Ahorro Supermarket",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/379430064",
        "osm": "https://www.openstreetmap.org/way/379430064"
      },
      {
        "name": "El Rancho",
        "place": "Houston",
        "address": "5264 West 34th Street Houston TX",
        "url": "https://www.openstreetmap.org/way/129611581",
        "osm": "https://www.openstreetmap.org/way/129611581"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "11006 Airline Drive Houston TX",
        "url": "https://www.openstreetmap.org/node/5461730346",
        "osm": "https://www.openstreetmap.org/node/5461730346"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "1020 Quitman Street Houston TX",
        "url": "https://www.openstreetmap.org/way/232721501",
        "osm": "https://www.openstreetmap.org/way/232721501"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "4711 Airline Drive Houston TX",
        "url": "https://www.openstreetmap.org/way/317134767",
        "osm": "https://www.openstreetmap.org/way/317134767"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "10401 Jensen Drive Houston TX",
        "url": "https://www.openstreetmap.org/way/481893670",
        "osm": "https://www.openstreetmap.org/way/481893670"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "7510 Bellfort Street Houston TX",
        "url": "https://www.openstreetmap.org/way/788318376",
        "osm": "https://www.openstreetmap.org/way/788318376"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/900177238",
        "osm": "https://www.openstreetmap.org/way/900177238"
      },
      {
        "name": "Fiesta",
        "place": "Houston",
        "address": "12355 South Main Street Houston TX",
        "url": "https://www.fiestamart.com/store-detail/?store_id=361",
        "osm": "https://www.openstreetmap.org/way/1100740589"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "8130 Kirby Drive Houston TX",
        "url": "https://www.openstreetmap.org/node/1975611376",
        "osm": "https://www.openstreetmap.org/node/1975611376"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "8710 Bellaire Boulevard Houston TX",
        "url": "https://www.fiestamart.com/store-detail/?store_id=372",
        "osm": "https://www.openstreetmap.org/node/12542319325"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/14317211536",
        "osm": "https://www.openstreetmap.org/node/14317211536"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/317816016",
        "osm": "https://www.openstreetmap.org/way/317816016"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "4141 Fulton Street Houston TX",
        "url": "https://www.openstreetmap.org/way/345838191",
        "osm": "https://www.openstreetmap.org/way/345838191"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/384192770",
        "osm": "https://www.openstreetmap.org/way/384192770"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "5800 Lyons Avenue Houston TX",
        "url": "https://www.openstreetmap.org/way/1086339144",
        "osm": "https://www.openstreetmap.org/way/1086339144"
      },
      {
        "name": "Fiesta Mart",
        "place": "Houston",
        "address": "11240 Fondren Road Houston TX",
        "url": "https://www.openstreetmap.org/way/1326137800",
        "osm": "https://www.openstreetmap.org/way/1326137800"
      },
      {
        "name": "Food City",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/13289497391",
        "osm": "https://www.openstreetmap.org/node/13289497391"
      },
      {
        "name": "Food Town",
        "place": "Houston",
        "address": "442 West Little York Road Houston TX",
        "url": "https://www.openstreetmap.org/node/2821133101",
        "osm": "https://www.openstreetmap.org/node/2821133101"
      },
      {
        "name": "Food Town",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/9953098301",
        "osm": "https://www.openstreetmap.org/node/9953098301"
      },
      {
        "name": "Food Town",
        "place": "Houston",
        "address": "7426 Airline Drive Houston TX",
        "url": "https://www.openstreetmap.org/way/315695620",
        "osm": "https://www.openstreetmap.org/way/315695620"
      },
      {
        "name": "Food Town",
        "place": "Houston",
        "address": "9725 Fondren Road Houston TX",
        "url": "https://www.openstreetmap.org/way/1056825555",
        "osm": "https://www.openstreetmap.org/way/1056825555"
      },
      {
        "name": "Foodarama",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/2408012587",
        "osm": "https://www.openstreetmap.org/node/2408012587"
      },
      {
        "name": "Foodarama",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/11018002802",
        "osm": "https://www.openstreetmap.org/node/11018002802"
      },
      {
        "name": "Foodarama",
        "place": "Houston",
        "address": "10810 South Post Oak Road Houston TX",
        "url": "https://foodaramatexas.com/locations/1",
        "osm": "https://www.openstreetmap.org/way/529676680"
      },
      {
        "name": "Fortune One Foods",
        "place": "Houston",
        "address": "935 West 18th Street Houston",
        "url": "https://www.openstreetmap.org/way/1362005949",
        "osm": "https://www.openstreetmap.org/way/1362005949"
      },
      {
        "name": "Globus Market",
        "place": "Houston",
        "address": "9606 Chimney Rock Road Houston TX",
        "url": "https://www.openstreetmap.org/way/460670068",
        "osm": "https://www.openstreetmap.org/way/460670068"
      },
      {
        "name": "Gordon Food Service",
        "place": "Houston",
        "address": "5300 North Braeswood Boulevard Houston TX",
        "url": "https://www.openstreetmap.org/way/203403685",
        "osm": "https://www.openstreetmap.org/way/203403685"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "2300 North Shepherd Drive Houston TX",
        "url": "https://www.openstreetmap.org/node/6252570645",
        "osm": "https://www.openstreetmap.org/node/6252570645"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "3663 Washington Avenue Houston TX",
        "url": "https://www.heb.com/heb-store/US/tx/houston/buffalo-heights-h-e-b-on-washington-ave-744",
        "osm": "https://www.openstreetmap.org/node/6840644122"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "3111 Woodridge Drive Houston TX",
        "url": "https://www.openstreetmap.org/way/45493255",
        "osm": "https://www.openstreetmap.org/way/45493255"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "9710 Katy Freeway Houston TX",
        "url": "https://www.openstreetmap.org/way/129370941",
        "osm": "https://www.openstreetmap.org/way/129370941"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "1701 West Alabama Street Houston TX",
        "url": "https://www.heb.com/",
        "osm": "https://www.openstreetmap.org/way/175042793"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "5225 Buffalo Speedway Houston TX",
        "url": "https://www.openstreetmap.org/way/221922460",
        "osm": "https://www.openstreetmap.org/way/221922460"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "5106 Bissonnet Street Bellaire TX",
        "url": "https://www.heb.com/heb-store/us/tx/bellaire/bellaire-market-h-e-b-738",
        "osm": "https://www.openstreetmap.org/way/280287748"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "4955 Beechnut Street Houston TX",
        "url": "https://www.heb.com/heb-store/US/tx/houston/meyerland-market-h-e-b-745",
        "osm": "https://www.openstreetmap.org/way/615216975"
      },
      {
        "name": "H-E-B",
        "place": "Houston",
        "address": "6055 South Freeway Houston TX",
        "url": "https://www.openstreetmap.org/way/826816157",
        "osm": "https://www.openstreetmap.org/way/826816157"
      },
      {
        "name": "India Mart",
        "place": "Houston",
        "address": "5604 Hillcroft Avenue Houston TX",
        "url": "https://www.indiamarthouston.com/",
        "osm": "https://www.openstreetmap.org/node/8836347094"
      },
      {
        "name": "Joe V's",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/7330326431",
        "osm": "https://www.openstreetmap.org/node/7330326431"
      },
      {
        "name": "Joe V's Smart Shop",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/579735059",
        "osm": "https://www.openstreetmap.org/way/579735059"
      },
      {
        "name": "Joe Vs Smart Shop",
        "place": "Houston",
        "address": "10241 North Freeway Houston",
        "url": "https://www.openstreetmap.org/way/222581336",
        "osm": "https://www.openstreetmap.org/way/222581336"
      },
      {
        "name": "Keemat Grocers",
        "place": "Houston",
        "address": "5601 Hillcroft Avenue Houston TX",
        "url": "https://www.keematgrocers.com/",
        "osm": "https://www.openstreetmap.org/node/8836399684"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "1035 North Shepherd Drive Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/shepherd/034/00312",
        "osm": "https://www.openstreetmap.org/node/2699368507"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "1505 Wirt Road Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/wirt/034/00346",
        "osm": "https://www.openstreetmap.org/node/6299354185"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "9325 Katy Freeway Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/echo-lane/034/00600",
        "osm": "https://www.openstreetmap.org/node/8882810737"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "6322 Telephone Road Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/telephone-road/034/00156",
        "osm": "https://www.openstreetmap.org/node/9866040327"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "12620 Woodforest Boulevard Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/woodforest/034/00331",
        "osm": "https://www.openstreetmap.org/node/9884048056"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "9919 Westheimer Road Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/elmside/034/00363",
        "osm": "https://www.openstreetmap.org/way/50424508"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "7747 Kirby Drive Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/kirby/034/00740",
        "osm": "https://www.openstreetmap.org/way/51901545"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "1801 South Voss Road Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/voss/034/00309",
        "osm": "https://www.openstreetmap.org/way/129728992"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "1938 West Gray Street Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/river-oaks/034/00355",
        "osm": "https://www.openstreetmap.org/way/226936280"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "5150 Buffalo Speedway Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/buffalo-speedway/034/00314",
        "osm": "https://www.openstreetmap.org/way/231007641"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "1352 West 43rd Street Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/oak-forest/034/00356",
        "osm": "https://www.openstreetmap.org/way/342028535"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "4000 Polk Street Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/polk/034/00223",
        "osm": "https://www.openstreetmap.org/way/375578541"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "10306 South Post Oak Road Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/meyerland/034/00313",
        "osm": "https://www.openstreetmap.org/way/383999053"
      },
      {
        "name": "Kroger",
        "place": "Houston",
        "address": "1440 Studemont Street Houston TX",
        "url": "https://www.kroger.com/stores/grocery/tx/houston/studemont/034/00017",
        "osm": "https://www.openstreetmap.org/way/438075553"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/5437174975",
        "osm": "https://www.openstreetmap.org/node/5437174975"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "1002 Boundary Street Houston",
        "url": "https://www.openstreetmap.org/node/9902587839",
        "osm": "https://www.openstreetmap.org/node/9902587839"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/13290051132",
        "osm": "https://www.openstreetmap.org/node/13290051132"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/521391705",
        "osm": "https://www.openstreetmap.org/way/521391705"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "7502 Fulton Street Houston TX",
        "url": "https://www.lamichoacanameatmarket.com/",
        "osm": "https://www.openstreetmap.org/way/671161923"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "5902 North Shepherd Drive Houston",
        "url": "https://www.openstreetmap.org/way/834860042",
        "osm": "https://www.openstreetmap.org/way/834860042"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "11210 South Post Oak Road Houston TX",
        "url": "https://www.lamichoacanameatmarket.com/11210-south-post-oak-rd-houston",
        "osm": "https://www.openstreetmap.org/way/1089556779"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/1127371341",
        "osm": "https://www.openstreetmap.org/way/1127371341"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Houston",
        "address": "3012 Hillcroft Street Houston TX",
        "url": "https://www.lamichoacanameatmarket.com/en/3012-hillcroft-st-houston/?store_id=74",
        "osm": "https://www.openstreetmap.org/way/1227207322"
      },
      {
        "name": "Maru Grocery",
        "place": "Houston",
        "address": "6065 Bissonnet Street Houston TX",
        "url": "https://www.openstreetmap.org/node/10038226600",
        "osm": "https://www.openstreetmap.org/node/10038226600"
      },
      {
        "name": "Mi Tienda",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/8678193945",
        "osm": "https://www.openstreetmap.org/node/8678193945"
      },
      {
        "name": "Mi Tienda Meat Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/1326187051",
        "osm": "https://www.openstreetmap.org/way/1326187051"
      },
      {
        "name": "Michoacana Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/way/318666459",
        "osm": "https://www.openstreetmap.org/way/318666459"
      },
      {
        "name": "Nourish Market",
        "place": "Houston",
        "address": "1260 Blalock Road Houston TX",
        "url": "http://nourish-market.com/",
        "osm": "https://www.openstreetmap.org/node/5463200761"
      },
      {
        "name": "O-Lan O Supermarket",
        "place": "Houston",
        "address": "6806 West Montgomery Road Houston TX",
        "url": "https://www.openstreetmap.org/way/771572288",
        "osm": "https://www.openstreetmap.org/way/771572288"
      },
      {
        "name": "Park Grocery",
        "place": "Houston",
        "address": "8339 Park Terrace Houston TX",
        "url": "https://www.openstreetmap.org/node/12990597228",
        "osm": "https://www.openstreetmap.org/node/12990597228"
      },
      {
        "name": "Phoenicia Speciality Foods",
        "place": "Houston",
        "address": "1001 Austin Street Houston TX",
        "url": "https://phoeniciafoods.com/locations/downtown-market/",
        "osm": "https://www.openstreetmap.org/node/3138508983"
      },
      {
        "name": "Prime Bazaar",
        "place": "Houston",
        "address": "8403 Almeda Road Houston TX",
        "url": "https://primebazaartx.com/",
        "osm": "https://www.openstreetmap.org/node/13032213470"
      },
      {
        "name": "Randalls",
        "place": "Houston",
        "address": "9660 Westheimer Road Houston TX",
        "url": "https://local.randalls.com/tx/houston/9660-westheimer-rd.html",
        "osm": "https://www.openstreetmap.org/node/9611730328"
      },
      {
        "name": "Randalls",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/13206086509",
        "osm": "https://www.openstreetmap.org/node/13206086509"
      },
      {
        "name": "Randalls",
        "place": "Houston",
        "address": "2225 Louisiana Street Houston TX",
        "url": "https://local.randalls.com/tx/houston/2225-louisiana-st.html",
        "osm": "https://www.openstreetmap.org/way/86297648"
      },
      {
        "name": "Randalls",
        "place": "Houston",
        "address": "5586 Weslayan Street Houston TX",
        "url": "https://local.randalls.com/tx/houston/5586-weslayan-st.html",
        "osm": "https://www.openstreetmap.org/way/129594159"
      },
      {
        "name": "Randalls",
        "place": "Houston",
        "address": "5161 San Felipe Street Houston TX",
        "url": "https://local.randalls.com/tx/houston/5161-san-felipe-st.html",
        "osm": "https://www.openstreetmap.org/way/129594181"
      },
      {
        "name": "Randalls 1061",
        "place": "Houston",
        "address": "3131 West Holcombe Boulevard Houston TX",
        "url": "https://local.randalls.com/tx/houston/3131-w-holcombe-blvd.html",
        "osm": "https://www.openstreetmap.org/way/129728175"
      },
      {
        "name": "Rice Epicurean Market",
        "place": "Houston",
        "address": "2020 Fountain View Drive Houston TX",
        "url": "https://www.riceepicurean.com/",
        "osm": "https://www.openstreetmap.org/node/6654320564"
      },
      {
        "name": "San Felipe H-E-B",
        "place": "Houston",
        "address": "5895 San Felipe Street Houston TX",
        "url": "https://www.openstreetmap.org/way/460438512",
        "osm": "https://www.openstreetmap.org/way/460438512"
      },
      {
        "name": "Seller's Brothers",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/4561043613",
        "osm": "https://www.openstreetmap.org/node/4561043613"
      },
      {
        "name": "Sellers Bros Food Market",
        "place": "Houston",
        "address": "3337 Telephone Road Houston TX",
        "url": "https://www.openstreetmap.org/node/3708629757",
        "osm": "https://www.openstreetmap.org/node/3708629757"
      },
      {
        "name": "Sellers Brothers",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/12177282596",
        "osm": "https://www.openstreetmap.org/node/12177282596"
      },
      {
        "name": "Simply Halal",
        "place": "Houston",
        "address": "6806 Bintliff Drive Houston TX",
        "url": "https://www.openstreetmap.org/way/1105896793",
        "osm": "https://www.openstreetmap.org/way/1105896793"
      },
      {
        "name": "Sing-On Supermarket",
        "place": "Houston",
        "address": "3905 Cavalcade Street Houston TX",
        "url": "https://www.openstreetmap.org/way/1083939984",
        "osm": "https://www.openstreetmap.org/way/1083939984"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Houston",
        "address": "195 Yale Street Houston TX",
        "url": "https://www.sprouts.com/store/tx/houston/the-heights/",
        "osm": "https://www.openstreetmap.org/node/7903617628"
      },
      {
        "name": "Super H Mart",
        "place": "Houston",
        "address": "1302 Blalock Road Houston TX",
        "url": "https://www.openstreetmap.org/way/286832519",
        "osm": "https://www.openstreetmap.org/way/286832519"
      },
      {
        "name": "Supermercado El Rancho",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/9851910413",
        "osm": "https://www.openstreetmap.org/node/9851910413"
      },
      {
        "name": "Texas Jasmine Wholesale",
        "place": "Houston",
        "address": "7051 US 59 (Southwest Freeway) HOV/HOT lane Houston TX",
        "url": "https://www.texasjasmine.com/",
        "osm": "https://www.openstreetmap.org/way/568804033"
      },
      {
        "name": "Thang Hung Food Market",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/2662073553",
        "osm": "https://www.openstreetmap.org/node/2662073553"
      },
      {
        "name": "Trader Joe's",
        "place": "Houston",
        "address": "2922 South Shepherd Drive Houston TX",
        "url": "https://locations.traderjoes.com/tx/houston/426/",
        "osm": "https://www.openstreetmap.org/node/2180261965"
      },
      {
        "name": "Trader Joe's",
        "place": "Houston",
        "address": "1440 South Voss Road Houston TX",
        "url": "https://locations.traderjoes.com/tx/houston/427/",
        "osm": "https://www.openstreetmap.org/way/480674071"
      },
      {
        "name": "Urban Harvest - Houston Farmers Market",
        "place": "Houston",
        "address": "2752 Buffalo Speedway Houston TX",
        "url": "https://www.urbanharvest.org/farmers-market/saturday/",
        "osm": "https://www.openstreetmap.org/way/1085881743"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Houston",
        "address": "9700 Hillcroft Avenue Houston TX",
        "url": "https://www.walmart.com/store/5094-houston-tx",
        "osm": "https://www.openstreetmap.org/way/226277767"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "1107 Shaver Street Pasadena TX",
        "url": "https://www.walmart.com/store/2724-pasadena-tx",
        "osm": "https://www.openstreetmap.org/way/51206348"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "13484 Northwest Freeway Houston TX",
        "url": "https://www.walmart.com/store/2257-houston-tx",
        "osm": "https://www.openstreetmap.org/way/130597593"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "1118 Silber Road Houston TX",
        "url": "https://www.walmart.com/store/3640-houston-tx",
        "osm": "https://www.openstreetmap.org/way/136632490"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "2391 South Wayside Drive Houston TX",
        "url": "https://www.walmart.com/store/5612-houston-tx",
        "osm": "https://www.openstreetmap.org/way/366871869"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "111 Yale Street Houston TX",
        "url": "https://www.walmart.com/store/5959-houston-tx",
        "osm": "https://www.openstreetmap.org/way/395449443"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "5405 South Rice Avenue Houston TX",
        "url": "https://www.walmart.com/store/3584-houston-tx",
        "osm": "https://www.openstreetmap.org/way/421099797"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "10411 North Freeway Houston TX",
        "url": "https://www.walmart.com/store/1279-houston-tx",
        "osm": "https://www.openstreetmap.org/way/437412870"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "4412 North Freeway Houston TX",
        "url": "https://www.walmart.com/store/4526-houston-tx",
        "osm": "https://www.openstreetmap.org/way/686754539"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Houston",
        "address": "2727 Dunvale Road Houston TX",
        "url": "https://www.walmart.com/store/2066-houston-tx",
        "osm": "https://www.openstreetmap.org/way/984985983"
      },
      {
        "name": "Welcome Food Center",
        "place": "Houston",
        "address": "Houston",
        "url": "https://www.openstreetmap.org/node/11664554779",
        "osm": "https://www.openstreetmap.org/node/11664554779"
      },
      {
        "name": "Whole Foods Market",
        "place": "Houston",
        "address": "1047 South Voss Road Houston TX",
        "url": "https://www.wholefoodsmarket.com/stores/voss",
        "osm": "https://www.openstreetmap.org/node/3719376292"
      },
      {
        "name": "Whole Foods Market",
        "place": "Houston",
        "address": "1700 Post Oak Boulevard Houston TX",
        "url": "https://www.wholefoodsmarket.com/stores/postoak",
        "osm": "https://www.openstreetmap.org/node/4377349307"
      },
      {
        "name": "Whole Foods Market",
        "place": "Houston",
        "address": "101 North Loop Houston TX",
        "url": "https://www.wholefoodsmarket.com/stores/independenceheights",
        "osm": "https://www.openstreetmap.org/node/7079442786"
      },
      {
        "name": "Whole Foods Market",
        "place": "Houston",
        "address": "4004 Bellaire Boulevard Houston TX",
        "url": "https://www.wholefoodsmarket.com/stores/bellaire",
        "osm": "https://www.openstreetmap.org/way/203396477"
      },
      {
        "name": "Whole Foods Market",
        "place": "Houston",
        "address": "701 Waugh Drive Houston TX",
        "url": "https://www.wholefoodsmarket.com/stores/montrose",
        "osm": "https://www.openstreetmap.org/way/207924994"
      },
      {
        "name": "Whole Foods Market",
        "place": "Houston",
        "address": "2955 Kirby Drive Houston TX",
        "url": "https://www.wholefoodsmarket.com/stores/kirby",
        "osm": "https://www.openstreetmap.org/way/224369921"
      },
      {
        "name": "Wild Fork",
        "place": "Houston",
        "address": "1625 South Voss Road Houston TX",
        "url": "https://www.openstreetmap.org/way/764484401",
        "osm": "https://www.openstreetmap.org/way/764484401"
      }
    ],
    "transit": [
      {
        "name": "Houston METRO",
        "fare": "Xe buýt và tàu địa phương $1,25 · giảm giá $0,60 · trẻ em từ 5 tuổi trở xuống miễn phí.",
        "url": "https://www.ridemetro.org/fares"
      }
    ],
    "cars": [
      {
        "title": "2011 Subaru outback",
        "price": 4000.0,
        "priceLabel": "$4,000",
        "location": "Porter",
        "url": "https://www.craigslist.org/view/d/porter-2011-subaru-outback/cjvJpt5Hc63GhYEEjam75b",
        "thumbnail": "https://images.craigslist.org/00Y0Y_4HgyN3BRALd_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2015 Nissan Murano",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Houston",
        "url": "https://www.craigslist.org/view/d/houston-2015-nissan-murano/ugfux62DMa9Tz1QQpKFczH",
        "thumbnail": "https://images.craigslist.org/00A0A_cFX20GDfNHA_0lM0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "1998 Toyota Tacoma SR5",
        "price": 9995.0,
        "priceLabel": "$9,995",
        "location": "Galveston",
        "url": "https://www.craigslist.org/view/d/galveston-1998-toyota-tacoma-sr5/dL5SShjVFsz6EHwWQCjpdk",
        "thumbnail": "https://images.craigslist.org/00w0w_9LZamP7Vz8_0x20oM_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2000 Mercedes S500",
        "price": 1500.0,
        "priceLabel": "$1,500",
        "location": "Glen Flora",
        "url": "https://www.craigslist.org/view/d/glen-flora-2000-mercedes-s500/crWLVubqR1mkWo51Ka6sD3",
        "thumbnail": "https://images.craigslist.org/00808_1Lh5EBSsTAs_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2017 honda hrv 8900 o cambio",
        "price": 8900.0,
        "priceLabel": "$8,900",
        "location": "Houston",
        "url": "https://www.craigslist.org/view/d/houston-2017-honda-hrv-8900-cambio/3NSSLfXob7fKwNufSvucbZ",
        "thumbnail": "https://images.craigslist.org/00F0F_LICwolTYeZ_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2015 Honda Civic EX-L",
        "price": 2000.0,
        "priceLabel": "$2,000",
        "location": "Houston",
        "url": "https://www.craigslist.org/view/d/houston-2015-honda-civic-ex/r3BDnwAJQj1RqY9UoYFNEN",
        "thumbnail": "https://images.craigslist.org/00000_lF3isu2xr8C_08X06I_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2014 Honda Odyssey EX-L",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Tomball",
        "url": "https://www.craigslist.org/view/d/tomball-2014-honda-odyssey-ex/1amC1oNhaJLpNu6sJgHU7i",
        "thumbnail": "https://images.craigslist.org/00V0V_lsb7Rel6XgK_0wl0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "1955 Chevy truck",
        "price": 35500.0,
        "priceLabel": "$35,500",
        "location": "Houston",
        "url": "https://www.craigslist.org/view/d/houston-1955-chevy-truck/83Fmnr3HcjuNK7znodRSEA",
        "thumbnail": "https://images.craigslist.org/00l0l_bW6Ft668fvv_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2018 kia forte S sedan",
        "price": 5300.0,
        "priceLabel": "$5,300",
        "location": "Houston",
        "url": "https://www.craigslist.org/view/d/houston-2018-kia-forte-sedan/26q25z2z54dNENyV3h7Pgu",
        "thumbnail": "https://images.craigslist.org/00n0n_jbLhVZB54QO_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "Chrysler Apen",
        "price": 1000.0,
        "priceLabel": "$1,000",
        "location": "Houston",
        "url": "https://www.craigslist.org/view/d/houston-chrysler-apen/ewhKQDvcmtpUtMYGQuxgnk",
        "thumbnail": "https://images.craigslist.org/01616_3t1vPbKztu3_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "GMC Yukon runs great",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Sugar Land",
        "url": "https://www.craigslist.org/view/d/sugar-land-gmc-yukon-runs-great/wWrCU1xjM35JqbR6WLBsxu",
        "thumbnail": "https://images.craigslist.org/00505_hBddQfNyQ9F_0jm0ew_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2011 Infiniti G25",
        "price": 4500.0,
        "priceLabel": "$4,500",
        "location": "Pasadena",
        "url": "https://www.craigslist.org/view/d/pasadena-2011-infiniti-g25/x7Y7jDdwPYoE8ruqhAwhVC",
        "thumbnail": "https://images.craigslist.org/00s0s_8PWPvgHuROZ_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://houston.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "houston"
  },
  "TX:Dallas–Fort Worth": {
    "weather": {
      "station": "USW00003927",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00003927&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 65.9,
      "summerF": 84.4,
      "autumnF": 67.5,
      "winterF": 48.3,
      "currentF": 48.2,
      "currentText": "Clear",
      "currentStation": "KDFW",
      "currentStationName": "Dallas/Fort Worth International Airport",
      "currentUrl": "https://api.weather.gov/stations/KDFW/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Adeba Foods To GO",
        "place": "Dallas",
        "address": "6882 Shady Brook Lane Dallas",
        "url": "https://abebafoodstogo.com/",
        "osm": "https://www.openstreetmap.org/node/7936365495"
      },
      {
        "name": "Albertsons",
        "place": "Dallas",
        "address": "320 Casa Linda Plaza Dallas TX",
        "url": "https://local.albertsons.com/tx/dallas/320-casa-linda-plaza.html",
        "osm": "https://www.openstreetmap.org/node/3487775198"
      },
      {
        "name": "Albertsons",
        "place": "Dallas",
        "address": "2828 Motley Drive Mesquite TX",
        "url": "https://local.albertsons.com/tx/mesquite/2828-motley-dr.html",
        "osm": "https://www.openstreetmap.org/way/640650739"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "5828 Abrams Road Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/5828-abrams-road",
        "osm": "https://www.openstreetmap.org/node/3506086256"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "8034 Chrysalis Drive Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/8034-chrysalis-drive",
        "osm": "https://www.openstreetmap.org/node/8645515219"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "2440 West Illinois Avenue Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/2440-w-illinois-ave",
        "osm": "https://www.openstreetmap.org/node/8645606221"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "912 East Irving Boulevard Irving TX",
        "url": "https://stores.aldi.us/tx/irving/912-e-irving-boulevard",
        "osm": "https://www.openstreetmap.org/node/8653906398"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "3128 Forest Lane Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/3128-forest-lane",
        "osm": "https://www.openstreetmap.org/node/8653909315"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "2505 Fort Worth Avenue Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/2505-ft-worth-ave",
        "osm": "https://www.openstreetmap.org/way/466537345"
      },
      {
        "name": "Aldi",
        "place": "Dallas",
        "address": "4120 Gaston Avenue Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/4120-gaston-ave",
        "osm": "https://www.openstreetmap.org/way/627612617"
      },
      {
        "name": "ALDI",
        "place": "Dallas",
        "address": "2926 South Buckner Boulevard Dallas TX",
        "url": "https://stores.aldi.us/tx/dallas/2926-s-buckner-blvd",
        "osm": "https://www.openstreetmap.org/way/673148637"
      },
      {
        "name": "Aldi",
        "place": "Dallas",
        "address": "3635 Gus Thomasson Road Mesquite TX",
        "url": "https://stores.aldi.us/tx/mesquite/3635-gus-thomasson-rd",
        "osm": "https://www.openstreetmap.org/way/860783647"
      },
      {
        "name": "Carnicería La Potosina",
        "place": "Dallas",
        "address": "5302 Singleton Blvd Dallas",
        "url": "https://www.openstreetmap.org/node/13302352701",
        "osm": "https://www.openstreetmap.org/node/13302352701"
      },
      {
        "name": "Cash Saver",
        "place": "Dallas",
        "address": "2130 East Ledbetter Drive Dallas",
        "url": "https://www.openstreetmap.org/way/39577694",
        "osm": "https://www.openstreetmap.org/way/39577694"
      },
      {
        "name": "Cash Saver",
        "place": "Dallas",
        "address": "1201 West Camp Wisdom Road Dallas TX",
        "url": "https://www.openstreetmap.org/way/468820024",
        "osm": "https://www.openstreetmap.org/way/468820024"
      },
      {
        "name": "Central Market",
        "place": "Dallas",
        "address": "10720 Preston Road Dallas TX",
        "url": "https://www.centralmarket.com/locations/dallas-preston-royal",
        "osm": "https://www.openstreetmap.org/way/130519395"
      },
      {
        "name": "Central Market",
        "place": "Dallas",
        "address": "4349 Midway Road Dallas TX",
        "url": "https://www.openstreetmap.org/way/468023097",
        "osm": "https://www.openstreetmap.org/way/468023097"
      },
      {
        "name": "Central Market - H-E-B",
        "place": "Dallas",
        "address": "5750 East Lovers Lane Dallas TX",
        "url": "https://www.centralmarket.com/locations/dallas-lovers-lane",
        "osm": "https://www.openstreetmap.org/way/463968700"
      },
      {
        "name": "Cost+Plus Supermarket",
        "place": "Dallas",
        "address": "1610 Westmoreland Road Dallas",
        "url": "https://www.openstreetmap.org/node/13869733648",
        "osm": "https://www.openstreetmap.org/node/13869733648"
      },
      {
        "name": "Desi Grocery",
        "place": "Dallas",
        "address": "6875 Shady Brook Lane Dallas",
        "url": "https://www.openstreetmap.org/node/13332353790",
        "osm": "https://www.openstreetmap.org/node/13332353790"
      },
      {
        "name": "Eataly",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/13741727999",
        "osm": "https://www.openstreetmap.org/node/13741727999"
      },
      {
        "name": "Eatzi's Gourmet",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/566518227",
        "osm": "https://www.openstreetmap.org/node/566518227"
      },
      {
        "name": "El Rancho",
        "place": "Dallas",
        "address": "2550 Gus Thomasson Road Dallas",
        "url": "https://www.openstreetmap.org/node/10255769047",
        "osm": "https://www.openstreetmap.org/node/10255769047"
      },
      {
        "name": "El Rancho",
        "place": "Dallas",
        "address": "4121 Gaston Avenue Dallas",
        "url": "https://www.openstreetmap.org/way/463994097",
        "osm": "https://www.openstreetmap.org/way/463994097"
      },
      {
        "name": "El Rancho",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/way/673678441",
        "osm": "https://www.openstreetmap.org/way/673678441"
      },
      {
        "name": "El Rancho",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/way/1112732019",
        "osm": "https://www.openstreetmap.org/way/1112732019"
      },
      {
        "name": "El Rancho Supermercado",
        "place": "Dallas",
        "address": "900 655 W Illinois Ave Dallas",
        "url": "https://www.elranchoinc.com",
        "osm": "https://www.openstreetmap.org/node/13302472701"
      },
      {
        "name": "El Rio Grande",
        "place": "Dallas",
        "address": "10815 Webb Chapel Road Dallas",
        "url": "https://www.openstreetmap.org/way/466986664",
        "osm": "https://www.openstreetmap.org/way/466986664"
      },
      {
        "name": "El Rio Grande",
        "place": "Dallas",
        "address": "10325 Lake June Road Dallas",
        "url": "https://www.openstreetmap.org/way/673172636",
        "osm": "https://www.openstreetmap.org/way/673172636"
      },
      {
        "name": "El Rio Grande Latin Market",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/9920839213",
        "osm": "https://www.openstreetmap.org/node/9920839213"
      },
      {
        "name": "El Rio Grande Latin Market",
        "place": "Dallas",
        "address": "Maple Avenue Dallas TX",
        "url": "https://www.openstreetmap.org/node/11805733713",
        "osm": "https://www.openstreetmap.org/node/11805733713"
      },
      {
        "name": "El Rio Grande Latin Market",
        "place": "Dallas",
        "address": "3035 North Buckner Boulevard Dallas TX",
        "url": "https://www.openstreetmap.org/way/466454021",
        "osm": "https://www.openstreetmap.org/way/466454021"
      },
      {
        "name": "Fiesta",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/10245608678",
        "osm": "https://www.openstreetmap.org/node/10245608678"
      },
      {
        "name": "Fiesta",
        "place": "Dallas",
        "address": "3030 South Lancaster Road Dallas TX",
        "url": "https://www.openstreetmap.org/way/421678558",
        "osm": "https://www.openstreetmap.org/way/421678558"
      },
      {
        "name": "Fiesta",
        "place": "Dallas",
        "address": "611 West Jefferson Boulevard Dallas",
        "url": "https://www.openstreetmap.org/way/465273139",
        "osm": "https://www.openstreetmap.org/way/465273139"
      },
      {
        "name": "Fiesta",
        "place": "Dallas",
        "address": "10121 Lake June Road Dallas TX",
        "url": "https://www.openstreetmap.org/way/465687144",
        "osm": "https://www.openstreetmap.org/way/465687144"
      },
      {
        "name": "Fiesta",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/way/466984203",
        "osm": "https://www.openstreetmap.org/way/466984203"
      },
      {
        "name": "Fiesta #57",
        "place": "Dallas",
        "address": "2951 South Buckner Boulevard Dallas",
        "url": "https://www.openstreetmap.org/way/465658444",
        "osm": "https://www.openstreetmap.org/way/465658444"
      },
      {
        "name": "Fiesta Mart",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/9921266908",
        "osm": "https://www.openstreetmap.org/node/9921266908"
      },
      {
        "name": "Fiesta Mart",
        "place": "Dallas",
        "address": "5334 Ross Avenue Dallas",
        "url": "https://www.fiestamart.com/store/5334-ross-ave_store-40/",
        "osm": "https://www.openstreetmap.org/node/11840584104"
      },
      {
        "name": "Fiesta Mart",
        "place": "Dallas",
        "address": "9727 Webb Chapel Road Dallas",
        "url": "https://www.openstreetmap.org/way/466968243",
        "osm": "https://www.openstreetmap.org/way/466968243"
      },
      {
        "name": "Fiesta Mart",
        "place": "Dallas",
        "address": "2225 W Ledbetter Dr Dallas TX",
        "url": "https://fiestamart.com/",
        "osm": "https://www.openstreetmap.org/way/467264787"
      },
      {
        "name": "Fiesta Mart",
        "place": "Dallas",
        "address": "11445 Garland Road Dallas TX",
        "url": "https://www.openstreetmap.org/way/468042152",
        "osm": "https://www.openstreetmap.org/way/468042152"
      },
      {
        "name": "Food Land",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/10586923244",
        "osm": "https://www.openstreetmap.org/node/10586923244"
      },
      {
        "name": "Food Rite",
        "place": "Dallas",
        "address": "2215 South Marsalis Avenue Dallas",
        "url": "https://www.openstreetmap.org/way/466542211",
        "osm": "https://www.openstreetmap.org/way/466542211"
      },
      {
        "name": "Foxtrot Market",
        "place": "Dallas",
        "address": "6565 Hillcrest Avenue Dallas TX",
        "url": "https://foxtrotco.com/stores/university-park",
        "osm": "https://www.openstreetmap.org/node/8677768112"
      },
      {
        "name": "Grocery Services North",
        "place": "Dallas",
        "address": "1050 North Westmoreland Road Dallas TX",
        "url": "https://www.groceryservicesnorth.com/locations",
        "osm": "https://www.openstreetmap.org/node/13564824496"
      },
      {
        "name": "H Mart",
        "place": "Dallas",
        "address": "2534 Royal Lane Dallas",
        "url": "https://www.hmart.com/store/dallas-harry-hines-tx-75229/eaa39cbb-b4dc-4a3e-a06d-96c38d597d4b",
        "osm": "https://www.openstreetmap.org/way/465056079"
      },
      {
        "name": "Jerry's Super Market",
        "place": "Dallas",
        "address": "1719 Singleton Boulevard Dallas",
        "url": "https://jerryssupermarkets.com/",
        "osm": "https://www.openstreetmap.org/way/465522611"
      },
      {
        "name": "Jerry's Supermarket",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/way/465273272",
        "osm": "https://www.openstreetmap.org/way/465273272"
      },
      {
        "name": "Jimmy's Food Store",
        "place": "Dallas",
        "address": "4901 Bryan Street Dallas TX",
        "url": "https://www.jimmysfoodstore.com/",
        "osm": "https://www.openstreetmap.org/way/463908595"
      },
      {
        "name": "Joe V's Smart Shop",
        "place": "Dallas",
        "address": "7700 Samuell Boulevard Dallas",
        "url": "https://www.joevsmartshop.com/locations/buckner",
        "osm": "https://www.openstreetmap.org/way/1499243774"
      },
      {
        "name": "Ko Mart",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/11164211256",
        "osm": "https://www.openstreetmap.org/node/11164211256"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "752 Wynnewood Village Shp Center Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/wynnewood-village/035/00213",
        "osm": "https://www.openstreetmap.org/node/9925816401"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "4142 Cedar Springs Road Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/kroger-fresh-fare-dallas/035/00528",
        "osm": "https://www.openstreetmap.org/way/221378900"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "4901 Maple Avenue Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/kroger-fresh-fare-dallas/035/00509",
        "osm": "https://www.openstreetmap.org/way/239023341"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "5665 East Mockingbird Lane Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/kroger-dallas/035/00518",
        "osm": "https://www.openstreetmap.org/way/463968493"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "10677 East Northwest Highway Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/northview-plaza/035/00511",
        "osm": "https://www.openstreetmap.org/way/468095465"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "9150 Forest Lane Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/forest-lane/035/00588",
        "osm": "https://www.openstreetmap.org/way/468118479"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "4241 North Haskell Avenue Dallas TX",
        "url": "https://www.kroger.com/stores/grocery/tx/dallas/kroger-fresh-fare-dallas/035/00529",
        "osm": "https://www.openstreetmap.org/way/472236894"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "515 South Macarthur Boulevard Irving TX",
        "url": "https://www.kroger.com/stores/grocery/tx/irving/south-irving/035/00495",
        "osm": "https://www.openstreetmap.org/way/648277857"
      },
      {
        "name": "Kroger",
        "place": "Dallas",
        "address": "3600 Gus Thomasson Road Mesquite TX",
        "url": "https://www.kroger.com/stores/grocery/tx/mesquite/towne-crossing/035/00450",
        "osm": "https://www.openstreetmap.org/way/830161350"
      },
      {
        "name": "Kuby's Sausage House",
        "place": "Dallas",
        "address": "6601 Snider Plaza Dallas TX",
        "url": "https://kubys.com/",
        "osm": "https://www.openstreetmap.org/way/288248262"
      },
      {
        "name": "La Azteca Meat Market",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/6258917914",
        "osm": "https://www.openstreetmap.org/node/6258917914"
      },
      {
        "name": "La Azteca Meat Market",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/6262841615",
        "osm": "https://www.openstreetmap.org/node/6262841615"
      },
      {
        "name": "La Azteca Meat Market",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/10754519532",
        "osm": "https://www.openstreetmap.org/node/10754519532"
      },
      {
        "name": "La Michoaca",
        "place": "Dallas",
        "address": "800 West Jefferson Boulevard Dallas",
        "url": "https://www.openstreetmap.org/way/465273283",
        "osm": "https://www.openstreetmap.org/way/465273283"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/7907166134",
        "osm": "https://www.openstreetmap.org/node/7907166134"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Dallas",
        "address": "Irving TX",
        "url": "https://www.openstreetmap.org/node/13663210165",
        "osm": "https://www.openstreetmap.org/node/13663210165"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Dallas",
        "address": "2420 North Fitzhugh Avenue Dallas",
        "url": "https://www.lamichoacanameatmarket.com/en/2420-n-fitzhugh-ave-dallas/",
        "osm": "https://www.openstreetmap.org/way/463900478"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Dallas",
        "address": "8707 East R L Thornton Freeway Dallas TX",
        "url": "https://www.openstreetmap.org/way/466447141",
        "osm": "https://www.openstreetmap.org/way/466447141"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "Dallas",
        "address": "5200 Gus Thomasson Road Dallas",
        "url": "https://www.openstreetmap.org/way/468031999",
        "osm": "https://www.openstreetmap.org/way/468031999"
      },
      {
        "name": "Mailbox Express",
        "place": "Dallas",
        "address": "8365 Park Lane Dallas",
        "url": "https://www.openstreetmap.org/node/13332271470",
        "osm": "https://www.openstreetmap.org/node/13332271470"
      },
      {
        "name": "Maru Grocers",
        "place": "Dallas",
        "address": "8353 Park Lane Dallas",
        "url": "https://www.openstreetmap.org/node/7936365504",
        "osm": "https://www.openstreetmap.org/node/7936365504"
      },
      {
        "name": "Myanmar Store Asian Groceries",
        "place": "Dallas",
        "address": "6887 Shady Brook Lane Dallas",
        "url": "https://www.openstreetmap.org/node/7936365488",
        "osm": "https://www.openstreetmap.org/node/7936365488"
      },
      {
        "name": "Natural Grocers",
        "place": "Dallas",
        "address": "9440 Garland Road Dallas TX",
        "url": "https://www.openstreetmap.org/node/7932808466",
        "osm": "https://www.openstreetmap.org/node/7932808466"
      },
      {
        "name": "Natural Grocers",
        "place": "Dallas",
        "address": "11661 Preston Road Dallas TX",
        "url": "https://www.naturalgrocers.com/store/dallas-preston-and-forest",
        "osm": "https://www.openstreetmap.org/node/10245712684"
      },
      {
        "name": "Next Exit Logistics",
        "place": "Dallas",
        "address": "200 West Commerce Street Dallas TX",
        "url": "https://nextexitlogistics.com/",
        "osm": "https://www.openstreetmap.org/node/12140021739"
      },
      {
        "name": "Parkit Market Food Store",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/10198663721",
        "osm": "https://www.openstreetmap.org/node/10198663721"
      },
      {
        "name": "Save-A-Lot",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://savealot.com/grocery-stores/dallas-75216-61348/",
        "osm": "https://www.openstreetmap.org/node/10647085389"
      },
      {
        "name": "Savers Cost Plus",
        "place": "Dallas",
        "address": "Irving TX",
        "url": "https://www.openstreetmap.org/way/648263507",
        "osm": "https://www.openstreetmap.org/way/648263507"
      },
      {
        "name": "Shine Grocery Store",
        "place": "Dallas",
        "address": "8361 Park Lane Dallas",
        "url": "https://www.openstreetmap.org/node/13332271469",
        "osm": "https://www.openstreetmap.org/node/13332271469"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Dallas",
        "address": "6465 East Mockingbird Lane Dallas TX",
        "url": "https://www.sprouts.com/store/tx/dallas/160-hillside-dallas/",
        "osm": "https://www.openstreetmap.org/node/11656096571"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Dallas",
        "address": "1800 North Henderson Avenue Dallas TX",
        "url": "https://www.sprouts.com/store/tx/dallas/dallas-henderson-ave/",
        "osm": "https://www.openstreetmap.org/way/463908427"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Dallas",
        "address": "11722 Marsh Lane Dallas TX",
        "url": "https://www.sprouts.com/store/tx/dallas/dallas-marsh-ln/",
        "osm": "https://www.openstreetmap.org/way/668780328"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Dallas",
        "address": "7110 Skillman Street Dallas TX",
        "url": "https://www.sprouts.com/store/tx/dallas/lake-highlands/",
        "osm": "https://www.openstreetmap.org/way/695503805"
      },
      {
        "name": "Sprouts Market",
        "place": "Dallas",
        "address": "2045 Fort Worth Avenue Dallas",
        "url": "https://www.openstreetmap.org/way/465780319",
        "osm": "https://www.openstreetmap.org/way/465780319"
      },
      {
        "name": "Super Mercado Mexico",
        "place": "Dallas",
        "address": "5535 Columbia Avenue Dallas",
        "url": "https://www.openstreetmap.org/way/465726972",
        "osm": "https://www.openstreetmap.org/way/465726972"
      },
      {
        "name": "Super Mercado Monterrey",
        "place": "Dallas",
        "address": "Dallas",
        "url": "https://www.openstreetmap.org/node/652720132",
        "osm": "https://www.openstreetmap.org/node/652720132"
      },
      {
        "name": "Supermercado el Cerrito",
        "place": "Dallas",
        "address": "10880 Ferguson Road Dallas",
        "url": "https://www.openstreetmap.org/node/13993661165",
        "osm": "https://www.openstreetmap.org/node/13993661165"
      },
      {
        "name": "Supermercado Monterrey",
        "place": "Dallas",
        "address": "5306 West Davis Street Dallas",
        "url": "https://www.openstreetmap.org/way/466725368",
        "osm": "https://www.openstreetmap.org/way/466725368"
      },
      {
        "name": "Target",
        "place": "Dallas",
        "address": "8335 Westchester Drive Dallas TX",
        "url": "https://www.target.com/sl/dallas-preston-center/3292",
        "osm": "https://www.openstreetmap.org/node/6909905077"
      },
      {
        "name": "Target",
        "place": "Dallas",
        "address": "2417 North Haskell Avenue Dallas TX",
        "url": "https://www.target.com/sl/cityplace-market/875",
        "osm": "https://www.openstreetmap.org/way/28671652"
      },
      {
        "name": "Target",
        "place": "Dallas",
        "address": "6464 East Northwest Highway Dallas TX",
        "url": "https://www.target.com/sl/medallion/55",
        "osm": "https://www.openstreetmap.org/way/466473168"
      },
      {
        "name": "Target",
        "place": "Dallas",
        "address": "9440 Marsh Lane Dallas TX",
        "url": "https://www.target.com/sl/love-field/947",
        "osm": "https://www.openstreetmap.org/way/466984272"
      },
      {
        "name": "Target",
        "place": "Dallas",
        "address": "6419 Skillman Street Dallas TX",
        "url": "https://www.target.com/sl/northeast-dallas-skillman/1784",
        "osm": "https://www.openstreetmap.org/way/468419497"
      },
      {
        "name": "Target",
        "place": "Dallas",
        "address": "39739 Lyndon B Johnson Freeway Dallas TX",
        "url": "https://www.target.com/sl/dallas-south/2334",
        "osm": "https://www.openstreetmap.org/way/468820087"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "522 Royal Lane Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/522-royal-ln.html",
        "osm": "https://www.openstreetmap.org/node/2830139512"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "7331 Gaston Avenue Dallas",
        "url": "https://local.tomthumb.com/tx/dallas/7331-gaston-ave.html",
        "osm": "https://www.openstreetmap.org/node/5170071242"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "2380 North Field Street Dallas TX",
        "url": "https://www.openstreetmap.org/node/7426046893",
        "osm": "https://www.openstreetmap.org/node/7426046893"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "2727 Live Oak Street Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/2727-live-oak-st.html",
        "osm": "https://www.openstreetmap.org/node/11783387998"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "3878 Oak Lawn Avenue Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/3878-oaklawn-ave-18.html",
        "osm": "https://www.openstreetmap.org/node/14244481724"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "11920 Preston Road Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/11920-preston-rd.html",
        "osm": "https://www.openstreetmap.org/way/130518750"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "6333 East Mockingbird Lane Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/6333-e-mockingbird-ln.html",
        "osm": "https://www.openstreetmap.org/way/130522857"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "4001 Villanova Street Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/4001-villanova-st.html",
        "osm": "https://www.openstreetmap.org/way/130523158"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "3757 Forest Lane Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/3757-forest-ln.html",
        "osm": "https://www.openstreetmap.org/way/130523461"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "5809 East Lovers Lane Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/5809-e-lovers-ln.html",
        "osm": "https://www.openstreetmap.org/way/463968663"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "315 South Hampton Road Dallas",
        "url": "https://local.tomthumb.com/tx/dallas/315-s-hampton-rd.html",
        "osm": "https://www.openstreetmap.org/way/466708726"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "8698 Skillman Street Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/8698-skillman-st.html",
        "osm": "https://www.openstreetmap.org/way/468104675"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "7700 West Northwest Highway Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/7700-northwest-hwy.html",
        "osm": "https://www.openstreetmap.org/way/468419689"
      },
      {
        "name": "Tom Thumb",
        "place": "Dallas",
        "address": "10455 North Central Expressway Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/10455-n-central-expwy.html",
        "osm": "https://www.openstreetmap.org/way/713707866"
      },
      {
        "name": "Tom Thumb 1973",
        "place": "Dallas",
        "address": "7000 Sinder Plaza Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/7000-snider-plaza.html",
        "osm": "https://www.openstreetmap.org/way/131149644"
      },
      {
        "name": "Tom Thumb 2990",
        "place": "Dallas",
        "address": "7117 Inwood Road Dallas TX",
        "url": "https://local.tomthumb.com/tx/dallas/7117-inwood-rd.html",
        "osm": "https://www.openstreetmap.org/way/130520132"
      },
      {
        "name": "Trader Joe's",
        "place": "Dallas",
        "address": "5550 West Lovers Lane Dallas TX",
        "url": "https://locations.traderjoes.com/tx/dallas/405/",
        "osm": "https://www.openstreetmap.org/node/5910778051"
      },
      {
        "name": "Trader Joe's",
        "place": "Dallas",
        "address": "4525 Cole Avenue Dallas TX",
        "url": "https://locations.traderjoes.com/tx/dallas/400/",
        "osm": "https://www.openstreetmap.org/node/5910786110"
      },
      {
        "name": "Trader Joe's",
        "place": "Dallas",
        "address": "7939 Walnut Hill Lane Dallas TX",
        "url": "https://locations.traderjoes.com/tx/dallas/401/",
        "osm": "https://www.openstreetmap.org/way/454784212"
      },
      {
        "name": "Trader Joe's",
        "place": "Dallas",
        "address": "2001 Greenville Avenue Dallas TX",
        "url": "https://locations.traderjoes.com/tx/dallas/403/",
        "osm": "https://www.openstreetmap.org/way/463908386"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Dallas",
        "address": "2305 North Central Expressway Dallas TX",
        "url": "https://www.walmart.com/store/3341-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/221394561"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Dallas",
        "address": "2827 South Buckner Boulevard Dallas TX",
        "url": "https://www.walmart.com/store/3015-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/673148729"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Dallas",
        "address": "2275 Gus Thomasson Road Dallas TX",
        "url": "https://www.walmart.com/store/5021-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/680601182"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Dallas",
        "address": "1521 North Cockrell Hill Road Dallas TX",
        "url": "https://www.walmart.com/store/5147-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/29190522"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Dallas",
        "address": "9382 Lyndon B Johnson Freeway Dallas TX",
        "url": "https://www.walmart.com/store/2427-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/73228271"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Dallas",
        "address": "6185 Retail Road Dallas TX",
        "url": "https://www.walmart.com/store/5823-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/210908130"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Dallas",
        "address": "7401 Samuell Boulevard Dallas TX",
        "url": "https://www.walmart.com/store/2667-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/465693219"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Dallas",
        "address": "200 Short Boulevard Dallas TX",
        "url": "https://www.walmart.com/store/3014-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/473412570"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Dallas",
        "address": "9410 Webb Chapel Road Dallas TX",
        "url": "https://www.walmart.com/store/5889-dallas-tx",
        "osm": "https://www.openstreetmap.org/way/475706099"
      },
      {
        "name": "Whole Foods Market",
        "place": "Dallas",
        "address": "8190 Park Lane Dallas TX",
        "url": "https://www.wholefoodsmarket.com/stores/parklane",
        "osm": "https://www.openstreetmap.org/node/1598184139"
      },
      {
        "name": "Whole Foods Market",
        "place": "Dallas",
        "address": "2510 McKinney Avenue Dallas TX",
        "url": "https://www.wholefoodsmarket.com/stores/uptowndallas",
        "osm": "https://www.openstreetmap.org/node/4495272305"
      },
      {
        "name": "Whole Foods Market",
        "place": "Dallas",
        "address": "4100 Lomo Alto Drive Highland Park TX",
        "url": "https://www.wholefoodsmarket.com/stores/highlandpark",
        "osm": "https://www.openstreetmap.org/way/222817007"
      },
      {
        "name": "Whole Foods Market",
        "place": "Dallas",
        "address": "2118 Abrams Road Dallas TX",
        "url": "https://www.wholefoodsmarket.com/stores/lakewood",
        "osm": "https://www.openstreetmap.org/way/465726481"
      },
      {
        "name": "Whole Foods Market",
        "place": "Dallas",
        "address": "11700 Preston Road Dallas TX",
        "url": "https://www.wholefoodsmarket.com/stores/preston",
        "osm": "https://www.openstreetmap.org/way/469493495"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "3563 Alton Road Fort Worth TX",
        "url": "https://local.albertsons.com/tx/fort-worth/3563-alton-rd.html",
        "osm": "https://www.openstreetmap.org/node/2690509561"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "850 East Loop 820 Fort Worth TX",
        "url": "https://local.albertsons.com/tx/fort-worth/850-e-loop-820.html",
        "osm": "https://www.openstreetmap.org/node/4949218394"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "4400 Western Center Boulevard Fort Worth TX",
        "url": "https://local.albertsons.com/tx/fort-worth/4400-western-center-blvd.html",
        "osm": "https://www.openstreetmap.org/way/44976791"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "7400 Oakmont Boulevard Fort Worth TX",
        "url": "https://local.albertsons.com/tx/fort-worth/7400-oakmont-blvd.html",
        "osm": "https://www.openstreetmap.org/way/152383316"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "6700 West Freeway Fort Worth TX",
        "url": "https://local.albertsons.com/tx/fort-worth/6700-w-freeway.html",
        "osm": "https://www.openstreetmap.org/way/163933545"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "3525 Sycamore School Road Fort Worth TX",
        "url": "https://local.albertsons.com/tx/fort-worth/3525-sycamore-school-rd.html",
        "osm": "https://www.openstreetmap.org/way/504081894"
      },
      {
        "name": "Albertsons",
        "place": "Fort Worth",
        "address": "6308 Lake Worth Boulevard Lake Worth TX",
        "url": "https://local.albertsons.com/tx/lake-worth/6308-lake-worth-blvd.html",
        "osm": "https://www.openstreetmap.org/way/667574898"
      },
      {
        "name": "ALDI",
        "place": "Fort Worth",
        "address": "3173 Denton Highway Haltom City TX",
        "url": "https://stores.aldi.us/tx/haltom-city/3173-denton-highway",
        "osm": "https://www.openstreetmap.org/node/7148351389"
      },
      {
        "name": "Aldi",
        "place": "Fort Worth",
        "address": "5617 South Hulen Street Fort Worth TX",
        "url": "https://stores.aldi.us/tx/ft.-worth/5617-s-hulen-st",
        "osm": "https://www.openstreetmap.org/way/44624657"
      },
      {
        "name": "ALDI",
        "place": "Fort Worth",
        "address": "700 Alta Mere Drive Fort Worth TX",
        "url": "https://stores.aldi.us/tx/ft.-worth/700-alta-mere",
        "osm": "https://www.openstreetmap.org/way/514821437"
      },
      {
        "name": "Brookshire's",
        "place": "Fort Worth",
        "address": "6708 Lake Worth Blvd Lake Worth TX",
        "url": "https://www.openstreetmap.org/node/6093267338",
        "osm": "https://www.openstreetmap.org/node/6093267338"
      },
      {
        "name": "Central Market",
        "place": "Fort Worth",
        "address": "4651 West Freeway Fort Worth TX",
        "url": "https://www.centralmarket.com/locations/fort-worth",
        "osm": "https://www.openstreetmap.org/way/256387156"
      },
      {
        "name": "El Rancho Supermercado",
        "place": "Fort Worth",
        "address": "1212 North Beach Street Fort Worth",
        "url": "https://www.openstreetmap.org/way/497759373",
        "osm": "https://www.openstreetmap.org/way/497759373"
      },
      {
        "name": "El Rancho Supermercado",
        "place": "Fort Worth",
        "address": "4812 South Freeway Fort Worth TX",
        "url": "https://www.openstreetmap.org/way/498365481",
        "osm": "https://www.openstreetmap.org/way/498365481"
      },
      {
        "name": "Fiesta Mart",
        "place": "Fort Worth",
        "address": "Fort Worth",
        "url": "https://www.openstreetmap.org/node/9211268750",
        "osm": "https://www.openstreetmap.org/node/9211268750"
      },
      {
        "name": "Fiesta Mart",
        "place": "Fort Worth",
        "address": "2716 8th Avenue Fort Worth",
        "url": "https://www.fiestamart.com/store/2700-8th-ave_store-61/",
        "osm": "https://www.openstreetmap.org/way/498398410"
      },
      {
        "name": "Fiesta Mart",
        "place": "Fort Worth",
        "address": "7809 Camp Bowie West Boulevard Fort Worth",
        "url": "https://www.openstreetmap.org/way/500467636",
        "osm": "https://www.openstreetmap.org/way/500467636"
      },
      {
        "name": "Fiesta Mart",
        "place": "Fort Worth",
        "address": "4209 East Berry Street Fort Worth",
        "url": "https://www.openstreetmap.org/way/504049437",
        "osm": "https://www.openstreetmap.org/way/504049437"
      },
      {
        "name": "Fiesta Mart",
        "place": "Fort Worth",
        "address": "201 Northeast 28th Street Fort Worth",
        "url": "https://www.openstreetmap.org/way/505381074",
        "osm": "https://www.openstreetmap.org/way/505381074"
      },
      {
        "name": "Fiesta Mart",
        "place": "Fort Worth",
        "address": "4200 South Freeway Fort Worth",
        "url": "https://www.openstreetmap.org/way/738219829",
        "osm": "https://www.openstreetmap.org/way/738219829"
      },
      {
        "name": "Food City",
        "place": "Fort Worth",
        "address": "1200 East Long Avenue Fort Worth",
        "url": "https://www.openstreetmap.org/way/56029785",
        "osm": "https://www.openstreetmap.org/way/56029785"
      },
      {
        "name": "Foodland",
        "place": "Fort Worth",
        "address": "Fort Worth",
        "url": "https://www.openstreetmap.org/node/4952719007",
        "osm": "https://www.openstreetmap.org/node/4952719007"
      },
      {
        "name": "Kroger",
        "place": "Fort Worth",
        "address": "3510 Altamesa Boulevard Fort Worth TX",
        "url": "https://www.kroger.com/stores/grocery/tx/fort-worth/alta-mesa/035/00224",
        "osm": "https://www.openstreetmap.org/node/4952638672"
      },
      {
        "name": "Kroger",
        "place": "Fort Worth",
        "address": "7201 Boulevard 26 North Richland Hills TX",
        "url": "https://www.kroger.com/stores/grocery/tx/north-richland-hills/greater-richland-plaza/035/00807",
        "osm": "https://www.openstreetmap.org/node/11656096579"
      },
      {
        "name": "Kroger",
        "place": "Fort Worth",
        "address": "4551 Western Center Boulevard Fort Worth TX",
        "url": "https://www.kroger.com/stores/grocery/tx/fort-worth/beach-western/035/00536",
        "osm": "https://www.openstreetmap.org/way/47158477"
      },
      {
        "name": "Kroger",
        "place": "Fort Worth",
        "address": "3120 South University Drive Fort Worth TX",
        "url": "https://www.kroger.com/stores/grocery/tx/fort-worth/tcu-store/035/00520",
        "osm": "https://www.openstreetmap.org/way/499930084"
      },
      {
        "name": "Kroger",
        "place": "Fort Worth",
        "address": "1653 Basswood Boulevard Fort Worth TX",
        "url": "https://www.kroger.com/stores/grocery/tx/fort-worth/basswood/035/00530",
        "osm": "https://www.openstreetmap.org/way/505923832"
      },
      {
        "name": "Kroger",
        "place": "Fort Worth",
        "address": "9114 Camp Bowie West Boulevard Fort Worth TX",
        "url": "https://www.kroger.com/stores/grocery/tx/fort-worth/westside-market/035/00439",
        "osm": "https://www.openstreetmap.org/way/782549344"
      },
      {
        "name": "Nguyen Loi Oriental Supermarket",
        "place": "Fort Worth",
        "address": "Fort Worth",
        "url": "https://www.openstreetmap.org/node/7148351425",
        "osm": "https://www.openstreetmap.org/node/7148351425"
      },
      {
        "name": "Rip Grande Supermarket",
        "place": "Fort Worth",
        "address": "Fort Worth",
        "url": "https://www.openstreetmap.org/node/4952718997",
        "osm": "https://www.openstreetmap.org/node/4952718997"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Fort Worth",
        "address": "6300 Waverly Way Fort Worth TX",
        "url": "https://www.sprouts.com/store/tx/fort-worth/fort-worth-camp-bowie/",
        "osm": "https://www.openstreetmap.org/node/11656096578"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Fort Worth",
        "address": "4650 Southwest Loop 820 Fort Worth TX",
        "url": "https://www.sprouts.com/store/tx/fort-worth/fort-worth/",
        "osm": "https://www.openstreetmap.org/way/264209515"
      },
      {
        "name": "Supermercado Monterrey",
        "place": "Fort Worth",
        "address": "1300 Lee Avenue Fort Worth",
        "url": "https://www.openstreetmap.org/way/499183206",
        "osm": "https://www.openstreetmap.org/way/499183206"
      },
      {
        "name": "Target",
        "place": "Fort Worth",
        "address": "5700 Overton Ridge Boulevard Fort Worth TX",
        "url": "https://www.target.com/sl/cityview/1770",
        "osm": "https://www.openstreetmap.org/way/152376469"
      },
      {
        "name": "Target",
        "place": "Fort Worth",
        "address": "751 Alta Mere Drive Fort Worth TX",
        "url": "https://www.target.com/sl/ridgmar/2425",
        "osm": "https://www.openstreetmap.org/way/163933924"
      },
      {
        "name": "Target",
        "place": "Fort Worth",
        "address": "6604 Lake Worth Boulevard Lake Worth TX",
        "url": "https://www.target.com/sl/lake-worth/2008",
        "osm": "https://www.openstreetmap.org/way/361085614"
      },
      {
        "name": "Target",
        "place": "Fort Worth",
        "address": "301 Carroll Street Fort Worth TX",
        "url": "https://www.target.com/sl/fort-worth-central/2042",
        "osm": "https://www.openstreetmap.org/way/483463499"
      },
      {
        "name": "Tom Thumb",
        "place": "Fort Worth",
        "address": "6377 Camp Bowie Boulevard Fort Worth TX",
        "url": "https://local.tomthumb.com/tx/fort-worth/6377-camp-bowie-blvd.html",
        "osm": "https://www.openstreetmap.org/way/130337672"
      },
      {
        "name": "Tom Thumb",
        "place": "Fort Worth",
        "address": "3100 South Hulen Street Fort Worth TX",
        "url": "https://local.tomthumb.com/tx/fort-worth/3100-s-hulen-st.html",
        "osm": "https://www.openstreetmap.org/way/130350917"
      },
      {
        "name": "Tom Thumb",
        "place": "Fort Worth",
        "address": "2400 West 7th Street Fort Worth TX",
        "url": "https://local.tomthumb.com/tx/fort-worth/2400-w-7th-st.html",
        "osm": "https://www.openstreetmap.org/way/497506575"
      },
      {
        "name": "Town Talk Foods",
        "place": "Fort Worth",
        "address": "3921 East 1st Street Fort Worth",
        "url": "https://www.openstreetmap.org/node/13361620501",
        "osm": "https://www.openstreetmap.org/node/13361620501"
      },
      {
        "name": "Trader Joe's",
        "place": "Fort Worth",
        "address": "2701 South Hulen Street Fort Worth TX",
        "url": "https://locations.traderjoes.com/tx/fort-worth/404/",
        "osm": "https://www.openstreetmap.org/way/498953330"
      },
      {
        "name": "Vietnam Plaza Super Market",
        "place": "Fort Worth",
        "address": "Fort Worth",
        "url": "https://www.openstreetmap.org/node/6477306029",
        "osm": "https://www.openstreetmap.org/node/6477306029"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Fort Worth",
        "address": "717 West Berry Street Fort Worth TX",
        "url": "https://www.walmart.com/store/3135-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/499979638"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Fort Worth",
        "address": "6756 West Vickery Boulevard Fort Worth TX",
        "url": "https://www.walmart.com/store/3419-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/500461009"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Fort Worth",
        "address": "6604 Boulevard 26 Richland Hills TX",
        "url": "https://www.walmart.com/store/6578/richland-hills-tx",
        "osm": "https://www.openstreetmap.org/way/679318506"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "6770 Westworth Boulevard Westworth Village TX",
        "url": "https://www.walmart.com/store/940-westworth-village-tx",
        "osm": "https://www.openstreetmap.org/way/28320343"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "6300 Oakmont Boulevard Fort Worth TX",
        "url": "https://www.walmart.com/store/590-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/40810665"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "6360 Lake Worth Boulevard Lake Worth TX",
        "url": "https://www.walmart.com/store/972-lake-worth-tx",
        "osm": "https://www.openstreetmap.org/way/361085765"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "3851 Airport Freeway Fort Worth TX",
        "url": "https://www.walmart.com/store/5312-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/497759714"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "2900 Renaissance Square Fort Worth TX",
        "url": "https://www.walmart.com/store/3044-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/503802799"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "7451 McCart Avenue Fort Worth TX",
        "url": "https://www.walmart.com/store/2978-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/504081820"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "2245 Jacksboro Highway Fort Worth TX",
        "url": "https://www.walmart.com/store/4165-fort-worth-tx",
        "osm": "https://www.openstreetmap.org/way/505351823"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fort Worth",
        "address": "6401 Northeast Loop 820 North Richland Hills TX",
        "url": "https://www.walmart.com/store/807/north-richland%20hill-tx/whats-new",
        "osm": "https://www.openstreetmap.org/way/670793683"
      },
      {
        "name": "Whole Foods Market (WFM)",
        "place": "Fort Worth",
        "address": "3720 Convair Drive Fort Worth TX",
        "url": "https://www.wholefoodsmarket.com/stores/fortworth",
        "osm": "https://www.openstreetmap.org/node/4949160008"
      },
      {
        "name": "WinCo Foods",
        "place": "Fort Worth",
        "address": "5152 Rufe Snow Dr Fort Worth",
        "url": "https://wincofoods.com/",
        "osm": "https://www.openstreetmap.org/node/10316833509"
      },
      {
        "name": "WinCo Foods",
        "place": "Fort Worth",
        "address": "8000 Crowley Road Fort Worth TX",
        "url": "https://www.wincofoods.com/",
        "osm": "https://www.openstreetmap.org/way/504074901"
      }
    ],
    "transit": [
      {
        "name": "Dallas Area Rapid Transit (DART)",
        "fare": "Vé địa phương 3 giờ $3,00 · giảm giá $1,50 · vé ngày $6 / $3 · vé 31 ngày $126 / $63. Có hiệu lực từ 1/3/2026.",
        "url": "https://www.dart.org/fare/general-fares-and-overview/fares"
      },
      {
        "name": "Trinity Metro (Fort Worth)",
        "fare": "Vé địa phương một chiều $2 · giảm giá $1 · vé ngày $4 · vé 7 ngày $18. Giá từ 1/3/2026.",
        "url": "https://ridetrinitymetro.org/tickets/"
      }
    ],
    "cars": [
      {
        "title": "2003 Dodge Ram 2500 Cummins 4x4",
        "price": 9500.0,
        "priceLabel": "$9,500",
        "location": "Arlington",
        "url": "https://www.craigslist.org/view/d/arlington-2003-dodge-ram-2500-cummins/3d3gzVt5ZSX7cFEf3vRd44",
        "thumbnail": "https://images.craigslist.org/00h0h_hQ82fR1GLWN_0t20CI_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2001 f350 7.3 liter pwr stroke",
        "price": 20000.0,
        "priceLabel": "$20,000",
        "location": "Fort Worth",
        "url": "https://www.craigslist.org/view/d/fort-worth-2001-liter-pwr-stroke/cp6SLSzbAUvB3rhtTMaA9E",
        "thumbnail": "https://images.craigslist.org/00M0M_75zvw0FE4VS_0lM0CI_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2018 Ford Expedition",
        "price": 18000.0,
        "priceLabel": "$18,000",
        "location": "Rockwall",
        "url": "https://www.craigslist.org/view/d/rockwall-2018-ford-expedition/dk26uWT9vigpYX9g3BL3hk",
        "thumbnail": "https://images.craigslist.org/00D0D_bAbsz32s4ZL_1320MM_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford taurus Police interceptor",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Farmersville",
        "url": "https://www.craigslist.org/view/d/farmersville-2013-ford-taurus-police/3WeDZmo8h4ZLD8KWQYWZA6",
        "thumbnail": "https://images.craigslist.org/00K0K_cUTcDJHuZIN_0zD0t2_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2014 CHEVY TRAVERSE LT",
        "price": 5999.0,
        "priceLabel": "$5,999",
        "location": "Fort Worth",
        "url": "https://www.craigslist.org/view/d/fort-worth-2014-chevy-traverse-lt/6we1z1RHr49eXxytCpeCe3",
        "thumbnail": "https://images.craigslist.org/00U0U_fhF8q3xaUNp_0t20CI_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2019 Ram 1500 Classic Tradesman 4X2 6’4 Box",
        "price": 8995.0,
        "priceLabel": "$8,995",
        "location": "Arlington",
        "url": "https://www.craigslist.org/view/d/arlington-2019-ram-1500-classic/omZZ97BvDA24RKQsvwmB4L",
        "thumbnail": "https://images.craigslist.org/00000_fCSYW9J40uu_0CI0z9_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2018 Toyota Camry L",
        "price": 12900.0,
        "priceLabel": "$12,900",
        "location": "Arlington",
        "url": "https://www.craigslist.org/view/d/arlington-2018-toyota-camry/eWMxKZXWyDhxEU7BrdrcLx",
        "thumbnail": "https://images.craigslist.org/00202_4jNaDhilKQX_0CI0sJ_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2012 CHEVY MALIBU LTZ",
        "price": 3499.0,
        "priceLabel": "$3,499",
        "location": "Fort Worth",
        "url": "https://www.craigslist.org/view/d/fort-worth-2012-chevy-malibu-ltz/pNewKVtnXXGYXTPsLDCvKi",
        "thumbnail": "https://images.craigslist.org/00q0q_1LxR0jGr8UN_0CI0t2_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2003 ford f450 dually diesel",
        "price": 9900.0,
        "priceLabel": "$9,900",
        "location": "Mesquite",
        "url": "https://www.craigslist.org/view/d/mesquite-2003-ford-f450-dually-diesel/2PZAcciCmSQKvA9oXF1VYL",
        "thumbnail": "https://images.craigslist.org/00R0R_dENHUbSb4LT_0CI0t2_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2018 dodge ram 2500 LARAMIE LONGHORN",
        "price": 29900.0,
        "priceLabel": "$29,900",
        "location": "Mesquite",
        "url": "https://www.craigslist.org/view/d/mesquite-2018-dodge-ram-2500-laramie/fWkDj2kwaBYuaF292H77yB",
        "thumbnail": "https://images.craigslist.org/00H0H_bzoxX3tfhct_0CI0t2_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2019 RAM 2500 4X4 DIESEL BIG HORN",
        "price": 28900.0,
        "priceLabel": "$28,900",
        "location": "Mesquite",
        "url": "https://www.craigslist.org/view/d/mesquite-2019-ram-x4-diesel-big-horn/sDwQyiHhPjP5bgjWFp3iSr",
        "thumbnail": "https://images.craigslist.org/00w0w_9Vriy6OyIKC_0CI0t2_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      },
      {
        "title": "2014  HYUNDAI SONATA _97000miles",
        "price": 4850.0,
        "priceLabel": "$4,850",
        "location": "Fort Worth",
        "url": "https://www.craigslist.org/view/d/fort-worth-2014-hyundai-sonata/iNKEbrh12AP7qTuCG7Rvzc",
        "thumbnail": "https://images.craigslist.org/01515_70LP8i7a85k_0CI0t2_600x450.jpg",
        "site": "dallas",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://dallas.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "dallas"
  },
  "TX:Austin": {
    "weather": {
      "station": "USW00013904",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013904&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 68.4,
      "summerF": 83.8,
      "autumnF": 69.4,
      "winterF": 52.0,
      "currentF": 46.9,
      "currentText": "",
      "currentStation": "KATT",
      "currentStationName": "Austin City Austin Camp Mabry",
      "currentUrl": "https://api.weather.gov/stations/KATT/observations/latest",
      "currentTime": "2026-12-26T06:51:00+00:00"
    },
    "groceries": [
      {
        "name": "1st Stop Food Store",
        "place": "Austin",
        "address": "1017 Barton Springs Road Austin",
        "url": "https://www.openstreetmap.org/way/382454555",
        "osm": "https://www.openstreetmap.org/way/382454555"
      },
      {
        "name": "99 Ranch Market",
        "place": "Austin",
        "address": "6929 Airport Boulevard Austin TX",
        "url": "https://www.99ranch.com/my-store/store-locator#!/?distance=10&q=austin",
        "osm": "https://www.openstreetmap.org/way/989676991"
      },
      {
        "name": "AfriCarib Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11336007602",
        "osm": "https://www.openstreetmap.org/node/11336007602"
      },
      {
        "name": "Asahi Imports",
        "place": "Austin",
        "address": "6105 Burnet Road Austin TX",
        "url": "https://asahiimports.com",
        "osm": "https://www.openstreetmap.org/node/3849353211"
      },
      {
        "name": "Asahi Imports",
        "place": "Austin",
        "address": "3005 South Lamar Boulevard Austin TX",
        "url": "https://asahiimports.com",
        "osm": "https://www.openstreetmap.org/node/9178344408"
      },
      {
        "name": "Avenue B Grocery",
        "place": "Austin",
        "address": "4403 Avenue B Austin TX",
        "url": "https://www.openstreetmap.org/way/381803265",
        "osm": "https://www.openstreetmap.org/way/381803265"
      },
      {
        "name": "Barton Hills Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/way/382790176",
        "osm": "https://www.openstreetmap.org/way/382790176"
      },
      {
        "name": "Camp Mabry Exchange",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11646512272",
        "osm": "https://www.openstreetmap.org/node/11646512272"
      },
      {
        "name": "Central Market",
        "place": "Austin",
        "address": "4477 South Lamar Boulevard Austin TX",
        "url": "https://centralmarket.com/locations-austin-westgate/",
        "osm": "https://www.openstreetmap.org/node/10270334091"
      },
      {
        "name": "Central Market",
        "place": "Austin",
        "address": "4001 North Lamar Boulevard Austin TX",
        "url": "https://centralmarket.com/locations-austin-north-lamar/",
        "osm": "https://www.openstreetmap.org/way/303100348"
      },
      {
        "name": "Desi Brothers",
        "place": "Austin",
        "address": "3421 West William Cannon Drive Austin TX",
        "url": "http://desibrothers.com/index.php/contact/south-austin",
        "osm": "https://www.openstreetmap.org/node/9298490590"
      },
      {
        "name": "Dia's Market",
        "place": "Austin",
        "address": "812 Justin Lane Austin",
        "url": "https://diasmarket.com",
        "osm": "https://www.openstreetmap.org/node/13699919390"
      },
      {
        "name": "Dollar General Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.dollargeneral.com/store-directory/tx/austin/10876",
        "osm": "https://www.openstreetmap.org/node/11336007603"
      },
      {
        "name": "El Rancho",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/2527535394",
        "osm": "https://www.openstreetmap.org/node/2527535394"
      },
      {
        "name": "El Rancho Supermercado",
        "place": "Austin",
        "address": "6800 Berkman Drive Austin TX",
        "url": "https://www.openstreetmap.org/way/382688641",
        "osm": "https://www.openstreetmap.org/way/382688641"
      },
      {
        "name": "Fiesta Market",
        "place": "Austin",
        "address": "3909 North Interstate 35 Austin TX",
        "url": "https://www.fiestamart.com/store-detail/?store_id=400",
        "osm": "https://www.openstreetmap.org/node/566160305"
      },
      {
        "name": "Fiesta Mart",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11940260675",
        "osm": "https://www.openstreetmap.org/node/11940260675"
      },
      {
        "name": "First Food Mart",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/919341614",
        "osm": "https://www.openstreetmap.org/node/919341614"
      },
      {
        "name": "Fresh Plus",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/530788483",
        "osm": "https://www.openstreetmap.org/node/530788483"
      },
      {
        "name": "Fresh Plus",
        "place": "Austin",
        "address": "1221 West Lynn St Austin",
        "url": "https://freshplusaustin.com/",
        "osm": "https://www.openstreetmap.org/node/919420016"
      },
      {
        "name": "Fresh Plus",
        "place": "Austin",
        "address": "7108 Woodrow Avenue Austin",
        "url": "https://freshplusaustin.com",
        "osm": "https://www.openstreetmap.org/node/3849677297"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "1000 East 41st Street Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/hancock-center-h-e-b-425",
        "osm": "https://www.openstreetmap.org/node/2491857230"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "701 South Capital of Texas Highway Westlake Hills TX",
        "url": "https://www.openstreetmap.org/node/9368660597",
        "osm": "https://www.openstreetmap.org/node/9368660597"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "701 Capital of Texas Highway Westlake Hills TX",
        "url": "https://www.openstreetmap.org/way/37126292",
        "osm": "https://www.openstreetmap.org/way/37126292"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "6607 I 35 Frontage Road Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/i-35-and-william-cannon-h-e-b-229",
        "osm": "https://www.openstreetmap.org/way/252216400"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "5808 Burnet Road Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/burnet-rd-h-e-b-202",
        "osm": "https://www.openstreetmap.org/way/256455510"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "7112 Ed Bluestein Boulevard Austin TX",
        "url": "https://www.openstreetmap.org/way/256456283",
        "osm": "https://www.openstreetmap.org/way/256456283"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "7015 Village Center Drive Austin TX",
        "url": "https://www.openstreetmap.org/way/259480521",
        "osm": "https://www.openstreetmap.org/way/259480521"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "1801 East 51st Street Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/mueller-h-e-b-639",
        "osm": "https://www.openstreetmap.org/way/293614447"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "2701 East 7th Street Austin TX",
        "url": "https://www.openstreetmap.org/way/379200049",
        "osm": "https://www.openstreetmap.org/way/379200049"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "2110 West Slaughter Lane Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/slaughter-and-manchaca-h-e-b-227",
        "osm": "https://www.openstreetmap.org/way/384115379"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "6900 Brodie Lane Austin TX",
        "url": "https://www.openstreetmap.org/way/384262556",
        "osm": "https://www.openstreetmap.org/way/384262556"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "8801 South Congress Avenue Austin TX",
        "url": "https://www.openstreetmap.org/way/832499554",
        "osm": "https://www.openstreetmap.org/way/832499554"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "2652 Lake Austin Boulevard Austin TX",
        "url": "https://www.openstreetmap.org/way/1023018357",
        "osm": "https://www.openstreetmap.org/way/1023018357"
      },
      {
        "name": "H-E-B",
        "place": "Austin",
        "address": "2400 South Congress Avenue Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/soco-h-e-b-754",
        "osm": "https://www.openstreetmap.org/way/1235247866"
      },
      {
        "name": "H-E-B plus!",
        "place": "Austin",
        "address": "2508 East Riverside Drive Austin TX",
        "url": "https://www.heb.com/heb-store/US/tx/austin/riverside-h-e-b-plus!-91",
        "osm": "https://www.openstreetmap.org/way/383814294"
      },
      {
        "name": "Halal Stop Shop",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/9231033645",
        "osm": "https://www.openstreetmap.org/node/9231033645"
      },
      {
        "name": "Han Yang Market",
        "place": "Austin",
        "address": "6808 North Lamar Boulevard Austin TX",
        "url": "https://austinhanyangmarket.com/",
        "osm": "https://www.openstreetmap.org/way/236328635"
      },
      {
        "name": "International Foods",
        "place": "Austin",
        "address": "11331 North Lamar Boulevard Austin TX",
        "url": "https://www.restaurantji.com/tx/austin/international-foods-/",
        "osm": "https://www.openstreetmap.org/node/6204312685"
      },
      {
        "name": "JD Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11351313656",
        "osm": "https://www.openstreetmap.org/node/11351313656"
      },
      {
        "name": "JD's Super Market",
        "place": "Austin",
        "address": "6506 Decker Lane Austin TX",
        "url": "https://www.openstreetmap.org/way/906731087",
        "osm": "https://www.openstreetmap.org/way/906731087"
      },
      {
        "name": "JD's Supermarket",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/way/1062202919",
        "osm": "https://www.openstreetmap.org/way/1062202919"
      },
      {
        "name": "JD's Supermarket #6",
        "place": "Austin",
        "address": "9111 FM 812 Austin TX",
        "url": "https://jdmarkets.com",
        "osm": "https://www.openstreetmap.org/way/1185859834"
      },
      {
        "name": "JD's Supermarket #9",
        "place": "Austin",
        "address": "6214 East Riverside Drive Austin",
        "url": "https://www.openstreetmap.org/node/13366241202",
        "osm": "https://www.openstreetmap.org/node/13366241202"
      },
      {
        "name": "La Canasta Supermarket",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11346668966",
        "osm": "https://www.openstreetmap.org/node/11346668966"
      },
      {
        "name": "La Finca Supermercado",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/6415112258",
        "osm": "https://www.openstreetmap.org/node/6415112258"
      },
      {
        "name": "La Hacienda Market",
        "place": "Austin",
        "address": "10014 Austin",
        "url": "https://www.openstreetmap.org/way/205774396",
        "osm": "https://www.openstreetmap.org/way/205774396"
      },
      {
        "name": "La Mexicana Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/way/384453922",
        "osm": "https://www.openstreetmap.org/way/384453922"
      },
      {
        "name": "La Mexicana Supermercado",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/way/1223784801",
        "osm": "https://www.openstreetmap.org/way/1223784801"
      },
      {
        "name": "La Morelina",
        "place": "Austin",
        "address": "5405 South Pleasant Valley Road Austin TX",
        "url": "https://www.openstreetmap.org/way/1354055949",
        "osm": "https://www.openstreetmap.org/way/1354055949"
      },
      {
        "name": "Man Pasand Grocery",
        "place": "Austin",
        "address": "3601 West William Cannon Drive Austin TX",
        "url": "https://www.openstreetmap.org/node/8917840637",
        "osm": "https://www.openstreetmap.org/node/8917840637"
      },
      {
        "name": "Mi Pueblito Food Mart",
        "place": "Austin",
        "address": "8237 Research Boulevard Austin",
        "url": "https://www.openstreetmap.org/way/72473501",
        "osm": "https://www.openstreetmap.org/way/72473501"
      },
      {
        "name": "Mi Tienda",
        "place": "Austin",
        "address": "8007 Gessner Drive Austin",
        "url": "https://www.openstreetmap.org/way/379204189",
        "osm": "https://www.openstreetmap.org/way/379204189"
      },
      {
        "name": "Mosaic Market",
        "place": "Austin",
        "address": "4600 Mueller Boulevard Austin TX",
        "url": "https://mosaicmueller.wixsite.com/mosaicmarket",
        "osm": "https://www.openstreetmap.org/node/8842423076"
      },
      {
        "name": "MT Supermarket",
        "place": "Austin",
        "address": "10901 North Lamar Boulevard Austin TX",
        "url": "https://mtsupermarket.com/",
        "osm": "https://www.openstreetmap.org/way/876624613"
      },
      {
        "name": "Natural Grocers",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/1257587323",
        "osm": "https://www.openstreetmap.org/node/1257587323"
      },
      {
        "name": "Natural Grocers",
        "place": "Austin",
        "address": "4615 N Lamar Blvd Austin TX",
        "url": "https://www.openstreetmap.org/node/10095876293",
        "osm": "https://www.openstreetmap.org/node/10095876293"
      },
      {
        "name": "Poco Loco Supermercado #6",
        "place": "Austin",
        "address": "1148 Airport Boulevard Austin TX 78702 TX",
        "url": "https://www.pocolocosupermercado.com/",
        "osm": "https://www.openstreetmap.org/node/13963507966"
      },
      {
        "name": "Rabbit Food Grocery",
        "place": "Austin",
        "address": "2425 Exposition Boulevard Austin TX",
        "url": "https://www.rabbitfoodgrocery.com/",
        "osm": "https://www.openstreetmap.org/node/5562225344"
      },
      {
        "name": "Rancho Grande Supermercado",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11291139339",
        "osm": "https://www.openstreetmap.org/node/11291139339"
      },
      {
        "name": "Randalls",
        "place": "Austin",
        "address": "3300 Bee Caves Road West Lake Hills TX",
        "url": "https://www.randalls.com/",
        "osm": "https://www.openstreetmap.org/way/129485253"
      },
      {
        "name": "Randalls",
        "place": "Austin",
        "address": "5311 Balcones Drive Austin TX",
        "url": "https://local.randalls.com/tx/austin/5311-balcones-dr.html",
        "osm": "https://www.openstreetmap.org/way/129731477"
      },
      {
        "name": "Randalls 2471",
        "place": "Austin",
        "address": "2727 Exposition Boulevard Austin TX",
        "url": "https://local.randalls.com/tx/austin/2727-exposition-blvd.html",
        "osm": "https://www.openstreetmap.org/way/129731553"
      },
      {
        "name": "Randalls 2482",
        "place": "Austin",
        "address": "8040 Mesa Drive Austin TX",
        "url": "https://local.randalls.com/tx/austin/8040-mesa-dr.html",
        "osm": "https://www.openstreetmap.org/way/129731373"
      },
      {
        "name": "Randalls 2485",
        "place": "Austin",
        "address": "2025 West Ben White Boulevard Austin TX",
        "url": "https://local.randalls.com/tx/austin/2025-w-ben-white-blvd.html",
        "osm": "https://www.openstreetmap.org/way/129731057"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Austin",
        "address": "10225 Research Boulevard Austin TX",
        "url": "https://www.sprouts.com/store/tx/austin/austin-great-hills/",
        "osm": "https://www.openstreetmap.org/node/1231748055"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Austin",
        "address": "1201 Barbara Jordan Boulevard Austin TX",
        "url": "https://www.sprouts.com/store/tx/mueller/barbara-jordan-blvd/",
        "osm": "https://www.openstreetmap.org/way/293435109"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Austin",
        "address": "6920 Manchaca Road Austin TX",
        "url": "https://www.sprouts.com/store/tx/austin/austin-manchaca-rd/",
        "osm": "https://www.openstreetmap.org/way/383826426"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Austin",
        "address": "4006 South Lamar Boulevard Austin TX",
        "url": "https://www.sprouts.com/store/tx/austin/austin-south-lamar-blvd/",
        "osm": "https://www.openstreetmap.org/way/1025324421"
      },
      {
        "name": "Supermercado Mexicano",
        "place": "Austin",
        "address": "701 Masterson Pass Austin TX",
        "url": "https://www.supermercadomexicana.com/",
        "osm": "https://www.openstreetmap.org/way/907814719"
      },
      {
        "name": "Texas Law Guns, Injury & Accident Lawyers",
        "place": "Austin",
        "address": "2211 South Interstate 35 Austin TX",
        "url": "https://www.vblawgroup.com/austin/personal-injury-lawyer/",
        "osm": "https://www.openstreetmap.org/node/13354224672"
      },
      {
        "name": "Thom's Market",
        "place": "Austin",
        "address": "5901 Burnet Road Austin TX",
        "url": "https://www.openstreetmap.org/node/530783912",
        "osm": "https://www.openstreetmap.org/node/530783912"
      },
      {
        "name": "Tienda Mexicana Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/11336007599",
        "osm": "https://www.openstreetmap.org/node/11336007599"
      },
      {
        "name": "Tinnin Food Mart",
        "place": "Austin",
        "address": "1516 Tinnin Ford Road Austin TX",
        "url": "https://www.openstreetmap.org/way/993485847",
        "osm": "https://www.openstreetmap.org/way/993485847"
      },
      {
        "name": "Trader Joe's",
        "place": "Austin",
        "address": "9722 Great Hills Trail Austin TX",
        "url": "https://locations.traderjoes.com/tx/austin/454/",
        "osm": "https://www.openstreetmap.org/node/3112822233"
      },
      {
        "name": "Trader Joe's",
        "place": "Austin",
        "address": "211 Walter Seaholm Drive Austin TX",
        "url": "https://locations.traderjoes.com/tx/austin/452/",
        "osm": "https://www.openstreetmap.org/node/3810482243"
      },
      {
        "name": "Trader Joe's",
        "place": "Austin",
        "address": "2805 Bee Caves Road Austin TX",
        "url": "https://www.traderjoes.com/",
        "osm": "https://www.openstreetmap.org/way/456713555"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Austin",
        "address": "9300 South Interstate 35 Austin TX",
        "url": "https://www.walmart.com/store/5317-austin-tx",
        "osm": "https://www.openstreetmap.org/way/31695438"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Austin",
        "address": "5017 West US Highway 290 Austin TX",
        "url": "https://www.walmart.com/store/2133-austin-tx",
        "osm": "https://www.openstreetmap.org/way/175672482"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Austin",
        "address": "710 East Ben White Boulevard Austin TX",
        "url": "https://www.walmart.com/store/1253-austin-tx",
        "osm": "https://www.openstreetmap.org/way/188590079"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Austin",
        "address": "2525 West Anderson Lane Austin TX",
        "url": "https://www.walmart.com/store/4554-austin-tx",
        "osm": "https://www.openstreetmap.org/way/381786872"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Austin",
        "address": "1030 Norwood Park Boulevard Austin TX",
        "url": "https://www.walmart.com/store/1185-austin-tx",
        "osm": "https://www.openstreetmap.org/way/384396405"
      },
      {
        "name": "Wheatsville Co-op",
        "place": "Austin",
        "address": "4001 South Lamar Boulevard Austin TX",
        "url": "https://www.openstreetmap.org/node/4653772518",
        "osm": "https://www.openstreetmap.org/node/4653772518"
      },
      {
        "name": "Whole Foods Market",
        "place": "Austin",
        "address": "9607 Research Boulevard Austin TX",
        "url": "https://www.wholefoodsmarket.com/stores/gateway",
        "osm": "https://www.openstreetmap.org/node/537495439"
      },
      {
        "name": "Whole Foods Market",
        "place": "Austin",
        "address": "4301 West William Cannon Drive Austin TX",
        "url": "https://www.wholefoodsmarket.com/stores/arbortrails",
        "osm": "https://www.openstreetmap.org/node/3027557421"
      },
      {
        "name": "Whole Foods Market",
        "place": "Austin",
        "address": "901 East 5th Street Austin TX",
        "url": "https://www.wholefoodsmarket.com/stores/eastaustin",
        "osm": "https://www.openstreetmap.org/node/8369055426"
      },
      {
        "name": "Whole Foods Market",
        "place": "Austin",
        "address": "525 North Lamar Boulevard Austin TX",
        "url": "https://www.wholefoodsmarket.com/stores/lamar",
        "osm": "https://www.openstreetmap.org/way/382559649"
      },
      {
        "name": "World Food & Halal Market",
        "place": "Austin",
        "address": "Austin",
        "url": "https://www.openstreetmap.org/node/6415112257",
        "osm": "https://www.openstreetmap.org/node/6415112257"
      }
    ],
    "transit": [
      {
        "name": "CapMetro",
        "fare": "Vé địa phương một chiều $1,25 · trần ngày $2,50 · vé tháng $41,25. CapMetro thông báo giá tăng từ 10/1/2027.",
        "url": "https://www.capmetro.org/fares"
      }
    ],
    "cars": [
      {
        "title": "2007 Dodge Ram 1500",
        "price": 6750.0,
        "priceLabel": "$6,750",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-2007-dodge-ram-1500/42v9hBK8Gwrv9ZbJhBP4in",
        "thumbnail": "https://images.craigslist.org/00909_lA5iSKHDyoT_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2023 Ford Transit bucket van with Versalift aerial boom",
        "price": 75000.0,
        "priceLabel": "$75,000",
        "location": "Manor",
        "url": "https://www.craigslist.org/view/d/manor-2023-ford-transit-bucket-van-with/oUz7EyZKMpAuAknAmjd1Ac",
        "thumbnail": "https://images.craigslist.org/01414_3o4eb8XJvpn_0fu0d7_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2016 Toyota Prius TWO ECO",
        "price": 8900.0,
        "priceLabel": "$8,900",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-2016-toyota-prius-two-eco/nTKDqr9fc7V6X1GfVZ3t6F",
        "thumbnail": "https://images.craigslist.org/00S0S_aR9m6IyeJ5a_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2019 Subaru Ascent Premium 8-Passenger",
        "price": 9400.0,
        "priceLabel": "$9,400",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-2019-subaru-ascent-premium/dDnvUTrJeBwieaHq4PJtsG",
        "thumbnail": "https://images.craigslist.org/00g0g_jvPvihBPWiT_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2019 Kia Sportage",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-2019-kia-sportage/x3ovCDeNoqayP3Nk65e2FH",
        "thumbnail": "https://images.craigslist.org/00O0O_z8GtH6ajrM_0t20CI_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "1996 CHEROKEE 4X4",
        "price": 1800.0,
        "priceLabel": "$1,800",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-1996-cherokee-4x4/p5H6WSneke171aYkx8rumj",
        "thumbnail": "https://images.craigslist.org/00L0L_YUIC5JVvss_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "RAM 3500 Crew cab and Chassis",
        "price": 11500.0,
        "priceLabel": "$11,500",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-ram-3500-crew-cab-and-chassis/mwD1UL4emGGXDSrwNhmi3Q",
        "thumbnail": "https://images.craigslist.org/00101_aJhEWFsNFK7_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "1997 Tahoe 2 door Sport Z71",
        "price": 9950.0,
        "priceLabel": "$9,950",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-1997-tahoe-door-sport-z71/pZn1421UFD68WQPoay52cY",
        "thumbnail": "https://images.craigslist.org/01010_auomUMWGgCR_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2007 HONDA ACCORD EXL  ONE OWNER",
        "price": 3950.0,
        "priceLabel": "$3,950",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-2007-honda-accord-exl-one-owner/4kw8kRRnFM7g28uiEqnCpD",
        "thumbnail": "https://images.craigslist.org/00505_hPkNxDJguiI_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford Escape EcoBoost Sport Utility",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2014-ford-escape-ecoboost/7YGDUVzrwaJAcSzsrMNdtm",
        "thumbnail": "https://images.craigslist.org/00707_2tmwvyW3W6O_0x20oM_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "Ford E-350 SD Motor Home",
        "price": 19900.0,
        "priceLabel": "$19,900",
        "location": "Leander",
        "url": "https://www.craigslist.org/view/d/leander-ford-350-sd-motor-home/5ettfUBjFE8g7wPgWENiSt",
        "thumbnail": "https://images.craigslist.org/00E0E_6SwaQ1v9DuU_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "TWO OWNERS 2016 Dodge Charger SXT 88K MILE",
        "price": 13000.0,
        "priceLabel": "$13,000",
        "location": "Austin",
        "url": "https://www.craigslist.org/view/d/austin-two-owners-2016-dodge-charger/h6cmVmyD6VqHvE3Cn2KTQy",
        "thumbnail": "https://images.craigslist.org/00Z0Z_bwinxP7N5AC_0cU09G_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://austin.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "austin"
  },
  "TX:San Antonio": {
    "weather": {
      "station": "USW00012921",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00012921&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 69.6,
      "summerF": 84.3,
      "autumnF": 70.6,
      "winterF": 54.0,
      "currentF": 46.4,
      "currentText": "Clear",
      "currentStation": "KSSF",
      "currentStationName": "San Antonio, Stinson Municipal Airport",
      "currentUrl": "https://api.weather.gov/stations/KSSF/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Ali Baba International Food Market",
        "place": "San Antonio",
        "address": "9307 Wurzbach Road San Antonio TX",
        "url": "https://alibabainternationalfoodmarket.com/",
        "osm": "https://www.openstreetmap.org/way/409805880"
      },
      {
        "name": "Asia Market",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/node/746909375",
        "osm": "https://www.openstreetmap.org/node/746909375"
      },
      {
        "name": "Commissary",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/way/371663359",
        "osm": "https://www.openstreetmap.org/way/371663359"
      },
      {
        "name": "Culebra Meat Market",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/way/752729276",
        "osm": "https://www.openstreetmap.org/way/752729276"
      },
      {
        "name": "DangCorp",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/node/8868889850",
        "osm": "https://www.openstreetmap.org/node/8868889850"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Antonio",
        "address": "1568 Austin Highway San Antonio TX",
        "url": "https://www.grocersoutlet.com/",
        "osm": "https://www.openstreetmap.org/node/14071334483"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "2118 Fredericksburg Road San Antonio TX",
        "url": "https://www.heb.com/",
        "osm": "https://www.openstreetmap.org/way/158977361"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "9900 Wurzbach Road San Antonio TX",
        "url": "https://www.heb.com/",
        "osm": "https://www.openstreetmap.org/way/241885610"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "3323 Southeast Military Drive San Antonio TX",
        "url": "https://www.heb.com/",
        "osm": "https://www.openstreetmap.org/way/249747982"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "1955 Nacogdoches Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257631808",
        "osm": "https://www.openstreetmap.org/way/257631808"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "108 North Rosillo Street San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257638319",
        "osm": "https://www.openstreetmap.org/way/257638319"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "1601 Nogalitos Street San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257639134",
        "osm": "https://www.openstreetmap.org/way/257639134"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "415 North New Braunfels Avenue San Antonio TX",
        "url": "https://www.heb.com",
        "osm": "https://www.openstreetmap.org/way/257649731"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "2130 Culebra Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257650866",
        "osm": "https://www.openstreetmap.org/way/257650866"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "721 Castroville Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257655253",
        "osm": "https://www.openstreetmap.org/way/257655253"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "1520 Austin Highway San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257657121",
        "osm": "https://www.openstreetmap.org/way/257657121"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "6580 Farm-to-Market Road 78 San Antonio TX",
        "url": "https://www.heb.com/heb-store/US/tx/san-antonio/foster-rd-h-e-b-294",
        "osm": "https://www.openstreetmap.org/way/257657978"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "6000 West Avenue San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257668533",
        "osm": "https://www.openstreetmap.org/way/257668533"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "5601 Bandera Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257670387",
        "osm": "https://www.openstreetmap.org/way/257670387"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "999 East Basse Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/284675914",
        "osm": "https://www.openstreetmap.org/way/284675914"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "4821 Broadway San Antonio TX",
        "url": "https://www.openstreetmap.org/way/305926750",
        "osm": "https://www.openstreetmap.org/way/305926750"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "1015 South W. W. White Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/359950111",
        "osm": "https://www.openstreetmap.org/way/359950111"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "368 Valley Hi Drive San Antonio TX",
        "url": "https://www.heb.com/heb-store/US/tx/san-antonio/valley-hi-h-e-b-678",
        "osm": "https://www.openstreetmap.org/way/365225488"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "6839 San Pedro Avenue San Antonio TX",
        "url": "https://www.openstreetmap.org/way/365783356",
        "osm": "https://www.openstreetmap.org/way/365783356"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "735 Southwest Military Drive San Antonio TX",
        "url": "https://www.openstreetmap.org/way/367604663",
        "osm": "https://www.openstreetmap.org/way/367604663"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "516 South Flores Street San Antonio TX",
        "url": "https://www.heb.com/heb-store/US/tx/san-antonio/san-antonio-h-e-b-718",
        "osm": "https://www.openstreetmap.org/way/392534035"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "11551 West Avenue San Antonio TX",
        "url": "https://www.openstreetmap.org/way/638830202",
        "osm": "https://www.openstreetmap.org/way/638830202"
      },
      {
        "name": "H-E-B",
        "place": "San Antonio",
        "address": "300 West Olmos Drive San Antonio TX",
        "url": "https://www.openstreetmap.org/way/774917716",
        "osm": "https://www.openstreetmap.org/way/774917716"
      },
      {
        "name": "H-E-B plus!",
        "place": "San Antonio",
        "address": "6818 South Zarzamora Street San Antonio TX",
        "url": "https://www.openstreetmap.org/way/257538426",
        "osm": "https://www.openstreetmap.org/way/257538426"
      },
      {
        "name": "H-E-B plus!",
        "place": "San Antonio",
        "address": "4100 South New Braunfels Avenue San Antonio TX",
        "url": "https://www.heb.com",
        "osm": "https://www.openstreetmap.org/way/359949849"
      },
      {
        "name": "JC Food Mart",
        "place": "San Antonio",
        "address": "2023 Goliad Road San Antonio TX",
        "url": "https://www.jcfoodmart.com",
        "osm": "https://www.openstreetmap.org/node/11184764347"
      },
      {
        "name": "La Fiesta",
        "place": "San Antonio",
        "address": "6103 Pecan Valley Drive San Antonio TX",
        "url": "https://www.openstreetmap.org/way/822882296",
        "osm": "https://www.openstreetmap.org/way/822882296"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/node/922076284",
        "osm": "https://www.openstreetmap.org/node/922076284"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/node/5839717284",
        "osm": "https://www.openstreetmap.org/node/5839717284"
      },
      {
        "name": "La Michoacana Meat Market",
        "place": "San Antonio",
        "address": "2107 Goliad Road San Antonio TX",
        "url": "https://www.lamichoacanameatmarket.com",
        "osm": "https://www.openstreetmap.org/node/11184795253"
      },
      {
        "name": "Lackland Commissary",
        "place": "San Antonio",
        "address": "2250 Foulois Street Lackland AFB TX",
        "url": "https://www.commissaries.com/stores/html/store.cfm?dodaac=HQCMC6",
        "osm": "https://www.openstreetmap.org/way/497512257"
      },
      {
        "name": "Los Jefes Restaurant Supply and Supermercado",
        "place": "San Antonio",
        "address": "5103 S Flores St San Antonio",
        "url": "https://www.openstreetmap.org/node/13186974892",
        "osm": "https://www.openstreetmap.org/node/13186974892"
      },
      {
        "name": "Mercado Gonzalez Otero",
        "place": "San Antonio",
        "address": "8000 Interstate Highway 10 Frontage Road San Antonio TX",
        "url": "https://www.openstreetmap.org/node/7140134303",
        "osm": "https://www.openstreetmap.org/node/7140134303"
      },
      {
        "name": "Minnano Japanese Grocery",
        "place": "San Antonio",
        "address": "7460 #310 Callaghan Road San Antonio",
        "url": "https://www.openstreetmap.org/node/14011114501",
        "osm": "https://www.openstreetmap.org/node/14011114501"
      },
      {
        "name": "Natural Grocers",
        "place": "San Antonio",
        "address": "6514 North New Braunfels Avenue San Antonio TX",
        "url": "https://www.openstreetmap.org/way/359906140",
        "osm": "https://www.openstreetmap.org/way/359906140"
      },
      {
        "name": "NOOR GROCERY",
        "place": "San Antonio",
        "address": "8940 Wurzbach Road San Antonio TX",
        "url": "https://www.openstreetmap.org/way/486223472",
        "osm": "https://www.openstreetmap.org/way/486223472"
      },
      {
        "name": "Oakgate Grocery",
        "place": "San Antonio",
        "address": "Oakgate Drive San Antonio",
        "url": "https://www.openstreetmap.org/node/2698368495",
        "osm": "https://www.openstreetmap.org/node/2698368495"
      },
      {
        "name": "Poco Loco Supermercado",
        "place": "San Antonio",
        "address": "3414 Nogalitos Street San Antonio TX",
        "url": "https://www.pocolocosupermercado.com/",
        "osm": "https://www.openstreetmap.org/way/746786126"
      },
      {
        "name": "Pullman Market",
        "place": "San Antonio",
        "address": "San Antonio",
        "url": "https://www.openstreetmap.org/node/12840006100",
        "osm": "https://www.openstreetmap.org/node/12840006100"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Antonio",
        "address": "8101 Callaghan Road San Antonio TX",
        "url": "https://www.sprouts.com/stores/details/-/store-details/view/store/118",
        "osm": "https://www.openstreetmap.org/way/393302575"
      },
      {
        "name": "Trader Joe's",
        "place": "San Antonio",
        "address": "350 East Basse Road San Antonio TX",
        "url": "https://locations.traderjoes.com/tx/san-antonio/451/",
        "osm": "https://www.openstreetmap.org/way/292949228"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "1603 Vance Jackson Road San Antonio TX",
        "url": "https://www.walmart.com/store/5145-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/158976827"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "3302 Southeast Military Drive San Antonio TX",
        "url": "https://www.walmart.com/store/5245-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/211124651"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "8923 West Military Drive San Antonio TX",
        "url": "https://www.walmart.com/store/2239-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/257536842"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "5025 Northwest Loop 410 San Antonio TX",
        "url": "https://www.walmart.com/store/1235-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/276333640"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "5626 Walzem Road San Antonio TX",
        "url": "https://www.walmart.com/store/2769-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/304564428"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "8500 Jones Maltsberger Road San Antonio TX",
        "url": "https://www.walmart.com/store/2404-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/314947381"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "4096 North Foster Road San Antonio TX",
        "url": "https://www.walmart.com/store/3112-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/318439243"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "2100 Southeast Loop 410 San Antonio TX",
        "url": "https://www.walmart.com/store/3279-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/359929902"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "1200 Southeast Military Drive San Antonio TX",
        "url": "https://www.walmart.com/store/1313-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/359929903"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "8538 Interstate 35 South San Antonio TX",
        "url": "https://www.walmart.com/store/3106-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/359929907"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "918 Bandera Road San Antonio TX",
        "url": "https://www.walmart.com/store/3058-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/370379202"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Antonio",
        "address": "1430 Austin Highway San Antonio TX",
        "url": "https://www.walmart.com/store/1347-san-antonio-tx",
        "osm": "https://www.openstreetmap.org/way/774903529"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Antonio",
        "address": "255 East Basse Road San Antonio TX",
        "url": "https://www.wholefoodsmarket.com/stores/quarry",
        "osm": "https://www.openstreetmap.org/way/292949230"
      }
    ],
    "transit": [
      {
        "name": "VIA Metropolitan Transit",
        "fare": "Xe buýt thường $1,30 · giảm giá $0,65 · vé ngày $2,75 · vé 31 ngày $38.",
        "url": "https://www.viainfo.net/fares/"
      }
    ],
    "cars": [
      {
        "title": "*** SUPER DEAL ON A CLASSIC PICK UP TRUCK ***",
        "price": 16600.0,
        "priceLabel": "$16,600",
        "location": "Universal City",
        "url": "https://www.craigslist.org/view/d/universal-city-super-deal-on-classic/89RmgpARfUjwP9yAKE4Qxk",
        "thumbnail": "https://images.craigslist.org/00A0A_4J6Kl3MVUTd_0MM132_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "Selling my 05 toyota scion ts",
        "price": 3925.0,
        "priceLabel": "$3,925",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-selling-my-05-toyota-scion/pwmdx3ZYEi49Y4rSNr5ekx",
        "thumbnail": "https://images.craigslist.org/00a0a_1qwqfvwHYkm_0CI0t2_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2020 Ford Explorer limited",
        "price": 17500.0,
        "priceLabel": "$17,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2020-ford-explorer-limited/pJSZgKNVR4VS2EYETyTWvp",
        "thumbnail": "https://images.craigslist.org/00s0s_6wLwH1DtyEf_07K0ak_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "1990 Full Custom Chevy Pickup",
        "price": 21500.0,
        "priceLabel": "$21,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-1990-full-custom-chevy/chY1tMb7R9NjwKjEEWGvKT",
        "thumbnail": "https://images.craigslist.org/01414_h6Gjd7ebaI3_0t20CI_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "1955 Chevy truck",
        "price": 35500.0,
        "priceLabel": "$35,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-1955-chevy-truck/na5NWegau9aeX7Ng6uWpDR",
        "thumbnail": "https://images.craigslist.org/00l0l_bW6Ft668fvv_0t20CI_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford Escape EcoBoost Sport Utility",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2014-ford-escape-ecoboost/a6up1VU3zqbZcLL76Jx5qs",
        "thumbnail": "https://images.craigslist.org/00V0V_9nsvEw10kl0_0x20oM_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2008 Nissan",
        "price": 1000.0,
        "priceLabel": "$1,000",
        "location": "Castroville",
        "url": "https://www.craigslist.org/view/d/castroville-2008-nissan/nyeEejtrhUuuRD7jpcExUX",
        "thumbnail": "https://images.craigslist.org/00V0V_g9YeVag2yX4_0CI0t2_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2006 Ford Escape XLT v6 3.0",
        "price": 1200.0,
        "priceLabel": "$1,200",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2006-ford-escape-xlt-v6-30/n7DDGuUDX2s8xvFkcFmDkp",
        "thumbnail": "https://images.craigslist.org/00l0l_5HVHEbGpXOH_0CI0hq_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2005 toyota sequoia",
        "price": 2900.0,
        "priceLabel": "$2,900",
        "location": "Universal City",
        "url": "https://www.craigslist.org/view/d/universal-city-2005-toyota-sequoia/vKW7k17o7cSCdfvxav9viD",
        "thumbnail": "https://images.craigslist.org/01515_dOAHK2FHpv5_0t20CI_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2015 Ram 1500 - V6 Diesel - 2WD - AC - Leather - $14500",
        "price": 14500.0,
        "priceLabel": "$14,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2015-ram-v6-diesel-2wd-ac/8scNoPQb9wLe4jAtHq58TW",
        "thumbnail": "https://images.craigslist.org/00h0h_iGJejaEWJXG_0CI0t2_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford Escape EcoBoost Sport Utility",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2014-ford-escape-ecoboost/85j6kX542iAGctxaiVatrZ",
        "thumbnail": "https://images.craigslist.org/00707_2tmwvyW3W6O_0x20oM_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      },
      {
        "title": "2015 lexus rx350",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "San Antonio",
        "url": "https://www.craigslist.org/view/d/san-antonio-2015-lexus-rx350/8yxDJfk7w7CEWQvuafexQC",
        "thumbnail": "https://images.craigslist.org/01515_h8sbmrrERqE_0CI0t2_600x450.jpg",
        "site": "sanantonio",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://sanantonio.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "sanantonio"
  },
  "NC:Charlotte": {
    "weather": {
      "station": "USW00013881",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013881&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.9,
      "summerF": 78.4,
      "autumnF": 62.0,
      "winterF": 44.2,
      "currentF": 32.0,
      "currentText": "",
      "currentStation": "KCLT",
      "currentStationName": "Charlotte/Douglas International Airport",
      "currentUrl": "https://api.weather.gov/stations/KCLT/observations/latest",
      "currentTime": "2026-12-26T06:52:00+00:00"
    },
    "groceries": [
      {
        "name": "Aldi",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/13025457455",
        "osm": "https://www.openstreetmap.org/node/13025457455"
      },
      {
        "name": "Aldi",
        "place": "Charlotte",
        "address": "6454 Albemarle Road Charlotte NC",
        "url": "https://stores.aldi.us/nc/charlotte/6454-albemarle-road",
        "osm": "https://www.openstreetmap.org/way/324590575"
      },
      {
        "name": "Aldi",
        "place": "Charlotte",
        "address": "5550 Old Pineville Road Charlotte NC",
        "url": "https://stores.aldi.us/nc/charlotte/5550-old-pineville-road",
        "osm": "https://www.openstreetmap.org/way/432923307"
      },
      {
        "name": "ALDI",
        "place": "Charlotte",
        "address": "4120 Sunset Road Charlotte NC",
        "url": "https://stores.aldi.us/nc/charlotte/4120-sunset-road",
        "osm": "https://www.openstreetmap.org/way/544446260"
      },
      {
        "name": "Aldi",
        "place": "Charlotte",
        "address": "2526 Freedom Drive Charlotte NC",
        "url": "https://stores.aldi.us/nc/charlotte/2526-freedom-drive",
        "osm": "https://www.openstreetmap.org/way/695617187"
      },
      {
        "name": "Aldi",
        "place": "Charlotte",
        "address": "4006 Connection Point Boulevard Charlotte NC",
        "url": "https://stores.aldi.us/nc/charlotte/4006-connection-point-blvd",
        "osm": "https://www.openstreetmap.org/way/804779792"
      },
      {
        "name": "Asian Market",
        "place": "Charlotte",
        "address": "4430 The Plaza Charlotte NC",
        "url": "https://asianmarketplaza.com",
        "osm": "https://www.openstreetmap.org/way/323577812"
      },
      {
        "name": "Atlantic Farmers Market",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/3324011218",
        "osm": "https://www.openstreetmap.org/node/3324011218"
      },
      {
        "name": "Atlantic Supermarket",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/way/1544034262",
        "osm": "https://www.openstreetmap.org/way/1544034262"
      },
      {
        "name": "Charlotte Fast Mart",
        "place": "Charlotte",
        "address": "1421 Tom Hunter Road Charlotte NC",
        "url": "https://www.openstreetmap.org/node/14045744351",
        "osm": "https://www.openstreetmap.org/node/14045744351"
      },
      {
        "name": "Compare Foods",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/5339979351",
        "osm": "https://www.openstreetmap.org/node/5339979351"
      },
      {
        "name": "Compare Foods",
        "place": "Charlotte",
        "address": "818 East Arrowood Rd Charlotte NC",
        "url": "https://www.compareclt.com/stores/compare-foods-e-arrowood",
        "osm": "https://www.openstreetmap.org/node/9710455961"
      },
      {
        "name": "Compare Foods",
        "place": "Charlotte",
        "address": "4316 North Tryon Street Charlotte NC",
        "url": "https://www.openstreetmap.org/way/695677607",
        "osm": "https://www.openstreetmap.org/way/695677607"
      },
      {
        "name": "Compare Foods Supermarket",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/7527984717",
        "osm": "https://www.openstreetmap.org/node/7527984717"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "931 Charlotte",
        "url": "https://www.openstreetmap.org/node/3302698302",
        "osm": "https://www.openstreetmap.org/node/3302698302"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/5270325448",
        "osm": "https://www.openstreetmap.org/node/5270325448"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "2526 Little Rock Road Charlotte NC",
        "url": "https://www.openstreetmap.org/node/7926302494",
        "osm": "https://www.openstreetmap.org/node/7926302494"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/8098877319",
        "osm": "https://www.openstreetmap.org/node/8098877319"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/way/258714737",
        "osm": "https://www.openstreetmap.org/way/258714737"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "9848 Monroe Road Charlotte NC",
        "url": "https://www.openstreetmap.org/way/323176923",
        "osm": "https://www.openstreetmap.org/way/323176923"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "3009 The Plaza Charlotte NC",
        "url": "https://www.openstreetmap.org/way/323191884",
        "osm": "https://www.openstreetmap.org/way/323191884"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "8100 Idlewild Road Charlotte NC",
        "url": "https://www.openstreetmap.org/way/324388066",
        "osm": "https://www.openstreetmap.org/way/324388066"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "3207 Eastway Drive Charlotte NC",
        "url": "https://www.openstreetmap.org/way/421162149",
        "osm": "https://www.openstreetmap.org/way/421162149"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/way/544446252",
        "osm": "https://www.openstreetmap.org/way/544446252"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "9548 Mount Holly-Huntersville Road Huntersville NC",
        "url": "https://www.openstreetmap.org/way/544446265",
        "osm": "https://www.openstreetmap.org/way/544446265"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "7400 The Plaza Charlotte NC",
        "url": "https://www.openstreetmap.org/way/579763769",
        "osm": "https://www.openstreetmap.org/way/579763769"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "2201 West W T Harris Boulevard Charlotte NC",
        "url": "https://www.openstreetmap.org/way/602291792",
        "osm": "https://www.openstreetmap.org/way/602291792"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "6430 West Sugar Creek Road Charlotte NC",
        "url": "https://www.openstreetmap.org/way/602291819",
        "osm": "https://www.openstreetmap.org/way/602291819"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "5624 North Graham Street Charlotte NC",
        "url": "https://www.openstreetmap.org/way/695521580",
        "osm": "https://www.openstreetmap.org/way/695521580"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "9021 Albemarle Road Charlotte NC",
        "url": "https://stores.foodlion.com/nc/charlotte/9021-albemarle-rd",
        "osm": "https://www.openstreetmap.org/way/868167003"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "9323 North Tryon Street Charlotte NC",
        "url": "https://www.openstreetmap.org/way/1174441678",
        "osm": "https://www.openstreetmap.org/way/1174441678"
      },
      {
        "name": "Food Lion",
        "place": "Charlotte",
        "address": "9115 Samlen Lane Charlotte NC",
        "url": "https://www.openstreetmap.org/way/1346016517",
        "osm": "https://www.openstreetmap.org/way/1346016517"
      },
      {
        "name": "Frescal Foods",
        "place": "Charlotte",
        "address": "5601 South Boulevard Charlotte",
        "url": "https://frescal.com/",
        "osm": "https://www.openstreetmap.org/node/11813196973"
      },
      {
        "name": "Giant Penny",
        "place": "Charlotte",
        "address": "3330 The Plaza Charlotte NC",
        "url": "https://www.openstreetmap.org/way/323191715",
        "osm": "https://www.openstreetmap.org/way/323191715"
      },
      {
        "name": "Halal International",
        "place": "Charlotte",
        "address": "3120 North Sharon Amity Road Charlotte NC",
        "url": "https://halalinternationalshop.com/",
        "osm": "https://www.openstreetmap.org/way/324599009"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "4100 Carmel Road Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/olde-towne-village/097/00294",
        "osm": "https://www.openstreetmap.org/node/3313311530"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "112 South Sharon Amity Road Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/cotswold/097/00208",
        "osm": "https://www.openstreetmap.org/node/3324098659"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "325 West 6th Street Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/fifth-and-poplar/097/00205",
        "osm": "https://www.openstreetmap.org/node/9913478729"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "1704 Central Avenue Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/central-avenue/097/00401",
        "osm": "https://www.openstreetmap.org/way/323193307"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "1227 East Boulevard Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/kenilworth-commons/097/00061",
        "osm": "https://www.openstreetmap.org/way/432823779"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "2717 South Boulevard Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/sedgefield/097/00305",
        "osm": "https://www.openstreetmap.org/way/544936391"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "8538 Park Road Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/quail-corners/097/00204",
        "osm": "https://www.openstreetmap.org/way/554177699"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "8600 University City Boulevard Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/town-center-plaza/097/00258",
        "osm": "https://www.openstreetmap.org/way/577304844"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "1015 Providence Road Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/myers-park-center/097/00412",
        "osm": "https://www.openstreetmap.org/way/836183792"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "8445 Davis Lake Parkway Charlotte NC",
        "url": "https://locations.harristeeter.com/nc/charlotte/472/",
        "osm": "https://www.openstreetmap.org/way/902850073"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "5030 Park Road Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/park-selwyn-terrace/097/00035",
        "osm": "https://www.openstreetmap.org/way/1036634447"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "1621 Sardis Road North Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/sardis-crossing/097/00171",
        "osm": "https://www.openstreetmap.org/way/1130704969"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "6701 Carnegie Boulevard Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/morrocroft-village/097/00160",
        "osm": "https://www.openstreetmap.org/way/1159213355"
      },
      {
        "name": "Harris Teeter",
        "place": "Charlotte",
        "address": "4101 Park Road Charlotte NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/charlotte/park-road-shopping-center/097/00218",
        "osm": "https://www.openstreetmap.org/way/1192988290"
      },
      {
        "name": "Harveys Supermarket",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/way/553158518",
        "osm": "https://www.openstreetmap.org/way/553158518"
      },
      {
        "name": "International Supermarket",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/3904982009",
        "osm": "https://www.openstreetmap.org/node/3904982009"
      },
      {
        "name": "Lidl",
        "place": "Charlotte",
        "address": "4520 Margaret Wallace Road Matthews NC",
        "url": "https://www.openstreetmap.org/way/804780114",
        "osm": "https://www.openstreetmap.org/way/804780114"
      },
      {
        "name": "Lidl",
        "place": "Charlotte",
        "address": "9318 Monroe Road Charlotte NC",
        "url": "https://www.openstreetmap.org/way/1127337536",
        "osm": "https://www.openstreetmap.org/way/1127337536"
      },
      {
        "name": "Mas X Menos Supermarket",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/12425522025",
        "osm": "https://www.openstreetmap.org/node/12425522025"
      },
      {
        "name": "Mega Market",
        "place": "Charlotte",
        "address": "2920 Central Avenue Charlotte NC",
        "url": "https://www.openstreetmap.org/node/12795758089",
        "osm": "https://www.openstreetmap.org/node/12795758089"
      },
      {
        "name": "Paso Super Market",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/way/324610480",
        "osm": "https://www.openstreetmap.org/way/324610480"
      },
      {
        "name": "Patel Brothers",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/12984983388",
        "osm": "https://www.openstreetmap.org/node/12984983388"
      },
      {
        "name": "Patel Brothers",
        "place": "Charlotte",
        "address": "8109 University City Boulevard Charlotte",
        "url": "https://www.openstreetmap.org/node/12986821401",
        "osm": "https://www.openstreetmap.org/node/12986821401"
      },
      {
        "name": "Publix",
        "place": "Charlotte",
        "address": "2222 South Boulevard Charlotte NC",
        "url": "https://www.publix.com/",
        "osm": "https://www.openstreetmap.org/node/7813652128"
      },
      {
        "name": "Publix",
        "place": "Charlotte",
        "address": "8120 South Tryon Street Charlotte NC",
        "url": "https://www.publix.com/locations/1480",
        "osm": "https://www.openstreetmap.org/way/200858541"
      },
      {
        "name": "Publix",
        "place": "Charlotte",
        "address": "4425 Randolph Road Charlotte NC",
        "url": "https://www.publix.com/locations/1518",
        "osm": "https://www.openstreetmap.org/way/871495836"
      },
      {
        "name": "Reid's Fine Foods",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/11630959044",
        "osm": "https://www.openstreetmap.org/node/11630959044"
      },
      {
        "name": "Reid's Fine Foods",
        "place": "Charlotte",
        "address": "4331 Barclay Downs Drive Charlotte NC",
        "url": "https://reids.com",
        "osm": "https://www.openstreetmap.org/way/112642587"
      },
      {
        "name": "Sav/Way Foods",
        "place": "Charlotte",
        "address": "4459 Central Avenue Charlotte NC",
        "url": "https://www.openstreetmap.org/way/1165162599",
        "osm": "https://www.openstreetmap.org/way/1165162599"
      },
      {
        "name": "Save-A-Lot",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/6530620102",
        "osm": "https://www.openstreetmap.org/node/6530620102"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Charlotte",
        "address": "110 East 36th Street Charlotte NC",
        "url": "https://www.sprouts.com/store/nc/charlotte/e-36th-street/",
        "osm": "https://www.openstreetmap.org/node/13002602458"
      },
      {
        "name": "Super Global Mart",
        "place": "Charlotte",
        "address": "7323 East Independence Boulevard Charlotte NC",
        "url": "https://www.openstreetmap.org/way/1131239869",
        "osm": "https://www.openstreetmap.org/way/1131239869"
      },
      {
        "name": "The Fresh Market",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/way/836474869",
        "osm": "https://www.openstreetmap.org/way/836474869"
      },
      {
        "name": "The Fresh Market",
        "place": "Charlotte",
        "address": "1408 East Boulevard Charlotte NC",
        "url": "https://www.openstreetmap.org/way/859019932",
        "osm": "https://www.openstreetmap.org/way/859019932"
      },
      {
        "name": "Tienda Latina El Rincon",
        "place": "Charlotte",
        "address": "2125 Eastway Drive Charlotte NC",
        "url": "https://www.openstreetmap.org/way/835554238",
        "osm": "https://www.openstreetmap.org/way/835554238"
      },
      {
        "name": "Trader Joe's",
        "place": "Charlotte",
        "address": "1133 Metropolitan Avenue Charlotte NC",
        "url": "https://locations.traderjoes.com/nc/charlotte/744/",
        "osm": "https://www.openstreetmap.org/node/9180394562"
      },
      {
        "name": "US Foods",
        "place": "Charlotte",
        "address": "Charlotte",
        "url": "https://www.openstreetmap.org/node/3324011206",
        "osm": "https://www.openstreetmap.org/node/3324011206"
      },
      {
        "name": "Utsav Supermarket",
        "place": "Charlotte",
        "address": "5533 Westpark Drive Charlotte",
        "url": "https://utsavonline.com/grocery",
        "osm": "https://www.openstreetmap.org/node/14458208701"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Charlotte",
        "address": "8800 East W T Harris Boulevard Charlotte NC",
        "url": "https://www.walmart.com/store/4148-charlotte-nc",
        "osm": "https://www.openstreetmap.org/way/417743462"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charlotte",
        "address": "8180 South Tryon Street Charlotte NC",
        "url": "https://www.walmart.com/store/1464-charlotte-nc",
        "osm": "https://www.openstreetmap.org/way/200858547"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charlotte",
        "address": "1830 Galleria Boulevard Charlotte NC",
        "url": "https://www.walmart.com/store/5063-charlotte-nc",
        "osm": "https://www.openstreetmap.org/way/323177708"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charlotte",
        "address": "3240 Wilkinson Boulevard Charlotte NC",
        "url": "https://www.walmart.com/store/3371-charlotte-nc",
        "osm": "https://www.openstreetmap.org/way/553071652"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charlotte",
        "address": "3850 East Independence Boulevard Charlotte NC",
        "url": "https://www.walmart.com/store/1666-charlotte-nc",
        "osm": "https://www.openstreetmap.org/way/836884730"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charlotte",
        "address": "7735 North Tryon Street Charlotte NC",
        "url": "https://www.walmart.com/store/2134-charlotte-nc",
        "osm": "https://www.openstreetmap.org/way/1090355136"
      },
      {
        "name": "Wayne's Super Market",
        "place": "Charlotte",
        "address": "2050 North Graham Street Charlotte NC",
        "url": "https://www.openstreetmap.org/node/6597473896",
        "osm": "https://www.openstreetmap.org/node/6597473896"
      },
      {
        "name": "Whole Foods Market",
        "place": "Charlotte",
        "address": "400 East Brooklyn Village Avenue Charlotte NC",
        "url": "https://www.wholefoodsmarket.com/stores/uptowncharlotte",
        "osm": "https://www.openstreetmap.org/node/11648968547"
      },
      {
        "name": "Whole Foods Market",
        "place": "Charlotte",
        "address": "6610 Fairview Road Charlotte NC",
        "url": "https://www.wholefoodsmarket.com/stores/charlotte",
        "osm": "https://www.openstreetmap.org/way/322404709"
      }
    ],
    "transit": [
      {
        "name": "Charlotte Area Transit System (CATS)",
        "fare": "Một chiều địa phương $2,20 · người cao tuổi / ADA / học sinh K-12 $1,10.",
        "url": "https://www.charlottenc.gov/CATS/Fares-Passes"
      }
    ],
    "cars": [
      {
        "title": "2021 F-350 Lariat 4x4 6.7 Power Stroke Diesel, 95k mi, rebuilt title",
        "price": 39500.0,
        "priceLabel": "$39,500",
        "location": "Matthews",
        "url": "https://www.craigslist.org/view/d/matthews-2021-350-lariat-4x4-67-power/x1VixeufLVBexZkStwBB93",
        "thumbnail": "https://images.craigslist.org/00w0w_cFbPIGeKsM6_0hw0nm_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2011 Toyota Tundra SR5 CrewMax 4x4",
        "price": 12500.0,
        "priceLabel": "$12,500",
        "location": "Matthews",
        "url": "https://www.craigslist.org/view/d/matthews-2011-toyota-tundra-sr5-crewmax/saZ9F8khWyuDeB3ivgYwWN",
        "thumbnail": "https://images.craigslist.org/00303_byXx8tsvVgO_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2006 Toyota Camry",
        "price": 1000.0,
        "priceLabel": "$1,000",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2006-toyota-camry/uJH8chP9F2M7Z9ZUjtJg4U",
        "thumbnail": "https://images.craigslist.org/00r0r_4A025lj6sbC_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2012 Honda pilot 2 wd",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Bessemer City",
        "url": "https://www.craigslist.org/view/d/bessemer-city-2012-honda-pilot-wd/6GRJgStVw7eE2uohFKRdTj",
        "thumbnail": "https://images.craigslist.org/00F0F_eQ7s9CIHI1x_0t20CI_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2006 Dodge Ram 1500 SLT Quad Cab | 5.7L HEMI | 149k Miles",
        "price": 6200.0,
        "priceLabel": "$6,200",
        "location": "Kannapolis",
        "url": "https://www.craigslist.org/view/d/kannapolis-2006-dodge-ram-1500-slt-quad/9odYySQYZe3pBeNEGgRHRp",
        "thumbnail": "https://images.craigslist.org/00D0D_7lqrA75XVlG_0t20CI_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2022 Hummer MEV HXT Resort Vehicle",
        "price": 29900.0,
        "priceLabel": "$29,900",
        "location": "Mooresville",
        "url": "https://www.craigslist.org/view/d/mooresville-2022-hummer-mev-hxt-resort/wdPcggwixZAWRvgDjxZL4s",
        "thumbnail": "https://images.craigslist.org/00e0e_aeTA3bStmRt_0i90dh_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2001ford taurus lx 3.0l 44xxxkm",
        "price": 5900.0,
        "priceLabel": "$5,900",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2001ford-taurus-lx-30l-44xxxkm/nQNbUsENwZdZzFegR11rbD",
        "thumbnail": "https://images.craigslist.org/00000_hDntc2VcJ2W_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford focus52km",
        "price": 7950.0,
        "priceLabel": "$7,950",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2014-ford-focus52km/imfmkiZjuSNntte1bzuoaF",
        "thumbnail": "https://images.craigslist.org/00P0P_2oXgx7GvThW_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2008 Ford Shelby GT 500",
        "price": 39900.0,
        "priceLabel": "$39,900",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-2008-ford-shelby-gt-500/83rrBdQFTtTFHnmg4VQkxK",
        "thumbnail": "https://images.craigslist.org/00i0i_2QN54Vlh2zB_0CI0hD_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "06 Toyota 4Runner Limited Full time 4wd v8 w/Navi",
        "price": 14900.0,
        "priceLabel": "$14,900",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-06-toyota-4runner-limited/hDCiBRruRGJv5zLr2kXCSt",
        "thumbnail": "https://images.craigslist.org/00909_548PbwEyRSk_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2004 Toyota Tundra Double Cab SR5 4WD No rust No issues Clean Title",
        "price": 15300.0,
        "priceLabel": "$15,300",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2004-toyota-tundra-double-cab/bcj17D6pHsFcV3u1h7sS5C",
        "thumbnail": "https://images.craigslist.org/00S0S_gCtpLolTVWD_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2007 Toyota Tacoma",
        "price": 9800.0,
        "priceLabel": "$9,800",
        "location": "Waxhaw",
        "url": "https://www.craigslist.org/view/d/waxhaw-2007-toyota-tacoma/ifzk2A9LH1QZcsc9ZUSi5A",
        "thumbnail": "https://images.craigslist.org/00e0e_eebEoBHXdF4_0hS0aY_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://charlotte.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "charlotte"
  },
  "NC:Greensboro–High Point": {
    "weather": {
      "station": "USW00013723",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013723&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 59.1,
      "summerF": 77.2,
      "autumnF": 60.3,
      "winterF": 41.7,
      "currentF": 28.4,
      "currentText": "Clear",
      "currentStation": "KGSO",
      "currentStationName": "Greensboro, Piedmont Triad International Airport",
      "currentUrl": "https://api.weather.gov/stations/KGSO/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Al Aqsa Meat Market",
        "place": "Greensboro",
        "address": "5103 West Market Street Greensboro",
        "url": "https://www.alaqsameatmarket.com/",
        "osm": "https://www.openstreetmap.org/node/11456227134"
      },
      {
        "name": "ALDI",
        "place": "Greensboro",
        "address": "2920 Randleman Road Greensboro NC",
        "url": "https://stores.aldi.us/nc/greensboro/2920-randleman-rd",
        "osm": "https://www.openstreetmap.org/node/5487168627"
      },
      {
        "name": "ALDI",
        "place": "Greensboro",
        "address": "2965 Battleground Avenue Greensboro NC",
        "url": "https://www.aldi.us/store/aldi/pages/locator/l/nc/greensboro/2965-battleground-ave/f977",
        "osm": "https://www.openstreetmap.org/node/5491476427"
      },
      {
        "name": "ALDI",
        "place": "Greensboro",
        "address": "1507 New Garden Road Greensboro NC",
        "url": "https://stores.aldi.us/nc/greensboro/1507-new-garden-rd",
        "osm": "https://www.openstreetmap.org/way/323917760"
      },
      {
        "name": "ALDI",
        "place": "Greensboro",
        "address": "4222 West Gate City Boulevard Greensboro NC",
        "url": "https://stores.aldi.us/nc/greensboro/4222-w-gate-city-boulevard",
        "osm": "https://www.openstreetmap.org/way/334758208"
      },
      {
        "name": "Alounemay Asian Market",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/7099039030",
        "osm": "https://www.openstreetmap.org/node/7099039030"
      },
      {
        "name": "Bestway",
        "place": "Greensboro",
        "address": "2113 Walker Avenue Greensboro",
        "url": "https://www.openstreetmap.org/node/11343801654",
        "osm": "https://www.openstreetmap.org/node/11343801654"
      },
      {
        "name": "Deep Roots Market",
        "place": "Greensboro",
        "address": "600 North Eugene Street Greensboro",
        "url": "http://www.deeprootsmarket.com/",
        "osm": "https://www.openstreetmap.org/way/414244726"
      },
      {
        "name": "Dong Phuong",
        "place": "Greensboro",
        "address": "3738 Farmington Drive Greensboro NC",
        "url": "https://www.openstreetmap.org/node/4108844719",
        "osm": "https://www.openstreetmap.org/node/4108844719"
      },
      {
        "name": "Dynasty International Food & Gifts",
        "place": "Greensboro",
        "address": "4103 Spring Garden Street Greensboro",
        "url": "https://www.openstreetmap.org/node/12942912864",
        "osm": "https://www.openstreetmap.org/node/12942912864"
      },
      {
        "name": "El Azteca",
        "place": "Greensboro",
        "address": "4131 Spring Garden Street Greensboro",
        "url": "https://www.openstreetmap.org/node/12366238765",
        "osm": "https://www.openstreetmap.org/node/12366238765"
      },
      {
        "name": "Florida Grocery",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/6466011240",
        "osm": "https://www.openstreetmap.org/node/6466011240"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "3219 South Holden Road Greensboro NC",
        "url": "https://stores.foodlion.com/nc/greensboro/3219-s-holden-rd",
        "osm": "https://www.openstreetmap.org/node/1703796008"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "3603 Groometown Road Greensboro NC",
        "url": "https://stores.foodlion.com/nc/greensboro/3603-groometown-rd",
        "osm": "https://www.openstreetmap.org/node/3418334084"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "4653 West Market Street Greensboro",
        "url": "https://stores.foodlion.com/nc/greensboro/4653-market-st",
        "osm": "https://www.openstreetmap.org/node/4496096653"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "4709 Lawndale Drive Greensboro",
        "url": "https://stores.foodlion.com/nc/greensboro/4709-lawndale-dr",
        "osm": "https://www.openstreetmap.org/node/7089985542"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "2208 Golden Gate Drive Greensboro",
        "url": "https://stores.foodlion.com/nc/greensboro/2208-golden-gate-dr",
        "osm": "https://www.openstreetmap.org/node/11879197090"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "3228 Randleman Road Greensboro",
        "url": "https://stores.foodlion.com/nc/greensboro/3228-randleman-rd",
        "osm": "https://www.openstreetmap.org/way/570765182"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "1911 Coliseum Boulevard Greensboro",
        "url": "https://stores.foodlion.com/nc/greensboro/1911-coliseum-blvd",
        "osm": "https://www.openstreetmap.org/way/689258013"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/way/1126066725",
        "osm": "https://www.openstreetmap.org/way/1126066725"
      },
      {
        "name": "Food Lion",
        "place": "Greensboro",
        "address": "3501 North Elm Street Greensboro",
        "url": "https://stores.foodlion.com/nc/greensboro/3501-n-elm-street",
        "osm": "https://www.openstreetmap.org/way/1538913367"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "4010 Battleground Avenue Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/battleground-north/097/00280",
        "osm": "https://www.openstreetmap.org/node/1706391247"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "5710 West Gate City Boulevard Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/adams-farm/097/00064",
        "osm": "https://www.openstreetmap.org/node/2695785936"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "2639 Lawndale Drive Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/lawndale-crossing/097/00347",
        "osm": "https://www.openstreetmap.org/node/2869418702"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "1605 New Garden Road Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/garden-creek-center/097/00342",
        "osm": "https://www.openstreetmap.org/node/6635850908"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "701 Francis King Street Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/guilford-college/097/00033",
        "osm": "https://www.openstreetmap.org/way/323911317"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "3330 West Friendly Avenue Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/the-shops-at-friendly-center/097/00306",
        "osm": "https://www.openstreetmap.org/way/324348491"
      },
      {
        "name": "Harris Teeter",
        "place": "Greensboro",
        "address": "401 Pisgah Church Road Greensboro NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/greensboro/north-elm-village/097/00091",
        "osm": "https://www.openstreetmap.org/way/468776747"
      },
      {
        "name": "Indu Indian Cafe",
        "place": "Greensboro",
        "address": "4925 West Market Street Greensboro",
        "url": "https://inducafenc.com/",
        "osm": "https://www.openstreetmap.org/node/14250355563"
      },
      {
        "name": "Jerusalem Market",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/12389074234",
        "osm": "https://www.openstreetmap.org/node/12389074234"
      },
      {
        "name": "Li Ming's Global Market",
        "place": "Greensboro",
        "address": "3703-A West Gate City Boulevard Greensboro",
        "url": "https://www.openstreetmap.org/node/4108864535",
        "osm": "https://www.openstreetmap.org/node/4108864535"
      },
      {
        "name": "Lidl",
        "place": "Greensboro",
        "address": "5696 West Gate City Boulevard Greensboro NC",
        "url": "https://www.openstreetmap.org/node/11648968559",
        "osm": "https://www.openstreetmap.org/node/11648968559"
      },
      {
        "name": "Lidl",
        "place": "Greensboro",
        "address": "3005 Martinsville Road Greensboro NC",
        "url": "https://www.lidl.com/s/en-US/stores/greensboro/martinsville-rd-3005/",
        "osm": "https://www.openstreetmap.org/way/1534018571"
      },
      {
        "name": "Lowes Foods",
        "place": "Greensboro",
        "address": "1581 New Garden Road Greensboro",
        "url": "https://www.lowesfoods.com/Store-Locator/Store-179",
        "osm": "https://www.openstreetmap.org/node/5487668437"
      },
      {
        "name": "Madina Market",
        "place": "Greensboro",
        "address": "4614 West Market Street Greensboro",
        "url": "https://www.openstreetmap.org/node/12366149417",
        "osm": "https://www.openstreetmap.org/node/12366149417"
      },
      {
        "name": "Mekong International Market",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/4108864531",
        "osm": "https://www.openstreetmap.org/node/4108864531"
      },
      {
        "name": "Mekong Market",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/14198943959",
        "osm": "https://www.openstreetmap.org/node/14198943959"
      },
      {
        "name": "Nadinah African Market",
        "place": "Greensboro",
        "address": "3808 West Gate City Boulevard Greensboro",
        "url": "https://www.openstreetmap.org/node/14201719226",
        "osm": "https://www.openstreetmap.org/node/14201719226"
      },
      {
        "name": "NC Market Asian Grocery",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/7808354809",
        "osm": "https://www.openstreetmap.org/node/7808354809"
      },
      {
        "name": "New York Grocery",
        "place": "Greensboro",
        "address": "Greensboro",
        "url": "https://www.openstreetmap.org/node/4168479594",
        "osm": "https://www.openstreetmap.org/node/4168479594"
      },
      {
        "name": "Oasis Tienda Latina",
        "place": "Greensboro",
        "address": "1203 South Holden Road Greensboro NC",
        "url": "https://tienda-latina-oasis.business.site",
        "osm": "https://www.openstreetmap.org/node/6418535478"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Greensboro",
        "address": "819 West Florida Street Greensboro",
        "url": "https://www.pigglywiggly.com/",
        "osm": "https://www.openstreetmap.org/node/13441845036"
      },
      {
        "name": "Renaissance Community Cooperative",
        "place": "Greensboro",
        "address": "2517 Phillips Avenue Greensboro NC",
        "url": "https://renaissancecoop.com",
        "osm": "https://www.openstreetmap.org/node/6149256835"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Greensboro",
        "address": "3357 Battleground Avenue Greensboro NC",
        "url": "https://www.sprouts.com/store/nc/greensboro/greensboro/",
        "osm": "https://www.openstreetmap.org/node/4350386119"
      },
      {
        "name": "Super Desi Bazaar",
        "place": "Greensboro",
        "address": "1315 Bridford Parkway Greensboro",
        "url": "https://www.openstreetmap.org/node/4089375739",
        "osm": "https://www.openstreetmap.org/node/4089375739"
      },
      {
        "name": "Super G Mart",
        "place": "Greensboro",
        "address": "4927 West Market Street Greensboro",
        "url": "https://www.supergmart.com/gso",
        "osm": "https://www.openstreetmap.org/node/5298628322"
      },
      {
        "name": "The Fresh Market",
        "place": "Greensboro",
        "address": "3712 Lawndale Drive Greensboro NC",
        "url": "https://stores.thefreshmarket.com/nc/greensboro/1",
        "osm": "https://www.openstreetmap.org/node/8501744789"
      },
      {
        "name": "The Fresh Market",
        "place": "Greensboro",
        "address": "1560 Highwoods Boulevard Greensboro",
        "url": "https://stores.thefreshmarket.com/nc/greensboro/9",
        "osm": "https://www.openstreetmap.org/way/323915993"
      },
      {
        "name": "Trader Joe's",
        "place": "Greensboro",
        "address": "3721 Battleground Avenue Greensboro NC",
        "url": "https://locations.traderjoes.com/nc/greensboro/750/",
        "osm": "https://www.openstreetmap.org/node/9231029656"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Greensboro",
        "address": "3605 West Gate City Boulevard Greensboro NC",
        "url": "https://www.walmart.com/store/5014-greensboro-nc",
        "osm": "https://www.openstreetmap.org/node/3417618331"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Greensboro",
        "address": "1050 Alamance Church Road Greensboro NC",
        "url": "https://www.walmart.com/store/5393-greensboro-nc",
        "osm": "https://www.openstreetmap.org/node/5315597599"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Greensboro",
        "address": "5611 West Friendly Avenue Greensboro NC",
        "url": "https://www.walmart.com/store/6176-greensboro-nc",
        "osm": "https://www.openstreetmap.org/way/579065247"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greensboro",
        "address": "2107 Pyramids Village Boulevard Greensboro NC",
        "url": "https://www.walmart.com/store/3658-greensboro-nc",
        "osm": "https://www.openstreetmap.org/node/5315598222"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greensboro",
        "address": "3738 Battleground Avenue Greensboro NC",
        "url": "https://www.walmart.com/store/1498-greensboro-nc",
        "osm": "https://www.openstreetmap.org/way/323173155"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greensboro",
        "address": "121 West Elmsley Drive Greensboro NC",
        "url": "https://www.walmart.com/store/5320-greensboro-nc",
        "osm": "https://www.openstreetmap.org/way/323730820"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greensboro",
        "address": "4424 West Wendover Avenue Greensboro NC",
        "url": "https://www.walmart.com/store/1842-greensboro-nc",
        "osm": "https://www.openstreetmap.org/way/334207288"
      },
      {
        "name": "Whole Foods Market",
        "place": "Greensboro",
        "address": "3202 West Friendly Avenue Greensboro NC",
        "url": "https://www.wholefoodsmarket.com/stores/greensborofriendly",
        "osm": "https://www.openstreetmap.org/node/4082283821"
      },
      {
        "name": "Aldi",
        "place": "High Point",
        "address": "4105 Brian Jordan Place High Point",
        "url": "https://www.openstreetmap.org/node/13879298569",
        "osm": "https://www.openstreetmap.org/node/13879298569"
      },
      {
        "name": "ALDI",
        "place": "High Point",
        "address": "3306 North Main Street High Point NC",
        "url": "https://stores.aldi.us/nc/high-point/3306-n-main-st",
        "osm": "https://www.openstreetmap.org/way/686373658"
      },
      {
        "name": "ALDI",
        "place": "High Point",
        "address": "2651 South Main Street High Point NC",
        "url": "https://stores.aldi.us/nc/high-point/2651-s-main-street",
        "osm": "https://www.openstreetmap.org/way/908917507"
      },
      {
        "name": "Aye Say Asian Market",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/node/12033768210",
        "osm": "https://www.openstreetmap.org/node/12033768210"
      },
      {
        "name": "Desi Grocery",
        "place": "High Point",
        "address": "1528 High Point",
        "url": "https://www.openstreetmap.org/node/6388391830",
        "osm": "https://www.openstreetmap.org/node/6388391830"
      },
      {
        "name": "Family Fare",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/node/6502829746",
        "osm": "https://www.openstreetmap.org/node/6502829746"
      },
      {
        "name": "Family Fare",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/way/692655549",
        "osm": "https://www.openstreetmap.org/way/692655549"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "10102 South Main Street Archdale NC",
        "url": "https://www.openstreetmap.org/node/3416855518",
        "osm": "https://www.openstreetmap.org/node/3416855518"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "110 East Fairfield Road High Point NC",
        "url": "https://www.openstreetmap.org/node/3416855553",
        "osm": "https://www.openstreetmap.org/node/3416855553"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "2705 North Main Street High Point NC",
        "url": "https://www.openstreetmap.org/node/3417400675",
        "osm": "https://www.openstreetmap.org/node/3417400675"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/node/6403071220",
        "osm": "https://www.openstreetmap.org/node/6403071220"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "3935 Brian Jordan Place High Point",
        "url": "https://stores.foodlion.com/nc/high-point/3935-brian-jordan-place",
        "osm": "https://www.openstreetmap.org/way/35451791"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "118 West Main Street Jamestown NC",
        "url": "https://stores.foodlion.com/nc/jamestown/118-w-main-st",
        "osm": "https://www.openstreetmap.org/way/334758182"
      },
      {
        "name": "Food Lion",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/way/692655545",
        "osm": "https://www.openstreetmap.org/way/692655545"
      },
      {
        "name": "Harris Teeter",
        "place": "High Point",
        "address": "265 Eastchester Drive High Point NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/high-point/high-point-mall/097/00341",
        "osm": "https://www.openstreetmap.org/node/3416902106"
      },
      {
        "name": "Harris Teeter",
        "place": "High Point",
        "address": "1589 Skeet Club Road High Point NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/high-point/oak-hollow-square/097/00173",
        "osm": "https://www.openstreetmap.org/node/3417428374"
      },
      {
        "name": "Publix",
        "place": "High Point",
        "address": "2005 North Main Street High Point NC",
        "url": "https://www.publix.com/locations/1582",
        "osm": "https://www.openstreetmap.org/node/5219245642"
      },
      {
        "name": "Publix",
        "place": "High Point",
        "address": "6029 West Gate City Boulevard Greensboro NC",
        "url": "https://www.publix.com/locations/1658",
        "osm": "https://www.openstreetmap.org/way/868202759"
      },
      {
        "name": "South East Asian Market",
        "place": "High Point",
        "address": "1229 South Main Street High Point NC",
        "url": "https://www.openstreetmap.org/node/6433304928",
        "osm": "https://www.openstreetmap.org/node/6433304928"
      },
      {
        "name": "Superior Foods",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/node/6582972236",
        "osm": "https://www.openstreetmap.org/node/6582972236"
      },
      {
        "name": "Terry's Discount Grocery",
        "place": "High Point",
        "address": "High Point",
        "url": "https://www.openstreetmap.org/node/6433304932",
        "osm": "https://www.openstreetmap.org/node/6433304932"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "High Point",
        "address": "10250 South Main Street Archdale NC",
        "url": "https://www.walmart.com/store/7206-archdale-nc",
        "osm": "https://www.openstreetmap.org/node/5315596498"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "High Point",
        "address": "4102 Precision Way High Point NC",
        "url": "https://www.walmart.com/store/5013-high-point-nc/",
        "osm": "https://www.openstreetmap.org/way/425804464"
      },
      {
        "name": "Walmart Supercenter",
        "place": "High Point",
        "address": "2628 South Main Street High Point NC",
        "url": "https://www.walmart.com/store/1613-high-point-nc",
        "osm": "https://www.openstreetmap.org/node/5315601372"
      },
      {
        "name": "Walmart Supercenter",
        "place": "High Point",
        "address": "2710 North Main Street High Point NC",
        "url": "https://www.walmart.com/store/4477-high-point-nc",
        "osm": "https://www.openstreetmap.org/way/334679400"
      }
    ],
    "transit": [
      {
        "name": "Greensboro Transit Agency (GTA)",
        "fare": "Một chiều thường $1,50 · giảm giá $0,75 · vé ngày $4 / $2 · vé 31 ngày $58 / $29 · trẻ em từ 5 tuổi trở xuống miễn phí.",
        "url": "https://www.greensboro-nc.gov/departments/transit/fares-and-passes"
      },
      {
        "name": "High Point Transit",
        "fare": "Vé thường $1,25 · người cao tuổi / khuyết tật / Medicare / học sinh / cựu chiến binh $0,50 · vé 30 ngày $40 / $20.",
        "url": "https://www.highpointnc.gov/619/Fares"
      }
    ],
    "cars": [
      {
        "title": "2015 Honda Civic SE (Special Edition) - Low Miles (89k) - Clean Title",
        "price": 14400.0,
        "priceLabel": "$14,400",
        "location": "Ramseur",
        "url": "https://www.craigslist.org/view/d/ramseur-2015-honda-civic-se-special/xagyM7KMFfJsSdwVghKCAS",
        "thumbnail": "https://images.craigslist.org/00808_9joBxmSCeBs_0t20CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "VW Bug",
        "price": 5600.0,
        "priceLabel": "$5,600",
        "location": "Stokesdale",
        "url": "https://www.craigslist.org/view/d/stokesdale-vw-bug/6YDZLR1RPuqnxbYejXTFeJ",
        "thumbnail": "https://images.craigslist.org/01111_bpuWKjKr5uh_0t20CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2015 Ford F250",
        "price": 10000.0,
        "priceLabel": "$10,000",
        "location": "Greensboro",
        "url": "https://www.craigslist.org/view/d/greensboro-2015-ford-f250/sdLq8m5GHQoCwxBTE5PEof",
        "thumbnail": "https://images.craigslist.org/00x0x_2y8HW2T1qFw_0t20CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2002 Toyota tundra Limited",
        "price": 15000.0,
        "priceLabel": "$15,000",
        "location": "Summerfield",
        "url": "https://www.craigslist.org/view/d/summerfield-2002-toyota-tundra-limited/hK6LhzkocUHLeWBqA9Roke",
        "thumbnail": "https://images.craigslist.org/00i0i_aDX47D1RDLz_0t20CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "98 Dodge Ram 2500",
        "price": 15500.0,
        "priceLabel": "$15,500",
        "location": "Sophia",
        "url": "https://www.craigslist.org/view/d/sophia-98-dodge-ram-2500/rZPX4AtmMziHJbUJQRw3Ge",
        "thumbnail": "https://images.craigslist.org/00101_bTcy6xzFtEM_0t20CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2012 Honda Odyssey Touring - Well Maintained",
        "price": 6400.0,
        "priceLabel": "$6,400",
        "location": "Alamance",
        "url": "https://www.craigslist.org/view/d/alamance-2012-honda-odyssey-touring/nbAPFpH5B8uWcdp782sATc",
        "thumbnail": "https://images.craigslist.org/00l0l_j5KIU2uKGtc_0CI0t2_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2015 cheverolet 4x4 duramax 2500",
        "price": 16500.0,
        "priceLabel": "$16,500",
        "location": "Randleman",
        "url": "https://www.craigslist.org/view/d/randleman-2015-cheverolet-4x4-duramax/brJ73yVY6APY87sRqRnPZ6",
        "thumbnail": "https://images.craigslist.org/00909_5cuxEreQUZi_0hT0CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "1999 FORD F150 TRUCK",
        "price": 4500.0,
        "priceLabel": "$4,500",
        "location": "Jamestown",
        "url": "https://www.craigslist.org/view/d/jamestown-1999-ford-f150-truck/g73pELMem8TDkYZrSUx4Vw",
        "thumbnail": "https://images.craigslist.org/00r0r_7V0toM2srtO_0t20CI_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "Chevy Silverado 1500 LT 4x4 Crew Cab",
        "price": 15000.0,
        "priceLabel": "$15,000",
        "location": "Stokesdale",
        "url": "https://www.craigslist.org/view/d/stokesdale-chevy-silverado-1500-lt-4x4/3tBpdhZ9vMWopJy8iqb3sp",
        "thumbnail": "https://images.craigslist.org/01616_1GYQ9IiiQrD_0CI0Cm_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford Explorer XLT",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Greensboro",
        "url": "https://www.craigslist.org/view/d/greensboro-2014-ford-explorer-xlt/pKfG2CZsjKmEJeeKZXqgy8",
        "thumbnail": "https://images.craigslist.org/00X0X_55SjedoXIpJ_0CI0t2_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan Murano SV",
        "price": 4900.0,
        "priceLabel": "$4,900",
        "location": "Mount Gilead",
        "url": "https://www.craigslist.org/view/d/mount-gilead-2018-nissan-murano-sv/nn1pURJhAG931B1e2T7CyS",
        "thumbnail": "https://images.craigslist.org/00l0l_68BS1mfMDL9_0CI0t2_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      },
      {
        "title": "2005 VW Beetle Convertible GLS",
        "price": 6300.0,
        "priceLabel": "$6,300",
        "location": "Greensboro",
        "url": "https://www.craigslist.org/view/d/greensboro-2005-vw-beetle-convertible/bYugioLXXjMkEd5ECh8dsX",
        "thumbnail": "https://images.craigslist.org/00X0X_249zz7rkoKh_0ak07K_600x450.jpg",
        "site": "greensboro",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://greensboro.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "greensboro"
  },
  "NC:Raleigh–Durham": {
    "weather": {
      "station": "USW00013722",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013722&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.5,
      "summerF": 78.7,
      "autumnF": 61.9,
      "winterF": 43.8,
      "currentF": 28.4,
      "currentText": "Clear",
      "currentStation": "KRDU",
      "currentStationName": "Raleigh / Durham, Raleigh-Durham International Airport",
      "currentUrl": "https://api.weather.gov/stations/KRDU/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Compare Foods",
        "place": "Durham",
        "address": "1233 University Drive Durham NC",
        "url": "https://www.auroragrocery.com/stores/compare-foods-durham-university-dr-durham-nc/",
        "osm": "https://www.openstreetmap.org/node/3013098370"
      },
      {
        "name": "Durham Co-op Market",
        "place": "Durham",
        "address": "1111 West Chapel Hill Street Durham NC",
        "url": "https://durham.coop",
        "osm": "https://www.openstreetmap.org/way/329733259"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "4711 Hope Valley Road Durham NC",
        "url": "https://www.openstreetmap.org/node/315911053",
        "osm": "https://www.openstreetmap.org/node/315911053"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "121 Sherron Road Durham NC",
        "url": "https://www.openstreetmap.org/node/1305382381",
        "osm": "https://www.openstreetmap.org/node/1305382381"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "Durham",
        "url": "https://www.openstreetmap.org/node/1595817316",
        "osm": "https://www.openstreetmap.org/node/1595817316"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "Durham",
        "url": "https://www.openstreetmap.org/node/1924768391",
        "osm": "https://www.openstreetmap.org/node/1924768391"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "5279 North Roxboro Street Durham NC",
        "url": "https://www.openstreetmap.org/node/2799202992",
        "osm": "https://www.openstreetmap.org/node/2799202992"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "2400 Holloway Street Durham NC",
        "url": "https://www.openstreetmap.org/node/2921236772",
        "osm": "https://www.openstreetmap.org/node/2921236772"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "Durham",
        "url": "https://www.openstreetmap.org/node/4035798000",
        "osm": "https://www.openstreetmap.org/node/4035798000"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "Durham",
        "url": "https://www.openstreetmap.org/node/6463311439",
        "osm": "https://www.openstreetmap.org/node/6463311439"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "2922 West Main Street Durham NC",
        "url": "https://www.openstreetmap.org/way/27266155",
        "osm": "https://www.openstreetmap.org/way/27266155"
      },
      {
        "name": "Food Lion",
        "place": "Durham",
        "address": "4621 Hillsborough Road Durham NC",
        "url": "https://www.openstreetmap.org/way/146154900",
        "osm": "https://www.openstreetmap.org/way/146154900"
      },
      {
        "name": "Halgo European Deli",
        "place": "Durham",
        "address": "Durham",
        "url": "https://www.openstreetmap.org/node/748177717",
        "osm": "https://www.openstreetmap.org/node/748177717"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "3457 Hillsborough Road Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/durham-festival-center/097/00492",
        "osm": "https://www.openstreetmap.org/node/297638926"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "1125 State Highway 54 Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/hope-valley-commons/097/00224",
        "osm": "https://www.openstreetmap.org/node/317791058"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "202 East NC Highway 54 Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/southpoint-crossing/097/00491",
        "osm": "https://www.openstreetmap.org/node/7702627024"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "1817 Martin Luther King Parkway Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/commons-at-university-place/097/00172",
        "osm": "https://www.openstreetmap.org/node/8419557272"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "1804 North Pointe Drive Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/north-pointe/097/00497",
        "osm": "https://www.openstreetmap.org/way/146202920"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "1501 Horton Road Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/willowhaven/097/00254",
        "osm": "https://www.openstreetmap.org/way/146313026"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "2107 Hillsborough Road Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/shops-at-erwin-mill/097/00394?cid=loc_09700394_gmb",
        "osm": "https://www.openstreetmap.org/way/250528045"
      },
      {
        "name": "Harris Teeter",
        "place": "Durham",
        "address": "5116 North Roxboro Street Durham NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/durham/riverview/097/00493",
        "osm": "https://www.openstreetmap.org/way/580559601"
      },
      {
        "name": "La Superior Supermarket",
        "place": "Durham",
        "address": "3325 North Roxboro Street Durham NC",
        "url": "https://www.openstreetmap.org/node/14421077424",
        "osm": "https://www.openstreetmap.org/node/14421077424"
      },
      {
        "name": "Li Ming's Global Mart",
        "place": "Durham",
        "address": "3400 Westgate Dr Durham NC",
        "url": "https://www.openstreetmap.org/node/3789861480",
        "osm": "https://www.openstreetmap.org/node/3789861480"
      },
      {
        "name": "Publix",
        "place": "Durham",
        "address": "1065 Yunus Road Durham NC",
        "url": "https://www.publix.com/locations/1817",
        "osm": "https://www.openstreetmap.org/way/1324828189"
      },
      {
        "name": "Red White Grocery",
        "place": "Durham",
        "address": "305 East Club Boulevard Durham NC",
        "url": "https://www.openstreetmap.org/way/78708439",
        "osm": "https://www.openstreetmap.org/way/78708439"
      },
      {
        "name": "Spice Bazaar",
        "place": "Durham",
        "address": "4125 Durham-Chapel Hill Boulevard Durham NC",
        "url": "http://www.SpiceBazaarNC.com",
        "osm": "https://www.openstreetmap.org/node/2589647508"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Durham",
        "address": "105 West NC Highway 54 Durham NC",
        "url": "https://www.sprouts.com/store/nc/durham/durham/",
        "osm": "https://www.openstreetmap.org/node/6953174730"
      },
      {
        "name": "Super Compare Foods",
        "place": "Durham",
        "address": "2000 Avondale Drive A Durham NC",
        "url": "https://www.openstreetmap.org/node/13963531429",
        "osm": "https://www.openstreetmap.org/node/13963531429"
      },
      {
        "name": "TESO Life",
        "place": "Durham",
        "address": "4600 Durham Chapel Hill Boulevard Durham NC",
        "url": "https://www.teso-group.com/en/teso-life",
        "osm": "https://www.openstreetmap.org/node/3126692067"
      },
      {
        "name": "The Fresh Market",
        "place": "Durham",
        "address": "4215 University Drive Durham NC",
        "url": "http://www.thefreshmarket.com/",
        "osm": "https://www.openstreetmap.org/node/4518441893"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Durham",
        "address": "5450 New Hope Commons Drive Durham NC",
        "url": "https://www.walmart.com/store/2137-durham-nc",
        "osm": "https://www.openstreetmap.org/way/109864205"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Durham",
        "address": "1525 Glenn School Road Durham NC",
        "url": "https://www.walmart.com/store/1614-durham-nc",
        "osm": "https://www.openstreetmap.org/way/725826119"
      },
      {
        "name": "Wegmans",
        "place": "Durham",
        "address": "1810 Fordham Boulevard Chapel Hill NC",
        "url": "https://www.wegmans.com/stores/chapel-hill-nc",
        "osm": "https://www.openstreetmap.org/way/908106337"
      },
      {
        "name": "Whole Foods Market",
        "place": "Durham",
        "address": "621 Broad Street Durham NC",
        "url": "https://www.wholefoodsmarket.com/stores/durham",
        "osm": "https://www.openstreetmap.org/node/266814250"
      },
      {
        "name": "A&C Supermarket",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/11293387612",
        "osm": "https://www.openstreetmap.org/node/11293387612"
      },
      {
        "name": "Al-Basha Market & Grill",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://albashanc.com/",
        "osm": "https://www.openstreetmap.org/node/11478935669"
      },
      {
        "name": "Albaraka Mediterranean Market and Grill",
        "place": "Raleigh",
        "address": "3815 Hillsborough Street Raleigh NC",
        "url": "https://albarakamarketnc.com/",
        "osm": "https://www.openstreetmap.org/node/12290937401"
      },
      {
        "name": "ALDI",
        "place": "Raleigh",
        "address": "4031 Wake Forest Road Raleigh NC",
        "url": "https://stores.aldi.us/nc/raleigh/4031-wake-forest-rd",
        "osm": "https://www.openstreetmap.org/node/2430315096"
      },
      {
        "name": "ALDI",
        "place": "Raleigh",
        "address": "6101 Capital Boulevard Raleigh NC",
        "url": "https://stores.aldi.us/nc/raleigh/6101-capital-boulevard",
        "osm": "https://www.openstreetmap.org/node/6991058134"
      },
      {
        "name": "Aldi",
        "place": "Raleigh",
        "address": "6300 Creedmoor Road Raleigh NC",
        "url": "https://stores.aldi.us/nc/raleigh/6300-creedmoor-rd",
        "osm": "https://www.openstreetmap.org/node/8723466026"
      },
      {
        "name": "Aldi",
        "place": "Raleigh",
        "address": "2900 Sunrise Valley Place Raleigh NC",
        "url": "https://stores.aldi.us/nc/raleigh/2900-sunrise-valley-place",
        "osm": "https://www.openstreetmap.org/way/245862076"
      },
      {
        "name": "Aldi",
        "place": "Raleigh",
        "address": "750 Timber Drive Garner NC",
        "url": "https://stores.aldi.us/nc/garner/750-timber-dr",
        "osm": "https://www.openstreetmap.org/way/605069732"
      },
      {
        "name": "Almadina Market",
        "place": "Raleigh",
        "address": "1019 Method Road Raleigh NC",
        "url": "https://almadinamarket.com/",
        "osm": "https://www.openstreetmap.org/way/47917751"
      },
      {
        "name": "Black Farmers Hub",
        "place": "Raleigh",
        "address": "1409 Cross Street Raleigh NC",
        "url": "https://www.openstreetmap.org/node/14157964150",
        "osm": "https://www.openstreetmap.org/node/14157964150"
      },
      {
        "name": "Carolina Open Air Market",
        "place": "Raleigh",
        "address": "6244 Poole Road Raleigh NC",
        "url": "https://www.openstreetmap.org/node/6984176607",
        "osm": "https://www.openstreetmap.org/node/6984176607"
      },
      {
        "name": "Casablanca Market",
        "place": "Raleigh",
        "address": "1365 Southeast Maynard Road Cary NC",
        "url": "https://sites.google.com/site/casablancahalalmarket/",
        "osm": "https://www.openstreetmap.org/node/2344426891"
      },
      {
        "name": "Dijlah Market & Grill",
        "place": "Raleigh",
        "address": "3917 Western Boulevard Raleigh",
        "url": "https://dijlahgrill.com/",
        "osm": "https://www.openstreetmap.org/node/11453908569"
      },
      {
        "name": "El Mandado Supermarket",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/8579466495",
        "osm": "https://www.openstreetmap.org/node/8579466495"
      },
      {
        "name": "Family Fare",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/8526423798",
        "osm": "https://www.openstreetmap.org/node/8526423798"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/729687624",
        "osm": "https://www.openstreetmap.org/node/729687624"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "3151 Capital Boulevard Raleigh NC",
        "url": "https://www.openstreetmap.org/node/821354490",
        "osm": "https://www.openstreetmap.org/node/821354490"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/821995253",
        "osm": "https://www.openstreetmap.org/node/821995253"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/1382512199",
        "osm": "https://www.openstreetmap.org/node/1382512199"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/1646487057",
        "osm": "https://www.openstreetmap.org/node/1646487057"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "900 Northeast Maynard Road Cary NC",
        "url": "https://www.openstreetmap.org/node/2423710242",
        "osm": "https://www.openstreetmap.org/node/2423710242"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "2861 Jones Franklin Road Raleigh NC",
        "url": "https://www.openstreetmap.org/node/2470649236",
        "osm": "https://www.openstreetmap.org/node/2470649236"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/6513753427",
        "osm": "https://www.openstreetmap.org/node/6513753427"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/7406399434",
        "osm": "https://www.openstreetmap.org/node/7406399434"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "217 Timber Drive Garner NC",
        "url": "https://www.openstreetmap.org/node/7683386835",
        "osm": "https://www.openstreetmap.org/node/7683386835"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/8521913897",
        "osm": "https://www.openstreetmap.org/node/8521913897"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/8529304365",
        "osm": "https://www.openstreetmap.org/node/8529304365"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "3685 New Bern Avenue Raleigh NC",
        "url": "https://www.openstreetmap.org/node/9395638207",
        "osm": "https://www.openstreetmap.org/node/9395638207"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/11802438046",
        "osm": "https://www.openstreetmap.org/node/11802438046"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "2720 Lake Wheeler Road Raleigh NC",
        "url": "https://www.openstreetmap.org/way/47932747",
        "osm": "https://www.openstreetmap.org/way/47932747"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "3926 Western Boulevard Raleigh",
        "url": "https://www.openstreetmap.org/way/47932950",
        "osm": "https://www.openstreetmap.org/way/47932950"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "2420 Wycliff Road Raleigh NC",
        "url": "https://stores.foodlion.com/nc/raleigh/2508-wycliff-road",
        "osm": "https://www.openstreetmap.org/way/256627685"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "5426 Six Forks Road Raleigh NC",
        "url": "https://www.openstreetmap.org/way/428201586",
        "osm": "https://www.openstreetmap.org/way/428201586"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "1339 5th Avenue Garner NC",
        "url": "https://stores.foodlion.com/nc/garner/1339-5th-ave",
        "osm": "https://www.openstreetmap.org/way/442776783"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "3415 Avent Ferry Road Raleigh NC",
        "url": "http://www.foodlion.com",
        "osm": "https://www.openstreetmap.org/way/585466364"
      },
      {
        "name": "Food Lion",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/way/1342697584",
        "osm": "https://www.openstreetmap.org/way/1342697584"
      },
      {
        "name": "Grand Asia Market",
        "place": "Raleigh",
        "address": "1253 Buck Jones Rd Raleigh NC",
        "url": "https://www.grandasiamarket.com/",
        "osm": "https://www.openstreetmap.org/node/1315065159"
      },
      {
        "name": "Harmony Farms",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/6513753417",
        "osm": "https://www.openstreetmap.org/node/6513753417"
      },
      {
        "name": "Harmony Mediterranean Market",
        "place": "Raleigh",
        "address": "663 Cary Towne Boulevard Cary NC",
        "url": "https://www.openstreetmap.org/node/7391352486",
        "osm": "https://www.openstreetmap.org/node/7391352486"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "6024 Falls of Neuse Road Raleigh NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/raleigh/north-ridge-shopping-center/097/00344",
        "osm": "https://www.openstreetmap.org/node/904508318"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "3201 Edwards Mill Road Raleigh NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/raleigh/olde-raleigh-village/097/00069",
        "osm": "https://www.openstreetmap.org/node/1171616239"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "100 Saint Albans Drive Raleigh NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/raleigh/north-hills/097/00422",
        "osm": "https://www.openstreetmap.org/node/3247194266"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "1151 Tryon Village Drive Cary NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/cary/tryon-village/097/00330",
        "osm": "https://www.openstreetmap.org/node/7639092370"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "2603 Glenwood Avenue Raleigh NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/raleigh/glenwood-village/097/00289",
        "osm": "https://www.openstreetmap.org/node/11851132031"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "500 Oberlin Road Raleigh NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/raleigh/village-district/097/00021",
        "osm": "https://www.openstreetmap.org/way/47933560"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "885 Walnut Street Cary NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/cary/cary-village-square/097/00430",
        "osm": "https://www.openstreetmap.org/way/377316361"
      },
      {
        "name": "Harris Teeter",
        "place": "Raleigh",
        "address": "2051 West Millbrook Road Raleigh NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/raleigh/the-pointe-at-creedmoor/097/00319",
        "osm": "https://www.openstreetmap.org/way/454985482"
      },
      {
        "name": "IGA",
        "place": "Raleigh",
        "address": "4111 New Bern Avenue Raleigh NC",
        "url": "https://www.openstreetmap.org/node/9192233974",
        "osm": "https://www.openstreetmap.org/node/9192233974"
      },
      {
        "name": "International Food",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/9425965290",
        "osm": "https://www.openstreetmap.org/node/9425965290"
      },
      {
        "name": "International Foods",
        "place": "Raleigh",
        "address": "2215 New Hope Church Rd Raleigh",
        "url": "https://www.openstreetmap.org/node/821995268",
        "osm": "https://www.openstreetmap.org/node/821995268"
      },
      {
        "name": "ktown market",
        "place": "Raleigh",
        "address": "6014 Duraleigh Road Raleigh",
        "url": "https://www.openstreetmap.org/node/14185694901",
        "osm": "https://www.openstreetmap.org/node/14185694901"
      },
      {
        "name": "Larry's Supermarket",
        "place": "Raleigh",
        "address": "2041 Milburnie Road Raleigh NC",
        "url": "https://www.openstreetmap.org/way/47776914",
        "osm": "https://www.openstreetmap.org/way/47776914"
      },
      {
        "name": "Lidl",
        "place": "Raleigh",
        "address": "4115 Buffaloe Road Raleigh NC",
        "url": "https://www.openstreetmap.org/node/7411410818",
        "osm": "https://www.openstreetmap.org/node/7411410818"
      },
      {
        "name": "Lidl",
        "place": "Raleigh",
        "address": "2694 Timber Drive Garner NC",
        "url": "https://www.lidl.com/stores/US01530",
        "osm": "https://www.openstreetmap.org/node/11282362404"
      },
      {
        "name": "Lidl",
        "place": "Raleigh",
        "address": "4308 Wake Forest Road Raleigh NC",
        "url": "https://www.openstreetmap.org/way/703193281",
        "osm": "https://www.openstreetmap.org/way/703193281"
      },
      {
        "name": "Lowes Foods",
        "place": "Raleigh",
        "address": "6430 Tryon Road Cary NC",
        "url": "https://www.openstreetmap.org/node/7542382760",
        "osm": "https://www.openstreetmap.org/node/7542382760"
      },
      {
        "name": "Lowes Foods",
        "place": "Raleigh",
        "address": "1845 Aversboro Road Garner NC",
        "url": "https://www.openstreetmap.org/way/243720847",
        "osm": "https://www.openstreetmap.org/way/243720847"
      },
      {
        "name": "Mekkah Market",
        "place": "Raleigh",
        "address": "3913 Western Boulevard Raleigh",
        "url": "https://www.openstreetmap.org/node/11453908669",
        "osm": "https://www.openstreetmap.org/node/11453908669"
      },
      {
        "name": "NC International Grocery Store",
        "place": "Raleigh",
        "address": "1731 Trawick Road Raleigh NC",
        "url": "https://www.openstreetmap.org/node/9395638216",
        "osm": "https://www.openstreetmap.org/node/9395638216"
      },
      {
        "name": "Oriental Store of Raleigh",
        "place": "Raleigh",
        "address": "3601 Capital Boulevard Raleigh",
        "url": "https://www.openstreetmap.org/node/11110286743",
        "osm": "https://www.openstreetmap.org/node/11110286743"
      },
      {
        "name": "Patel Brothers",
        "place": "Raleigh",
        "address": "802 East Chatham Street Cary NC",
        "url": "https://www.patelbros.com/",
        "osm": "https://www.openstreetmap.org/way/32076810"
      },
      {
        "name": "Publix",
        "place": "Raleigh",
        "address": "417 West Peace Street Raleigh NC",
        "url": "https://www.publix.com/locations/1652",
        "osm": "https://www.openstreetmap.org/node/7869310945"
      },
      {
        "name": "Royal India Mart",
        "place": "Raleigh",
        "address": "6715 Hillsborough Street Raleigh NC",
        "url": "https://www.openstreetmap.org/node/12532759518",
        "osm": "https://www.openstreetmap.org/node/12532759518"
      },
      {
        "name": "The Fresh Market",
        "place": "Raleigh",
        "address": "6325 Falls of Neuse Road Raleigh NC",
        "url": "https://www.openstreetmap.org/node/904508327",
        "osm": "https://www.openstreetmap.org/node/904508327"
      },
      {
        "name": "The Fresh Market",
        "place": "Raleigh",
        "address": "400 Woodburn Road Raleigh NC",
        "url": "https://www.thefreshmarket.com/",
        "osm": "https://www.openstreetmap.org/node/2718025534"
      },
      {
        "name": "Tienda ToDo Guerrerense",
        "place": "Raleigh",
        "address": "1514 South Saunders Street Raleigh NC",
        "url": "https://www.openstreetmap.org/node/13474629907",
        "osm": "https://www.openstreetmap.org/node/13474629907"
      },
      {
        "name": "Total Oriental Foods",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.openstreetmap.org/node/11571431280",
        "osm": "https://www.openstreetmap.org/node/11571431280"
      },
      {
        "name": "Toyo Shokuhin & Gifts",
        "place": "Raleigh",
        "address": "748 East Chatham Street Raleigh",
        "url": "https://toyoshokuhin.info/",
        "osm": "https://www.openstreetmap.org/node/11369414658"
      },
      {
        "name": "Trader Joe's",
        "place": "Raleigh",
        "address": "3000 Wake Forest Road Raleigh NC",
        "url": "https://locations.traderjoes.com/nc/raleigh/746/",
        "osm": "https://www.openstreetmap.org/way/318319675"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Raleigh",
        "address": "1725 New Hope Church Road Raleigh NC",
        "url": "https://www.walmart.com/store/2058-raleigh-nc",
        "osm": "https://www.openstreetmap.org/node/4576381889"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Raleigh",
        "address": "4431 New Bern Avenue Raleigh NC",
        "url": "https://www.walmart.com/store/5292-raleigh-nc",
        "osm": "https://www.openstreetmap.org/way/47947761"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Raleigh",
        "address": "4500 Fayetteville Road Raleigh NC",
        "url": "https://www.walmart.com/store/1372-raleigh-nc",
        "osm": "https://www.openstreetmap.org/way/586718433"
      },
      {
        "name": "Weaver Street Market",
        "place": "Raleigh",
        "address": "Raleigh",
        "url": "https://www.weaverstreetmarket.coop/location/raleigh/",
        "osm": "https://www.openstreetmap.org/node/8406512958"
      },
      {
        "name": "Wegmans",
        "place": "Raleigh",
        "address": "1200 Wake Towne Drive Raleigh NC",
        "url": "https://www.wegmans.com/stores/raleigh-nc",
        "osm": "https://www.openstreetmap.org/way/758004639"
      },
      {
        "name": "Whole Foods Market",
        "place": "Raleigh",
        "address": "3540 Wade Avenue Raleigh NC",
        "url": "https://www.wholefoodsmarket.com/stores/raleigh",
        "osm": "https://www.openstreetmap.org/node/5905451215"
      }
    ],
    "transit": [
      {
        "name": "GoRaleigh",
        "fare": "Tiền mặt $1,25 · giảm giá $0,60 · vé ngày $2,50 · vé 31 ngày $40. Người từ 65 tuổi và thanh thiếu niên 13–18 đi miễn phí khi có giấy tờ / Youth GoPass.",
        "url": "https://raleighnc.gov/transportation/services/bus-fares-and-ticket-outlets"
      },
      {
        "name": "GoDurham",
        "fare": "GoDurham miễn phí đến tháng 6/2027.",
        "url": "https://godurhamtransit.org/godurham-is-fare-free-through-june-2026/"
      },
      {
        "name": "GoTriangle",
        "fare": "Vé đủ $2,50 · giảm giá $1,25 · trần $5/ngày, $20/tuần, $80/tháng. Thanh thiếu niên 13–18 và người từ 65 tuổi miễn phí khi đủ điều kiện.",
        "url": "https://gotriangle.org/fares-and-passes/"
      }
    ],
    "cars": [
      {
        "title": "2005 Ford Escape 3.0L V6  4X4",
        "price": 4200.0,
        "priceLabel": "$4,200",
        "location": "Cary",
        "url": "https://www.craigslist.org/view/d/cary-2005-ford-escape-30l-v6-4x4/haD4QdEsvdotLaQV9AwY7A",
        "thumbnail": "https://images.craigslist.org/00w0w_h1aKGI5aix7_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2003 PT Cruiser Original Owner Automatic 4 CYL 124k 30 MPG",
        "price": 4250.0,
        "priceLabel": "$4,250",
        "location": "Cary",
        "url": "https://www.craigslist.org/view/d/cary-2003-pt-cruiser-original-owner/9EzrzY8dgACPdbz9jdrA94",
        "thumbnail": "https://images.craigslist.org/00E0E_gho0Ekc397X_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2007 Jeep Wrangler Unlimited",
        "price": 11500.0,
        "priceLabel": "$11,500",
        "location": "Ridgeway",
        "url": "https://www.craigslist.org/view/d/ridgeway-2007-jeep-wrangler-unlimited/9JfANcXYAewY92BDPSMDts",
        "thumbnail": "https://images.craigslist.org/00R0R_4ZgcvSXUcgT_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2015 Toyota 4Runner TRD Pro 4x4",
        "price": 24500.0,
        "priceLabel": "$24,500",
        "location": "Louisburg",
        "url": "https://www.craigslist.org/view/d/louisburg-2015-toyota-4runner-trd-pro/tTZygP3QsqTd8Ht6Ajyzk5",
        "thumbnail": "https://images.craigslist.org/00V0V_930OU3BswAb_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2005 Chrysler Crossfire Limited - 6-speed manual - 130,421 miles",
        "price": 7000.0,
        "priceLabel": "$7,000",
        "location": "Cary",
        "url": "https://www.craigslist.org/view/d/cary-2005-chrysler-crossfire-limited/gbtPqp1tHzcc7AQPr58UeB",
        "thumbnail": "https://images.craigslist.org/00U0U_35aiEmqZlBf_0tk0dE_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2014 Dodge Grand Caravan Handicap Wheelchair Accessible Van",
        "price": 11800.0,
        "priceLabel": "$11,800",
        "location": "",
        "url": "https://www.craigslist.org/view/d/2014-dodge-grand-caravan-handicap/jwiYBLj9BfHC12gTwtQJio",
        "thumbnail": "https://images.craigslist.org/00303_3Lz9acYFkbi_0lM0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "1982 corvette, 1 owner, good condition, auto glass tops, new interior",
        "price": 6800.0,
        "priceLabel": "$6,800",
        "location": "Raleigh",
        "url": "https://www.craigslist.org/view/d/raleigh-1982-corvette-owner-good/3xW67JudauEbv7PrxCuEox",
        "thumbnail": "https://images.craigslist.org/01111_lokbeCZt8Fv_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2008 Ford Shelby GT 500",
        "price": 39900.0,
        "priceLabel": "$39,900",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-2008-ford-shelby-gt-500/umLVbFPW82bMoPDJpFbYR5",
        "thumbnail": "https://images.craigslist.org/00i0i_2QN54Vlh2zB_0CI0hD_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2017 Ford Fusion !!Low Miles!!2.5L Engine",
        "price": 7200.0,
        "priceLabel": "$7,200",
        "location": "Durham",
        "url": "https://www.craigslist.org/view/d/durham-2017-ford-fusion-low-miles25l/udKStXE96HpVFeMTcXgxxz",
        "thumbnail": "https://images.craigslist.org/00R0R_kHyRhwz1dpv_0ww0oo_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2023 Mazda 3 !!!Only 14k Miles!!!",
        "price": 13500.0,
        "priceLabel": "$13,500",
        "location": "Durham",
        "url": "https://www.craigslist.org/view/d/durham-2023-mazda-only-14k-miles/6QU3ELx9RPgN6ZUPcezuzf",
        "thumbnail": "https://images.craigslist.org/00k0k_3RqmPdXfcZM_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2019 Nissan Altima !!!Low Miles!!",
        "price": 9700.0,
        "priceLabel": "$9,700",
        "location": "Durham",
        "url": "https://www.craigslist.org/view/d/durham-2019-nissan-altima-low-miles/arQYFkGkvtJW4SVQwgTyPx",
        "thumbnail": "https://images.craigslist.org/00k0k_3KTbZSEeKAk_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      },
      {
        "title": "2011 Dodge Grand Caravan Crew 3.6L V6  3rd Row (7-Seater)  Low Miles 100k",
        "price": 5600.0,
        "priceLabel": "$5,600",
        "location": "Apex",
        "url": "https://www.craigslist.org/view/d/apex-2011-dodge-grand-caravan-crew-36l/kTqGFjmWxysdXHwChp5bqX",
        "thumbnail": "https://images.craigslist.org/00c0c_hRxmDdk1kSh_0CI0t2_600x450.jpg",
        "site": "raleigh",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://raleigh.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "raleigh"
  },
  "NC:Winston-Salem": {
    "weather": {
      "station": "USW00093807",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00093807&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 59.1,
      "summerF": 76.9,
      "autumnF": 60.0,
      "winterF": 41.8,
      "currentF": 26.6,
      "currentText": "Clear",
      "currentStation": "KINT",
      "currentStationName": "Winston Salem, Smith Reynolds Airport",
      "currentUrl": "https://api.weather.gov/stations/KINT/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Aldi",
        "place": "Winston-Salem",
        "address": "2715 Peters Creek Parkway Winston-Salem NC",
        "url": "https://stores.aldi.us/nc/winston-salem/2715-peters-creek-parkway",
        "osm": "https://www.openstreetmap.org/way/673251182"
      },
      {
        "name": "ALDI",
        "place": "Winston-Salem",
        "address": "5622 West Hanes Mill Road Winston-Salem NC",
        "url": "https://stores.aldi.us/nc/winston-salem/5622-w-hanes-mill-road",
        "osm": "https://www.openstreetmap.org/way/942412553"
      },
      {
        "name": "Asia Grocery",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/4455931300",
        "osm": "https://www.openstreetmap.org/node/4455931300"
      },
      {
        "name": "Chef Smart",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/4957822338",
        "osm": "https://www.openstreetmap.org/node/4957822338"
      },
      {
        "name": "Compare Foods",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/4455928443",
        "osm": "https://www.openstreetmap.org/node/4455928443"
      },
      {
        "name": "Compare Foods",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/8512288022",
        "osm": "https://www.openstreetmap.org/node/8512288022"
      },
      {
        "name": "El Jacal II Minimarket",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/13523284020",
        "osm": "https://www.openstreetmap.org/node/13523284020"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/3417925724",
        "osm": "https://www.openstreetmap.org/node/3417925724"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/4455928237",
        "osm": "https://www.openstreetmap.org/node/4455928237"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/8512275705",
        "osm": "https://www.openstreetmap.org/node/8512275705"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/8901909495",
        "osm": "https://www.openstreetmap.org/node/8901909495"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "3800 Reynolda Road Winston-Salem NC",
        "url": "https://www.openstreetmap.org/node/9419457425",
        "osm": "https://www.openstreetmap.org/node/9419457425"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "3008 Old Hollow Road Walkertown NC",
        "url": "https://www.openstreetmap.org/node/10042570797",
        "osm": "https://www.openstreetmap.org/node/10042570797"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "2530 Somerset Center Drive Winston-Salem NC",
        "url": "https://www.openstreetmap.org/way/1021015909",
        "osm": "https://www.openstreetmap.org/way/1021015909"
      },
      {
        "name": "Food Lion",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/way/1124336625",
        "osm": "https://www.openstreetmap.org/way/1124336625"
      },
      {
        "name": "Grace Kayah Asian Market",
        "place": "Winston-Salem",
        "address": "325 Jonestown Road Winston-Salem NC",
        "url": "https://www.facebook.com/people/Grace-Kayah-Asian-Market/100076263524065/",
        "osm": "https://www.openstreetmap.org/node/12074153535"
      },
      {
        "name": "Greek Village Market",
        "place": "Winston-Salem",
        "address": "3255 Healy Drive Winston-Salem",
        "url": "https://www.openstreetmap.org/node/12601591404",
        "osm": "https://www.openstreetmap.org/node/12601591404"
      },
      {
        "name": "Guru Market",
        "place": "Winston-Salem",
        "address": "635 Peters Creek Parkway Winston-Salem NC",
        "url": "https://gurunc.com/",
        "osm": "https://www.openstreetmap.org/node/12366180746"
      },
      {
        "name": "Harris Teeter",
        "place": "Winston-Salem",
        "address": "1955 Peace Haven Road Winston-Salem NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/winston-salem/whitaker-square/097/00127",
        "osm": "https://www.openstreetmap.org/node/4149849580"
      },
      {
        "name": "Harris Teeter",
        "place": "Winston-Salem",
        "address": "2281 Cloverdale Avenue Winston Salem NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/winston-salem/cloverdale-plaza/097/00216",
        "osm": "https://www.openstreetmap.org/node/8901909496"
      },
      {
        "name": "Harris Teeter",
        "place": "Winston-Salem",
        "address": "2835 Reynolda Road Winston Salem NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/winston-salem/pine-ridge-plaza/097/00346",
        "osm": "https://www.openstreetmap.org/node/11648968556"
      },
      {
        "name": "Harris Teeter",
        "place": "Winston-Salem",
        "address": "150 Grant Hill Lane Winston Salem NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/winston-salem/harper-hill-commons/097/00037",
        "osm": "https://www.openstreetmap.org/node/11648968557"
      },
      {
        "name": "Harris Teeter",
        "place": "Winston-Salem",
        "address": "Winston Salem NC",
        "url": "https://www.harristeeter.com/stores/grocery/nc/winston-salem/thruway-center/097/00155",
        "osm": "https://www.openstreetmap.org/way/281805343"
      },
      {
        "name": "La Providencia",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/4455928259",
        "osm": "https://www.openstreetmap.org/node/4455928259"
      },
      {
        "name": "Lidl",
        "place": "Winston-Salem",
        "address": "2445 Fairlawn Drive Winston Salem NC",
        "url": "https://www.openstreetmap.org/way/1124035923",
        "osm": "https://www.openstreetmap.org/way/1124035923"
      },
      {
        "name": "Lidl",
        "place": "Winston-Salem",
        "address": "3315 Sides Branch Road Winston Salem NC",
        "url": "https://www.openstreetmap.org/way/1150059835",
        "osm": "https://www.openstreetmap.org/way/1150059835"
      },
      {
        "name": "Lowes Foods",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/2352368664",
        "osm": "https://www.openstreetmap.org/node/2352368664"
      },
      {
        "name": "Lowes Foods",
        "place": "Winston-Salem",
        "address": "3372 Robinhood Road Winston-Salem NC",
        "url": "https://www.openstreetmap.org/node/3863736897",
        "osm": "https://www.openstreetmap.org/node/3863736897"
      },
      {
        "name": "Lowes Foods",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/13513095118",
        "osm": "https://www.openstreetmap.org/node/13513095118"
      },
      {
        "name": "Marymar Supermarket",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/way/280667875",
        "osm": "https://www.openstreetmap.org/way/280667875"
      },
      {
        "name": "Publix",
        "place": "Winston-Salem",
        "address": "34 Miller Street Winston-Salem NC",
        "url": "https://www.publix.com/locations/1475",
        "osm": "https://www.openstreetmap.org/way/719515956"
      },
      {
        "name": "Thanlwin Asian Food Market",
        "place": "Winston-Salem",
        "address": "Winston-Salem",
        "url": "https://www.openstreetmap.org/node/13523260676",
        "osm": "https://www.openstreetmap.org/node/13523260676"
      },
      {
        "name": "The Fresh Market",
        "place": "Winston-Salem",
        "address": "3285 Robinhood Road Winston-Salem NC",
        "url": "https://www.openstreetmap.org/node/9417697904",
        "osm": "https://www.openstreetmap.org/node/9417697904"
      },
      {
        "name": "Trader Joe's",
        "place": "Winston-Salem",
        "address": "252 South Stratford Road Winston Salem NC",
        "url": "https://locations.traderjoes.com/nc/winston-salem/749/",
        "osm": "https://www.openstreetmap.org/node/2840741024"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Winston-Salem",
        "address": "180 Harvey Street Winston Salem NC",
        "url": "https://www.walmart.com/store/6264-winston-salem-nc",
        "osm": "https://www.openstreetmap.org/node/4957822379"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Winston-Salem",
        "address": "5039 University Parkway Winston Salem NC",
        "url": "https://www.walmart.com/store/6263-winston-salem-nc",
        "osm": "https://www.openstreetmap.org/node/5315596608"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Winston-Salem",
        "address": "4550 Kester Mill Road Winston Salem NC",
        "url": "https://www.walmart.com/store/2472-winston-salem-nc",
        "osm": "https://www.openstreetmap.org/way/286669557"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Winston-Salem",
        "address": "320 East Hanes Mill Road Winston Salem NC",
        "url": "https://www.walmart.com/store/1849-winston-salem-nc",
        "osm": "https://www.openstreetmap.org/way/339830697"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Winston-Salem",
        "address": "3475 Parkway Village Courts Winston-Salem NC",
        "url": "https://www.walmart.com/store/3626-winston-salem-nc",
        "osm": "https://www.openstreetmap.org/way/1021013839"
      },
      {
        "name": "Whole Foods Market",
        "place": "Winston-Salem",
        "address": "41 Miller Street Winston-Salem NC",
        "url": "https://www.wholefoodsmarket.com/stores/winston-salem",
        "osm": "https://www.openstreetmap.org/node/11253946643"
      }
    ],
    "transit": [
      {
        "name": "Winston-Salem Transit Authority (WSTA)",
        "fare": "Vé thường $1,00 · nửa giá $0,50 · vé 30 ngày $30 / $15.",
        "url": "https://www.wstransit.com/fares"
      }
    ],
    "cars": [
      {
        "title": "2023 Jeep Wrangler Sport S 4D 100,000 bumper to bumper warranty",
        "price": 27400.0,
        "priceLabel": "$27,400",
        "location": "King",
        "url": "https://www.craigslist.org/view/d/king-2023-jeep-wrangler-sport-4d-bumper/jQmfvz6hrka29DaT7nrqKK",
        "thumbnail": "https://images.craigslist.org/00Y0Y_2OLs1tk6V5X_0t20CI_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "Classic 65 Mustang Convertible project car.",
        "price": 6000.0,
        "priceLabel": "$6,000",
        "location": "Hamptonville",
        "url": "https://www.craigslist.org/view/d/hamptonville-classic-65-mustang/jwYYxNBA1ueUhcCgQaBmmT",
        "thumbnail": "https://images.craigslist.org/00R0R_3cusHfQMnTD_0CI0pO_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "2017 Chevrolet Traverse. Salvage Title. 270K highway miles - OBO",
        "price": 2500.0,
        "priceLabel": "$2,500",
        "location": "Lexington",
        "url": "https://www.craigslist.org/view/d/lexington-2017-chevrolet-traverse/xB6eENjNSLN38y1bULPKza",
        "thumbnail": "https://images.craigslist.org/00t0t_e50kiqeeLym_0CI0t2_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "2018 accura ilx special edition",
        "price": 11800.0,
        "priceLabel": "$11,800",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-2018-accura-ilx-special/t4JuejXGbKmAC1sQTta6ak",
        "thumbnail": "https://images.craigslist.org/00G0G_3L5Zz7zvy55_0t20CI_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "Honda odyssey lx 2006",
        "price": 3200.0,
        "priceLabel": "$3,200",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-honda-odyssey-lx-2006/sqCWQjvCDRZ2ob1pi5Dzt6",
        "thumbnail": "https://images.craigslist.org/00v0v_3eN1dsOjaNe_0t20CI_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "Volvo S60 T5",
        "price": 6300.0,
        "priceLabel": "$6,300",
        "location": "Kernersville",
        "url": "https://www.craigslist.org/view/d/kernersville-volvo-s60-t5/3bcjfd2cnt65Rv5oYd98ZF",
        "thumbnail": "https://images.craigslist.org/00C0C_b4zLUTLDc9d_1u8176_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "2027 Tesla Cybertruck Dual Motor AWD | 29 Miles.",
        "price": 102900.0,
        "priceLabel": "$102,900",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-2027-tesla-cybertruck/voXzRsj2AkC3wWxpqMtANr",
        "thumbnail": "https://images.craigslist.org/00h0h_9hhwSpWxrW7_0CI0hT_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "2009 Lexus ES350",
        "price": 1950.0,
        "priceLabel": "$1,950",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-2009-lexus-es350/vjzHmBT1tZXzCkr7VRtknR",
        "thumbnail": "https://images.craigslist.org/00y0y_1vLxISul7DK_0CI0t2_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "GREAT XMAS GIFT ORIGINAL OWNER SALE SUPER DEAL AUDI A6L",
        "price": 4900.0,
        "priceLabel": "$4,900",
        "location": "Lewisville",
        "url": "https://www.craigslist.org/view/d/lewisville-great-xmas-gift-original/giyxwKD3hwHKVYc944Nnia",
        "thumbnail": "https://images.craigslist.org/00o0o_gujWUkpjWKR_0lM0t2_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "1988 Ford Ranger Truck",
        "price": 700.0,
        "priceLabel": "$700",
        "location": "Lewisville",
        "url": "https://www.craigslist.org/view/d/lewisville-1988-ford-ranger-truck/ubf5Mq6e6yxEoFCEnWWXyD",
        "thumbnail": "https://images.craigslist.org/00M0M_htfqsPuKXGq_0kE0fu_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "1981 Datsun 720 deisel King Cab",
        "price": 6000.0,
        "priceLabel": "$6,000",
        "location": "Siloam",
        "url": "https://www.craigslist.org/view/d/siloam-1981-datsun-720-deisel-king-cab/3sTPvQ8dSQgdX3tKCfscrP",
        "thumbnail": "https://images.craigslist.org/00P0P_1szi1wRr878_0CI0t2_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      },
      {
        "title": "2000 Chevy 1500 Silv - 5.3 V8",
        "price": 3900.0,
        "priceLabel": "$3,900",
        "location": "Rural Hall",
        "url": "https://www.craigslist.org/view/d/rural-hall-2000-chevy-1500-silv-53-v8/pgRWkCA9QrfdGqAuFe8pVG",
        "thumbnail": "https://images.craigslist.org/00J0J_emwV4gkctEl_0CI0t2_600x450.jpg",
        "site": "winstonsalem",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://winstonsalem.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "winstonsalem"
  },
  "SC:Greenville–Spartanburg": {
    "weather": {
      "station": "USW00003870",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00003870&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.9,
      "summerF": 78.1,
      "autumnF": 61.9,
      "winterF": 44.4,
      "currentF": 28.4,
      "currentText": "Clear",
      "currentStation": "KGSP",
      "currentStationName": "Greenville Spartanburg International Airport",
      "currentUrl": "https://api.weather.gov/stations/KGSP/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "ALDI",
        "place": "Greenville",
        "address": "3034 Wade Hampton Boulevard Greenville SC",
        "url": "https://stores.aldi.us/sc/taylors/3034-wade-hampton-blvd",
        "osm": "https://www.openstreetmap.org/way/340930096"
      },
      {
        "name": "ALDI",
        "place": "Greenville",
        "address": "6149 White Horse Road Greenville SC",
        "url": "https://stores.aldi.us/sc/greenville/6149-white-horse-road",
        "osm": "https://www.openstreetmap.org/way/446328277"
      },
      {
        "name": "ALDI",
        "place": "Greenville",
        "address": "100 Chalmers Road Greenville SC",
        "url": "https://stores.aldi.us/sc/greenville/100-chalmers-road",
        "osm": "https://www.openstreetmap.org/way/528450362"
      },
      {
        "name": "ALDI",
        "place": "Greenville",
        "address": "209 North Main Street Mauldin SC",
        "url": "https://stores.aldi.us/sc/mauldin/209-n-main-street",
        "osm": "https://www.openstreetmap.org/way/571501857"
      },
      {
        "name": "ALDI",
        "place": "Greenville",
        "address": "510 Worley Road Greenville SC",
        "url": "https://stores.aldi.us/sc/greenville/510-worley-road",
        "osm": "https://www.openstreetmap.org/way/601786698"
      },
      {
        "name": "ALDI",
        "place": "Greenville",
        "address": "3340 SC Highway 153 Piedmont SC",
        "url": "https://stores.aldi.us/sc/piedmont/3340-highway-153",
        "osm": "https://www.openstreetmap.org/way/886445361"
      },
      {
        "name": "Asian Market",
        "place": "Greenville",
        "address": "3245 Wade Hampton Boulevard Taylors SC",
        "url": "https://www.openstreetmap.org/node/9905096972",
        "osm": "https://www.openstreetmap.org/node/9905096972"
      },
      {
        "name": "Asian Supermarket",
        "place": "Greenville",
        "address": "30 Orchard Park Drive Greenville SC",
        "url": "https://www.openstreetmap.org/node/3022866732",
        "osm": "https://www.openstreetmap.org/node/3022866732"
      },
      {
        "name": "Compare Foods",
        "place": "Greenville",
        "address": "Greenville",
        "url": "https://www.openstreetmap.org/node/614941429",
        "osm": "https://www.openstreetmap.org/node/614941429"
      },
      {
        "name": "Deal Mart",
        "place": "Greenville",
        "address": "1605 Easley Bridge Road Greenville",
        "url": "https://www.openstreetmap.org/way/575563477",
        "osm": "https://www.openstreetmap.org/way/575563477"
      },
      {
        "name": "Food Lion",
        "place": "Greenville",
        "address": "2111 North Pleasantburg Drive Greenville SC",
        "url": "https://www.openstreetmap.org/node/626125499",
        "osm": "https://www.openstreetmap.org/node/626125499"
      },
      {
        "name": "Food Lion",
        "place": "Greenville",
        "address": "101 Verdae Boulevard Greenville SC",
        "url": "https://www.openstreetmap.org/node/765942673",
        "osm": "https://www.openstreetmap.org/node/765942673"
      },
      {
        "name": "Food Lion",
        "place": "Greenville",
        "address": "15 Farrs Bridge Road Greenville SC",
        "url": "https://www.openstreetmap.org/node/1828174778",
        "osm": "https://www.openstreetmap.org/node/1828174778"
      },
      {
        "name": "Food Lion",
        "place": "Greenville",
        "address": "6 Kmart Plaza Greenville SC",
        "url": "https://www.openstreetmap.org/node/1833743130",
        "osm": "https://www.openstreetmap.org/node/1833743130"
      },
      {
        "name": "Food Lion",
        "place": "Greenville",
        "address": "2460 Hudson Road Greenville SC",
        "url": "https://www.openstreetmap.org/node/2328648035",
        "osm": "https://www.openstreetmap.org/node/2328648035"
      },
      {
        "name": "Harris Teeter",
        "place": "Greenville",
        "address": "1720 Augusta Street Greenville SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/greenville/lewis-plaza/097/00420",
        "osm": "https://www.openstreetmap.org/way/78077877"
      },
      {
        "name": "Harris Teeter",
        "place": "Greenville",
        "address": "100 Wade Hampton Boulevard Greenville SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/greenville/northpointe/097/00357",
        "osm": "https://www.openstreetmap.org/way/809831479"
      },
      {
        "name": "Harris Teeter",
        "place": "Greenville",
        "address": "2145 Old Spartanburg Road Greer SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/greer/hudson-corners-ht/097/00291",
        "osm": "https://www.openstreetmap.org/way/1230306196"
      },
      {
        "name": "Ingles",
        "place": "Greenville",
        "address": "6605 White Horse Road Greenville SC",
        "url": "https://www.openstreetmap.org/node/3413294359",
        "osm": "https://www.openstreetmap.org/node/3413294359"
      },
      {
        "name": "Ingles",
        "place": "Greenville",
        "address": "Greenville",
        "url": "https://www.openstreetmap.org/way/41817457",
        "osm": "https://www.openstreetmap.org/way/41817457"
      },
      {
        "name": "Ingles",
        "place": "Greenville",
        "address": "1500 Poinsett Highway Greenville",
        "url": "https://www.openstreetmap.org/way/49301960",
        "osm": "https://www.openstreetmap.org/way/49301960"
      },
      {
        "name": "Ingles",
        "place": "Greenville",
        "address": "Greenville",
        "url": "https://www.openstreetmap.org/way/200460051",
        "osm": "https://www.openstreetmap.org/way/200460051"
      },
      {
        "name": "La Unica",
        "place": "Greenville",
        "address": "Greenville",
        "url": "https://www.openstreetmap.org/node/6270205228",
        "osm": "https://www.openstreetmap.org/node/6270205228"
      },
      {
        "name": "Lidl",
        "place": "Greenville",
        "address": "2037 Wade Hampton Boulevard Greenville SC",
        "url": "https://www.lidl.com/stores/US01064",
        "osm": "https://www.openstreetmap.org/way/496975959"
      },
      {
        "name": "Panaderia El Sol",
        "place": "Greenville",
        "address": "Greenville",
        "url": "https://www.openstreetmap.org/node/6270205149",
        "osm": "https://www.openstreetmap.org/node/6270205149"
      },
      {
        "name": "Publix",
        "place": "Greenville",
        "address": "400 East McBee Avenue Greenville SC",
        "url": "https://www.publix.com/locations/1148",
        "osm": "https://www.openstreetmap.org/node/571697584"
      },
      {
        "name": "Publix",
        "place": "Greenville",
        "address": "2801 Wade Hampton Boulevard Taylors SC",
        "url": "https://www.publix.com/locations/632",
        "osm": "https://www.openstreetmap.org/node/571721813"
      },
      {
        "name": "Publix",
        "place": "Greenville",
        "address": "5000 Old Buncombe Road Greenville SC",
        "url": "https://www.publix.com/locations/1767",
        "osm": "https://www.openstreetmap.org/node/626033957"
      },
      {
        "name": "Publix",
        "place": "Greenville",
        "address": "235 South Pleasantburg Drive Greenville SC",
        "url": "https://www.publix.com/",
        "osm": "https://www.openstreetmap.org/way/40173162"
      },
      {
        "name": "Publix",
        "place": "Greenville",
        "address": "111 West Butler Road Mauldin SC",
        "url": "https://www.publix.com/locations/1012",
        "osm": "https://www.openstreetmap.org/way/41817471"
      },
      {
        "name": "Publix",
        "place": "Greenville",
        "address": "215 Pelham Road Greenville SC",
        "url": "https://www.publix.com/locations/874",
        "osm": "https://www.openstreetmap.org/way/287508312"
      },
      {
        "name": "Radha Asian Indian Grocers",
        "place": "Greenville",
        "address": "9 Hendrix Drive Greenville SC",
        "url": "https://www.openstreetmap.org/node/528320275",
        "osm": "https://www.openstreetmap.org/node/528320275"
      },
      {
        "name": "Saigon Market",
        "place": "Greenville",
        "address": "Greenville",
        "url": "https://www.openstreetmap.org/node/4909412074",
        "osm": "https://www.openstreetmap.org/node/4909412074"
      },
      {
        "name": "Supermercado Los Arcos #2",
        "place": "Greenville",
        "address": "1 White Horse Road Extension Greenville",
        "url": "https://www.openstreetmap.org/node/13916864701",
        "osm": "https://www.openstreetmap.org/node/13916864701"
      },
      {
        "name": "The Fresh Market",
        "place": "Greenville",
        "address": "27 South Pleasantburg Drive Greenville SC",
        "url": "https://www.thefreshmarket.com/",
        "osm": "https://www.openstreetmap.org/node/848900085"
      },
      {
        "name": "The Fresh Market",
        "place": "Greenville",
        "address": "1601 Woodruff Road Greenville SC",
        "url": "https://www.thefreshmarket.com/",
        "osm": "https://www.openstreetmap.org/node/3688400848"
      },
      {
        "name": "Trader Joe's",
        "place": "Greenville",
        "address": "59 Woodruff Industrial Lane Greenville SC",
        "url": "https://www.traderjoes.com/",
        "osm": "https://www.openstreetmap.org/node/966856845"
      },
      {
        "name": "VGO Market",
        "place": "Greenville",
        "address": "55 Park Woodruff Drive Greenville",
        "url": "https://www.openstreetmap.org/way/56257382",
        "osm": "https://www.openstreetmap.org/way/56257382"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Greenville",
        "address": "2014 Wade Hampton Boulevard Greenville SC",
        "url": "https://www.walmart.com/store/2328-greenville-sc",
        "osm": "https://www.openstreetmap.org/way/334910333"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Greenville",
        "address": "5009 Old Buncombe Road Greenville SC",
        "url": "https://www.walmart.com/store/4452/greenville-sc",
        "osm": "https://www.openstreetmap.org/way/372744448"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greenville",
        "address": "1451 Woodruff Road Greenville SC",
        "url": "https://www.walmart.com/store/640-greenville-sc",
        "osm": "https://www.openstreetmap.org/way/41934648"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greenville",
        "address": "6134 White Horse Road Greenville SC",
        "url": "https://www.walmart.com/store/641-greenville-sc",
        "osm": "https://www.openstreetmap.org/way/48416800"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greenville",
        "address": "3027 Wade Hampton Boulevard Taylors SC",
        "url": "https://www.walmart.com/store/1244-taylors-sc",
        "osm": "https://www.openstreetmap.org/way/304379986"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Greenville",
        "address": "11410 Anderson Road Greenville SC",
        "url": "https://www.walmart.com/store/3192-greenville-sc",
        "osm": "https://www.openstreetmap.org/way/383323673"
      },
      {
        "name": "Whole Foods Market",
        "place": "Greenville",
        "address": "1140 Woodruff Road Greenville SC",
        "url": "https://www.wholefoodsmarket.com/stores/greenville",
        "osm": "https://www.openstreetmap.org/way/37682483"
      },
      {
        "name": "Aldi",
        "place": "Spartanburg",
        "address": "150 East Blackstock Road Spartanburg SC",
        "url": "https://stores.aldi.us/sc/spartanburg/150-e-blackstock-rd-ste-b",
        "osm": "https://www.openstreetmap.org/node/6318541490"
      },
      {
        "name": "Aldi",
        "place": "Spartanburg",
        "address": "1605 East Main Street Spartanburg SC",
        "url": "https://stores.aldi.us/sc/spartanburg/1605-e-main-street",
        "osm": "https://www.openstreetmap.org/way/264247112"
      },
      {
        "name": "Food Lion",
        "place": "Spartanburg",
        "address": "115 Garner Road Spartanburg SC",
        "url": "https://www.openstreetmap.org/way/500505514",
        "osm": "https://www.openstreetmap.org/way/500505514"
      },
      {
        "name": "Food Lion",
        "place": "Spartanburg",
        "address": "2401 Reidville Road Spartanburg SC",
        "url": "https://www.openstreetmap.org/way/567638923",
        "osm": "https://www.openstreetmap.org/way/567638923"
      },
      {
        "name": "Food Lion",
        "place": "Spartanburg",
        "address": "4825 Highway 221 Roebuck SC",
        "url": "https://www.openstreetmap.org/way/687409748",
        "osm": "https://www.openstreetmap.org/way/687409748"
      },
      {
        "name": "Ingles",
        "place": "Spartanburg",
        "address": "8004 Warren H Abernathy Highway Spartanburg SC",
        "url": "https://www.openstreetmap.org/way/199760288",
        "osm": "https://www.openstreetmap.org/way/199760288"
      },
      {
        "name": "Ingles",
        "place": "Spartanburg",
        "address": "8650 Asheville Highway Spartanburg",
        "url": "https://www.openstreetmap.org/way/449196979",
        "osm": "https://www.openstreetmap.org/way/449196979"
      },
      {
        "name": "Ingles",
        "place": "Spartanburg",
        "address": "2000 South Pine Street Spartanburg SC",
        "url": "https://www.ingles-markets.com/",
        "osm": "https://www.openstreetmap.org/way/571433822"
      },
      {
        "name": "Ingles",
        "place": "Spartanburg",
        "address": "2793;2795 East Main Street Spartanburg SC",
        "url": "https://www.openstreetmap.org/way/673674606",
        "osm": "https://www.openstreetmap.org/way/673674606"
      },
      {
        "name": "Ingles",
        "place": "Spartanburg",
        "address": "2120 Boiling Springs Road Boiling Springs SC",
        "url": "https://www.openstreetmap.org/way/675315987",
        "osm": "https://www.openstreetmap.org/way/675315987"
      },
      {
        "name": "Ingles",
        "place": "Spartanburg",
        "address": "2375 Chesnee Highway Spartanburg SC",
        "url": "https://www.openstreetmap.org/way/690012453",
        "osm": "https://www.openstreetmap.org/way/690012453"
      },
      {
        "name": "La Unica Supercenter",
        "place": "Spartanburg",
        "address": "100 North Town Drive Spartanburg SC",
        "url": "https://www.openstreetmap.org/node/6319251052",
        "osm": "https://www.openstreetmap.org/node/6319251052"
      },
      {
        "name": "Lidl",
        "place": "Spartanburg",
        "address": "8180 Warren H Abernathy Highway Spartanburg SC",
        "url": "https://www.lidl.com/stores/US01042",
        "osm": "https://www.openstreetmap.org/way/500693389"
      },
      {
        "name": "Lidl",
        "place": "Spartanburg",
        "address": "2200 East Main Street Spartanburg SC",
        "url": "https://www.openstreetmap.org/way/571076695",
        "osm": "https://www.openstreetmap.org/way/571076695"
      },
      {
        "name": "Publix",
        "place": "Spartanburg",
        "address": "1905 East Main Street Spartanburg SC",
        "url": "https://www.publix.com/locations/687",
        "osm": "https://www.openstreetmap.org/way/264247127"
      },
      {
        "name": "S&A Discount Grocery",
        "place": "Spartanburg",
        "address": "1600 John B White Sr Boulevard Spartanburg SC",
        "url": "https://www.openstreetmap.org/node/6318160366",
        "osm": "https://www.openstreetmap.org/node/6318160366"
      },
      {
        "name": "Sunny's Market",
        "place": "Spartanburg",
        "address": "108 Westview Boulevard Spartanburg SC",
        "url": "https://www.openstreetmap.org/node/9064619516",
        "osm": "https://www.openstreetmap.org/node/9064619516"
      },
      {
        "name": "The Fresh Market",
        "place": "Spartanburg",
        "address": "1200 East Main Street Spartanburg SC",
        "url": "https://www.thefreshmarket.com/",
        "osm": "https://www.openstreetmap.org/way/264247143"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Spartanburg",
        "address": "203 Cedar Springs Road Spartanburg SC",
        "url": "https://www.walmart.com/store/3338-spartanburg-sc",
        "osm": "https://www.openstreetmap.org/node/5315598842"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Spartanburg",
        "address": "141 Dorman Center Drive;Dorman Centre Drive Spartanburg SC",
        "url": "https://www.walmart.com/store/1035-spartanburg-sc",
        "osm": "https://www.openstreetmap.org/way/50276138"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Spartanburg",
        "address": "2151 East Main Street Spartanburg SC",
        "url": "https://www.walmart.com/store/1281-spartanburg-sc",
        "osm": "https://www.openstreetmap.org/way/264401297"
      },
      {
        "name": "Wise Buys Discount Groceries",
        "place": "Spartanburg",
        "address": "Spartanburg",
        "url": "https://www.openstreetmap.org/way/727578152",
        "osm": "https://www.openstreetmap.org/way/727578152"
      }
    ],
    "transit": [
      {
        "name": "Greenlink (Greenville)",
        "fare": "Một chiều $1,50 · người cao tuổi / Medicare / khuyết tật / cựu chiến binh $0,75 · học sinh 6–17 tuổi $1,25 · vé ngày $5 · vé 31 ngày $50.",
        "url": "https://www.greenvillesc.gov/passes-fares"
      },
      {
        "name": "SPARTA (Spartanburg)",
        "fare": "Người lớn $1,25 · học sinh / người cao tuổi / khuyết tật $0,75 · vé 31 ngày $37,50.",
        "url": "https://www.cityofspartanburg.org/304/Fares"
      }
    ],
    "cars": [
      {
        "title": "2008 VW Jetta SE, gas engine, 5 speed manual",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Fairforest",
        "url": "https://www.craigslist.org/view/d/fairforest-2008-vw-jetta-se-gas-engine/4YCMYjEU2NfAbU2JgdZwAu",
        "thumbnail": "https://images.craigslist.org/00T0T_2YH1F5o5PNX_0CI0t2_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "1993 c1500 shorted",
        "price": 6000.0,
        "priceLabel": "$6,000",
        "location": "Spartanburg",
        "url": "https://www.craigslist.org/view/d/spartanburg-1993-c1500-shorted/iWpzxgxPT25zLmdbAmRkyG",
        "thumbnail": "https://images.craigslist.org/00Q0Q_hvmF0LE8XUM_0CI0t2_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan Rogue SV",
        "price": 7495.0,
        "priceLabel": "$7,495",
        "location": "Greer",
        "url": "https://www.craigslist.org/view/d/greer-2018-nissan-rogue-sv/rMYWYDLkj7d3q4Knfi2Bjm",
        "thumbnail": "https://images.craigslist.org/00m0m_65fURAB8UJx_0CI0lM_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2015 Mini Cooper",
        "price": 2800.0,
        "priceLabel": "$2,800",
        "location": "Greer",
        "url": "https://www.craigslist.org/view/d/greer-2015-mini-cooper/3aiDFdhM2kb2tfYN5McX1u",
        "thumbnail": "https://images.craigslist.org/01010_8l1Ms9vqB0Y_0jm0ew_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2018 Chevrolet Silverado 1500 LTZ 4X4 Z71 Crew Cab",
        "price": 16900.0,
        "priceLabel": "$16,900",
        "location": "Inman",
        "url": "https://www.craigslist.org/view/d/inman-2018-chevrolet-silverado-1500-ltz/9kRi3722qLNaJgoUEnb446",
        "thumbnail": "https://images.craigslist.org/00b0b_3yFYid4ztY2_0CI0t2_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2008 Nissan Altima SE Coupe",
        "price": 5300.0,
        "priceLabel": "$5,300",
        "location": "Spartanburg",
        "url": "https://www.craigslist.org/view/d/spartanburg-2008-nissan-altima-se-coupe/sMMAdpzNNm9d4HJ5NvcFpe",
        "thumbnail": "https://images.craigslist.org/00o0o_3Srq5uEkSjU_0jm0ew_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "Used RAM ProMaster Box Truck / Sprinter Van / Mercedes",
        "price": 5000.0,
        "priceLabel": "$5,000",
        "location": "Greenville",
        "url": "https://www.craigslist.org/view/d/greenville-used-ram-promaster-box-truck/xvcm9ePrqrGvhYWv2pJKG1",
        "thumbnail": "https://images.craigslist.org/00303_iLqk55G4wcm_0t20CI_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2011 Mercedes Benz C300 4matic",
        "price": 7000.0,
        "priceLabel": "$7,000",
        "location": "Simpsonville",
        "url": "https://www.craigslist.org/view/d/simpsonville-2011-mercedes-benz-c300/kct5UkfhYNyKTZkeQzSeAz",
        "thumbnail": "https://images.craigslist.org/00000_1UlrxFOvHFL_0AC0CI_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "07 Ford Mustang,Near Perfect Interior,Runs Great,3 Choices of Wheels",
        "price": 4800.0,
        "priceLabel": "$4,800",
        "location": "Greenville",
        "url": "https://www.craigslist.org/view/d/greenville-07-ford-mustangnear-perfect/2zAJ98RY7CRvzRgBscjNsi",
        "thumbnail": "https://images.craigslist.org/00X0X_7zwI7ku9ayZ_0pO0jm_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2015 Kia Sorento LX AWD All Wheel Drive",
        "price": 3800.0,
        "priceLabel": "$3,800",
        "location": "Greer",
        "url": "https://www.craigslist.org/view/d/greer-2015-kia-sorento-lx-awd-all-wheel/4CpQib7mQ1B3jvRjPqXY5c",
        "thumbnail": "https://images.craigslist.org/00Y0Y_14cz3iqqXSQ_0lM0t2_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford Focus",
        "price": 9900.0,
        "priceLabel": "$9,900",
        "location": "Seneca",
        "url": "https://www.craigslist.org/view/d/seneca-2013-ford-focus/uq4BiwYNcsLXNR7RxbLPaQ",
        "thumbnail": "https://images.craigslist.org/00P0P_dBXthH9VVG4_0CI0t2_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      },
      {
        "title": "2015 Nissan Sentra SR for sale",
        "price": 2500.0,
        "priceLabel": "$2,500",
        "location": "Greer",
        "url": "https://www.craigslist.org/view/d/greer-2015-nissan-sentra-sr-for-sale/3eSAgbL1k6xK9ruDU1m5dy",
        "thumbnail": "https://images.craigslist.org/01616_3NgdKjCu0EB_0CI0t2_600x450.jpg",
        "site": "greenville",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://greenville.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "greenville"
  },
  "SC:Rock Hill": {
    "weather": {
      "station": "USW00053871",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00053871&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.5,
      "summerF": 78.2,
      "autumnF": 61.5,
      "winterF": 43.6,
      "currentF": 26.6,
      "currentText": "Clear",
      "currentStation": "KUZA",
      "currentStationName": "Rock Hill, Rock Hill - York County Airport",
      "currentUrl": "https://api.weather.gov/stations/KUZA/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "ALDI",
        "place": "Rock Hill",
        "address": "4952 Old York Road Rock Hill SC",
        "url": "https://stores.aldi.us/sc/rock-hill/4952-old-york-rd",
        "osm": "https://www.openstreetmap.org/node/8716493108"
      },
      {
        "name": "Aldi",
        "place": "Rock Hill",
        "address": "1182 North Anderson Road Rock Hill SC",
        "url": "https://stores.aldi.us/sc/rock-hill/1182-north-anderson-road",
        "osm": "https://www.openstreetmap.org/way/185026872"
      },
      {
        "name": "Earthfare",
        "place": "Rock Hill",
        "address": "Rock Hill",
        "url": "https://www.openstreetmap.org/node/2315888131",
        "osm": "https://www.openstreetmap.org/node/2315888131"
      },
      {
        "name": "Food Lion",
        "place": "Rock Hill",
        "address": "Rock Hill",
        "url": "https://www.openstreetmap.org/node/2591071571",
        "osm": "https://www.openstreetmap.org/node/2591071571"
      },
      {
        "name": "Food Lion",
        "place": "Rock Hill",
        "address": "Rock Hill",
        "url": "https://www.openstreetmap.org/node/11664017709",
        "osm": "https://www.openstreetmap.org/node/11664017709"
      },
      {
        "name": "Food Lion",
        "place": "Rock Hill",
        "address": "Rock Hill",
        "url": "https://www.openstreetmap.org/way/120904745",
        "osm": "https://www.openstreetmap.org/way/120904745"
      },
      {
        "name": "Food Lion",
        "place": "Rock Hill",
        "address": "2260 Cross Pointe Drive Rock Hill SC",
        "url": "https://www.openstreetmap.org/way/250017843",
        "osm": "https://www.openstreetmap.org/way/250017843"
      },
      {
        "name": "Food Lion",
        "place": "Rock Hill",
        "address": "1260 East Main Street Rock Hill SC",
        "url": "https://www.openstreetmap.org/way/928858406",
        "osm": "https://www.openstreetmap.org/way/928858406"
      },
      {
        "name": "Harris Teeter",
        "place": "Rock Hill",
        "address": "2750 Celanese Road Rock Hill SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/rock-hill/northwoods-square/097/00149",
        "osm": "https://www.openstreetmap.org/way/120626193"
      },
      {
        "name": "Lidl",
        "place": "Rock Hill",
        "address": "1620 Harpers Ferry Road Rock Hill SC",
        "url": "https://www.openstreetmap.org/way/612815252",
        "osm": "https://www.openstreetmap.org/way/612815252"
      },
      {
        "name": "Publix",
        "place": "Rock Hill",
        "address": "1735 Heckle Boulevard Rock Hill SC",
        "url": "https://www.publix.com/locations/1482",
        "osm": "https://www.openstreetmap.org/node/11578840171"
      },
      {
        "name": "Publix",
        "place": "Rock Hill",
        "address": "2186 Cherry Road Rock Hill SC",
        "url": "https://www.publix.com/locations/1485",
        "osm": "https://www.openstreetmap.org/way/120905517"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Rock Hill",
        "address": "1225 North Cherry Road Rock Hill SC",
        "url": "https://www.walmart.com/store/6962-rock-hill-sc",
        "osm": "https://www.openstreetmap.org/way/258829646"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Rock Hill",
        "address": "4875 Old York Road Rock Hill SC",
        "url": "https://www.walmart.com/store/4593-rock-hill-sc",
        "osm": "https://www.openstreetmap.org/way/220377723"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Rock Hill",
        "address": "2377 Dave Lyle Boulevard Rock Hill SC",
        "url": "https://www.walmart.com/store/585-rock-hill-sc",
        "osm": "https://www.openstreetmap.org/way/250017840"
      }
    ],
    "transit": [
      {
        "name": "York County Access",
        "fare": "Essential Service và Ride-to-Work $2,50 mỗi chiều. My Ride Rock Hill đã kết thúc ngày 22/5/2026.",
        "url": "https://www.yorkcountysc.gov/697/Transportation"
      }
    ],
    "cars": [
      {
        "title": "2021 F-350 Lariat 4x4 6.7 Power Stroke Diesel, 95k mi, rebuilt title",
        "price": 39500.0,
        "priceLabel": "$39,500",
        "location": "Matthews",
        "url": "https://www.craigslist.org/view/d/matthews-2021-350-lariat-4x4-67-power/x1VixeufLVBexZkStwBB93",
        "thumbnail": "https://images.craigslist.org/00w0w_cFbPIGeKsM6_0hw0nm_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2011 Toyota Tundra SR5 CrewMax 4x4",
        "price": 12500.0,
        "priceLabel": "$12,500",
        "location": "Matthews",
        "url": "https://www.craigslist.org/view/d/matthews-2011-toyota-tundra-sr5-crewmax/saZ9F8khWyuDeB3ivgYwWN",
        "thumbnail": "https://images.craigslist.org/00303_byXx8tsvVgO_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2006 Toyota Camry",
        "price": 1000.0,
        "priceLabel": "$1,000",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2006-toyota-camry/uJH8chP9F2M7Z9ZUjtJg4U",
        "thumbnail": "https://images.craigslist.org/00r0r_4A025lj6sbC_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2012 Honda pilot 2 wd",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Bessemer City",
        "url": "https://www.craigslist.org/view/d/bessemer-city-2012-honda-pilot-wd/6GRJgStVw7eE2uohFKRdTj",
        "thumbnail": "https://images.craigslist.org/00F0F_eQ7s9CIHI1x_0t20CI_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2006 Dodge Ram 1500 SLT Quad Cab | 5.7L HEMI | 149k Miles",
        "price": 6200.0,
        "priceLabel": "$6,200",
        "location": "Kannapolis",
        "url": "https://www.craigslist.org/view/d/kannapolis-2006-dodge-ram-1500-slt-quad/9odYySQYZe3pBeNEGgRHRp",
        "thumbnail": "https://images.craigslist.org/00D0D_7lqrA75XVlG_0t20CI_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2022 Hummer MEV HXT Resort Vehicle",
        "price": 29900.0,
        "priceLabel": "$29,900",
        "location": "Mooresville",
        "url": "https://www.craigslist.org/view/d/mooresville-2022-hummer-mev-hxt-resort/wdPcggwixZAWRvgDjxZL4s",
        "thumbnail": "https://images.craigslist.org/00e0e_aeTA3bStmRt_0i90dh_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2001ford taurus lx 3.0l 44xxxkm",
        "price": 5900.0,
        "priceLabel": "$5,900",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2001ford-taurus-lx-30l-44xxxkm/nQNbUsENwZdZzFegR11rbD",
        "thumbnail": "https://images.craigslist.org/00000_hDntc2VcJ2W_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford focus52km",
        "price": 7950.0,
        "priceLabel": "$7,950",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2014-ford-focus52km/imfmkiZjuSNntte1bzuoaF",
        "thumbnail": "https://images.craigslist.org/00P0P_2oXgx7GvThW_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2008 Ford Shelby GT 500",
        "price": 39900.0,
        "priceLabel": "$39,900",
        "location": "Winston Salem",
        "url": "https://www.craigslist.org/view/d/winston-salem-2008-ford-shelby-gt-500/83rrBdQFTtTFHnmg4VQkxK",
        "thumbnail": "https://images.craigslist.org/00i0i_2QN54Vlh2zB_0CI0hD_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "06 Toyota 4Runner Limited Full time 4wd v8 w/Navi",
        "price": 14900.0,
        "priceLabel": "$14,900",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-06-toyota-4runner-limited/hDCiBRruRGJv5zLr2kXCSt",
        "thumbnail": "https://images.craigslist.org/00909_548PbwEyRSk_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2004 Toyota Tundra Double Cab SR5 4WD No rust No issues Clean Title",
        "price": 15300.0,
        "priceLabel": "$15,300",
        "location": "Charlotte",
        "url": "https://www.craigslist.org/view/d/charlotte-2004-toyota-tundra-double-cab/bcj17D6pHsFcV3u1h7sS5C",
        "thumbnail": "https://images.craigslist.org/00S0S_gCtpLolTVWD_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2007 Toyota Tacoma",
        "price": 9800.0,
        "priceLabel": "$9,800",
        "location": "Waxhaw",
        "url": "https://www.craigslist.org/view/d/waxhaw-2007-toyota-tacoma/ifzk2A9LH1QZcsc9ZUSi5A",
        "thumbnail": "https://images.craigslist.org/00e0e_eebEoBHXdF4_0hS0aY_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://charlotte.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "charlotte"
  },
  "SC:Columbia": {
    "weather": {
      "station": "USW00013883",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013883&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 64.1,
      "summerF": 80.8,
      "autumnF": 64.7,
      "winterF": 47.5,
      "currentF": 28.4,
      "currentText": "Clear",
      "currentStation": "KCUB",
      "currentStationName": "Columbia - Jim Hamilton L.B. Owens Airport",
      "currentUrl": "https://api.weather.gov/stations/KCUB/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "ALDI",
        "place": "Columbia",
        "address": "7610 Garners Ferry Road Columbia SC",
        "url": "https://stores.aldi.us/sc/columbia/7610-garners-ferry-road-s",
        "osm": "https://www.openstreetmap.org/way/554636999"
      },
      {
        "name": "Aldi",
        "place": "Columbia",
        "address": "2930 Augusta Road West Columbia SC",
        "url": "https://stores.aldi.us/sc/west-columbia/2930-augusta-road",
        "osm": "https://www.openstreetmap.org/way/560352252"
      },
      {
        "name": "Asian Grocery Store",
        "place": "Columbia",
        "address": "1943-A Decker Boulevard Columbia",
        "url": "https://www.openstreetmap.org/node/11983737269",
        "osm": "https://www.openstreetmap.org/node/11983737269"
      },
      {
        "name": "Asian Market",
        "place": "Columbia",
        "address": "1221 Bakersfield Road Columbia SC",
        "url": "https://www.openstreetmap.org/node/5368425304",
        "osm": "https://www.openstreetmap.org/node/5368425304"
      },
      {
        "name": "El Mariachi",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/way/550327869",
        "osm": "https://www.openstreetmap.org/way/550327869"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/2990103964",
        "osm": "https://www.openstreetmap.org/node/2990103964"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/3103019755",
        "osm": "https://www.openstreetmap.org/node/3103019755"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/3155486188",
        "osm": "https://www.openstreetmap.org/node/3155486188"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/5333947616",
        "osm": "https://www.openstreetmap.org/node/5333947616"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/5365737413",
        "osm": "https://www.openstreetmap.org/node/5365737413"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "807 Knox Abbott Dr Columbia",
        "url": "https://stores.foodlion.com/sc/cayce/300-knox-abbott-dr.?y_source=1_MjI1NjA4MTQtNzE1LWxvY2F0aW9uLndlYnNpdGU=",
        "osm": "https://www.openstreetmap.org/node/14288058152"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/way/260563913",
        "osm": "https://www.openstreetmap.org/way/260563913"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/way/263908898",
        "osm": "https://www.openstreetmap.org/way/263908898"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "4464 Devine Street Columbia SC",
        "url": "https://stores.foodlion.com/sc/columbia/4464-devine-st.",
        "osm": "https://www.openstreetmap.org/way/529473296"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "2312 Decker Boulevard Columbia SC",
        "url": "https://stores.foodlion.com/sc/columbia/2312-decker-blvd.",
        "osm": "https://www.openstreetmap.org/way/530335606"
      },
      {
        "name": "Food Lion",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/way/1137899538",
        "osm": "https://www.openstreetmap.org/way/1137899538"
      },
      {
        "name": "Garner's Natural Life",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/3792579143",
        "osm": "https://www.openstreetmap.org/node/3792579143"
      },
      {
        "name": "Halal International",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/5287321277",
        "osm": "https://www.openstreetmap.org/node/5287321277"
      },
      {
        "name": "Harvest Foods",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/5287244138",
        "osm": "https://www.openstreetmap.org/node/5287244138"
      },
      {
        "name": "KJ's Market IGA - Barnyard",
        "place": "Columbia",
        "address": "4360 Augusta Road Lexington SC",
        "url": "https://www.kjsmarket.com/stores/kjs-market-iga-barnyard-44",
        "osm": "https://www.openstreetmap.org/node/8958105117"
      },
      {
        "name": "KJ's Market IGA - St. Andrews Rd",
        "place": "Columbia",
        "address": "543 Saint Andrews Road Columbia SC",
        "url": "https://www.kjsmarket.com/stores/kjs-market-iga-36-st-andrews-rd",
        "osm": "https://www.openstreetmap.org/way/543154706"
      },
      {
        "name": "KJ's Market IGA - West Columbia",
        "place": "Columbia",
        "address": "2349 Augusta Road West Columbia SC",
        "url": "https://www.kjsmarket.com/stores/kjs-market-iga-west-columbia",
        "osm": "https://www.openstreetmap.org/node/5405130609"
      },
      {
        "name": "Kraft Foods",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/5335486133",
        "osm": "https://www.openstreetmap.org/node/5335486133"
      },
      {
        "name": "Krishna Grocery",
        "place": "Columbia",
        "address": "1950 Bush River Road Columbia SC",
        "url": "https://www.openstreetmap.org/node/11998092941",
        "osm": "https://www.openstreetmap.org/node/11998092941"
      },
      {
        "name": "Kroger",
        "place": "Columbia",
        "address": "3403 Forest Drive Columbia SC",
        "url": "https://www.kroger.com/stores/grocery/sc/columbia/forest-acres/011/00012",
        "osm": "https://www.openstreetmap.org/way/294237704"
      },
      {
        "name": "Lowes Foods",
        "place": "Columbia",
        "address": "4711 Forest Drive Columbia SC",
        "url": "https://www.openstreetmap.org/node/3787771479",
        "osm": "https://www.openstreetmap.org/node/3787771479"
      },
      {
        "name": "Mercado Acapulco",
        "place": "Columbia",
        "address": "103 North 12th Street West Columbia SC",
        "url": "https://www.openstreetmap.org/way/571078270",
        "osm": "https://www.openstreetmap.org/way/571078270"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Columbia",
        "address": "6325 North Main Street Columbia SC",
        "url": "https://www.openstreetmap.org/node/5333947374",
        "osm": "https://www.openstreetmap.org/node/5333947374"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Columbia",
        "address": "3818 116 W Lake Drive Lexington SC",
        "url": "https://www.openstreetmap.org/way/555831273",
        "osm": "https://www.openstreetmap.org/way/555831273"
      },
      {
        "name": "Publix",
        "place": "Columbia",
        "address": "4840 Forest Drive Columbia SC",
        "url": "https://www.publix.com/",
        "osm": "https://www.openstreetmap.org/node/2596216196"
      },
      {
        "name": "Publix",
        "place": "Columbia",
        "address": "2800 Rosewood Drive Columbia SC",
        "url": "https://www.publix.com/locations/67",
        "osm": "https://www.openstreetmap.org/node/5371313421"
      },
      {
        "name": "Publix",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/14265153877",
        "osm": "https://www.openstreetmap.org/node/14265153877"
      },
      {
        "name": "Rosewood Market",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/14265154014",
        "osm": "https://www.openstreetmap.org/node/14265154014"
      },
      {
        "name": "Saibaba Wholesale",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/node/5274957261",
        "osm": "https://www.openstreetmap.org/node/5274957261"
      },
      {
        "name": "Supermercado El Mariachi",
        "place": "Columbia",
        "address": "1735 Decker Boulevard Columbia SC",
        "url": "https://www.openstreetmap.org/node/6860425945",
        "osm": "https://www.openstreetmap.org/node/6860425945"
      },
      {
        "name": "Sylvan Food Systems",
        "place": "Columbia",
        "address": "1245 Boston Avenue West Columbia SC",
        "url": "https://www.openstreetmap.org/way/544674959",
        "osm": "https://www.openstreetmap.org/way/544674959"
      },
      {
        "name": "The Fresh Market",
        "place": "Columbia",
        "address": "4840 Forest Drive Columbia SC",
        "url": "https://www.openstreetmap.org/node/3792579145",
        "osm": "https://www.openstreetmap.org/node/3792579145"
      },
      {
        "name": "The Gourmet Shop",
        "place": "Columbia",
        "address": "724 Saluda Avenue Columbia SC",
        "url": "https://www.openstreetmap.org/node/14265153855",
        "osm": "https://www.openstreetmap.org/node/14265153855"
      },
      {
        "name": "Trader Joe's",
        "place": "Columbia",
        "address": "4516 Forest Drive Columbia SC",
        "url": "https://locations.traderjoes.com/sc/columbia/753/",
        "osm": "https://www.openstreetmap.org/way/260565380"
      },
      {
        "name": "Uncle Willie's Grocery Store",
        "place": "Columbia",
        "address": "3315 Main St Columbia",
        "url": "https://www.openstreetmap.org/node/11053277129",
        "osm": "https://www.openstreetmap.org/node/11053277129"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Columbia",
        "address": "1355 Knox Abbott Drive Cayce SC",
        "url": "https://www.walmart.com/store/5378-cayce-sc",
        "osm": "https://www.openstreetmap.org/node/5315597605"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Columbia",
        "address": "Columbia",
        "url": "https://www.openstreetmap.org/way/659237309",
        "osm": "https://www.openstreetmap.org/way/659237309"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Columbia",
        "address": "5420 Forest Drive Columbia SC",
        "url": "https://www.walmart.com/store/2214-columbia-sc",
        "osm": "https://www.openstreetmap.org/way/260555409"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Columbia",
        "address": "7520 Garners Ferry Road Columbia SC",
        "url": "https://www.walmart.com/store/1286-columbia-sc",
        "osm": "https://www.openstreetmap.org/way/260563911"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Columbia",
        "address": "2401 Augusta Road West Columbia SC",
        "url": "https://www.walmart.com/store/1183-west-columbia-sc",
        "osm": "https://www.openstreetmap.org/way/544224892"
      },
      {
        "name": "Whole Foods Market",
        "place": "Columbia",
        "address": "702 Cross Hill Road Columbia SC",
        "url": "https://www.wholefoodsmarket.com/stores/columbia",
        "osm": "https://www.openstreetmap.org/way/260565215"
      }
    ],
    "transit": [
      {
        "name": "The COMET",
        "fare": "Một chiều $2,00 · giảm giá $1,00 · vé cả ngày $4 · vé 31 ngày $40.",
        "url": "https://catchthecometsc.gov/passes-fares/"
      }
    ],
    "cars": [
      {
        "title": "2008 Honda Odyssey Touring",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Cayce",
        "url": "https://www.craigslist.org/view/d/cayce-2008-honda-odyssey-touring/tsHmaYRiBnXP1X5rpe95r4",
        "thumbnail": "https://images.craigslist.org/00u0u_aVi3XLHHHcE_0ak07K_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "Chevy Traverse LT - Drives good, 3rd Row, Ready for road",
        "price": 2975.0,
        "priceLabel": "$2,975",
        "location": "Columbia",
        "url": "https://www.craigslist.org/view/d/columbia-chevy-traverse-lt-drives-good/pMM3e8337uxFYokUL6u9uj",
        "thumbnail": "https://images.craigslist.org/00F0F_cCwGPadov6E_0TJ0Bn_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2016 Ford explorer",
        "price": 5750.0,
        "priceLabel": "$5,750",
        "location": "Columbia",
        "url": "https://www.craigslist.org/view/d/columbia-2016-ford-explorer/92n3h1daatFjuYhYasRMKf",
        "thumbnail": "https://images.craigslist.org/01515_5A43X0RIVie_0CI0t2_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "Car for sale",
        "price": 4000.0,
        "priceLabel": "$4,000",
        "location": "Columbia",
        "url": "https://www.craigslist.org/view/d/columbia-car-for-sale/gdQpeWDFfmDwvcVL25m5wL",
        "thumbnail": "https://images.craigslist.org/00101_7aVxj3n2pd9_0t20CI_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "Car for sale",
        "price": 4500.0,
        "priceLabel": "$4,500",
        "location": "Columbia",
        "url": "https://www.craigslist.org/view/d/columbia-car-for-sale/maiurqKRkT49ny129CiqU7",
        "thumbnail": "https://images.craigslist.org/00b0b_43Lv3MUsUNb_0t20CI_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2005 Chevy Impala",
        "price": 1000.0,
        "priceLabel": "$1,000",
        "location": "Orangeburg",
        "url": "https://www.craigslist.org/view/d/orangeburg-2005-chevy-impala/uH3nrPg1kUsKtEKo8TZz8E",
        "thumbnail": "https://images.craigslist.org/00909_h54foEsKA0k_0CI0t2_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2005 Mercedes-Benz CLK 500",
        "price": 2000.0,
        "priceLabel": "$2,000",
        "location": "Columbia",
        "url": "https://www.craigslist.org/view/d/columbia-2005-mercedes-benz-clk-500/5UJC5bRK8dfJucijCeaFDH",
        "thumbnail": "https://images.craigslist.org/00A0A_fBlYGUJBEap_0fC0hk_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "1985 PORSCHE 928S",
        "price": 16900.0,
        "priceLabel": "$16,900",
        "location": "Manning",
        "url": "https://www.craigslist.org/view/d/manning-1985-porsche-928s/f5fAYXqCDdnqBA3ZgAioNQ",
        "thumbnail": "https://images.craigslist.org/00K0K_hH0ian40oNX_0CI0t2_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2005 Mercedes 500 SL",
        "price": 4900.0,
        "priceLabel": "$4,900",
        "location": "Lexington",
        "url": "https://www.craigslist.org/view/d/lexington-2005-mercedes-500-sl/qouPfpkLaBy8tmh9BQ5tPL",
        "thumbnail": "https://images.craigslist.org/00101_lQ9Oyx4A1jf_0CI0t2_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2015 GMC Terrain SLE $6000 OBO",
        "price": 6000.0,
        "priceLabel": "$6,000",
        "location": "Sumter",
        "url": "https://www.craigslist.org/view/d/sumter-2015-gmc-terrain-sle-6000-obo/tuBz6ak79JdMhAVGKV5hGh",
        "thumbnail": "https://images.craigslist.org/00n0n_gIHO9x8uYoj_08b0aT_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2018 Dodge Grand Caravan SE",
        "price": 9900.0,
        "priceLabel": "$9,900",
        "location": "State Park",
        "url": "https://www.craigslist.org/view/d/state-park-2018-dodge-grand-caravan-se/fVpsUSjgDupDotKDUTvcMc",
        "thumbnail": "https://images.craigslist.org/00y0y_6VKpmoJqNvD_0CI0t2_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      },
      {
        "title": "2015 Kia Optima,cold AC,exc.Family,Commuter or Student Vehicle!!!!",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Columbia",
        "url": "https://www.craigslist.org/view/d/columbia-2015-kia-optimacold/e6h9PCKzFPk4Vpdz6htv1S",
        "thumbnail": "https://images.craigslist.org/00G0G_3Od4hgL4kMA_0CI0t2_600x450.jpg",
        "site": "columbia",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://columbia.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "columbia"
  },
  "SC:Charleston": {
    "weather": {
      "station": "USW00013880",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013880&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 65.9,
      "summerF": 81.1,
      "autumnF": 67.7,
      "winterF": 51.5,
      "currentF": 30.2,
      "currentText": "",
      "currentStation": "KJZI",
      "currentStationName": "Charleston Executive Airport",
      "currentUrl": "https://api.weather.gov/stations/KJZI/observations/latest",
      "currentTime": "2026-12-26T06:55:00+00:00"
    },
    "groceries": [
      {
        "name": "Aldi",
        "place": "Charleston",
        "address": "613 Johnnie Dodds Boulevard Mount Pleasant SC",
        "url": "https://stores.aldi.us/sc/mount-pleasant/613-johnnie-dodds-blvd",
        "osm": "https://www.openstreetmap.org/node/2043665371"
      },
      {
        "name": "Earth Fare",
        "place": "Charleston",
        "address": "74 Folly Road Boulevard Charleston SC",
        "url": "https://www.openstreetmap.org/node/9426140112",
        "osm": "https://www.openstreetmap.org/node/9426140112"
      },
      {
        "name": "El Molino Supermarket",
        "place": "Charleston",
        "address": "1610 Sam Rittenberg Boulevard Charleston SC",
        "url": "https://www.openstreetmap.org/node/2528757975",
        "osm": "https://www.openstreetmap.org/node/2528757975"
      },
      {
        "name": "Food For the Southern Soul",
        "place": "Charleston",
        "address": "Charleston",
        "url": "https://www.openstreetmap.org/way/1391907892",
        "osm": "https://www.openstreetmap.org/way/1391907892"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "Charleston",
        "url": "https://www.openstreetmap.org/node/3050726040",
        "osm": "https://www.openstreetmap.org/node/3050726040"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "2770 Maybank Highway Johns Island SC",
        "url": "https://www.openstreetmap.org/node/4940710920",
        "osm": "https://www.openstreetmap.org/node/4940710920"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "1291 Folly Road Charleston SC",
        "url": "https://www.openstreetmap.org/node/9426116257",
        "osm": "https://www.openstreetmap.org/node/9426116257"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "2144 Savannah Highway Charleston SC",
        "url": "https://www.openstreetmap.org/node/9426159954",
        "osm": "https://www.openstreetmap.org/node/9426159954"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "4400 Dorchester Road North Charleston SC",
        "url": "https://www.openstreetmap.org/node/9426307602",
        "osm": "https://www.openstreetmap.org/node/9426307602"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "1015 King Street Charleston SC",
        "url": "https://stores.foodlion.com/sc/charleston/1015-king-street",
        "osm": "https://www.openstreetmap.org/way/123121677"
      },
      {
        "name": "Food Lion",
        "place": "Charleston",
        "address": "Charleston",
        "url": "https://www.openstreetmap.org/way/1392127263",
        "osm": "https://www.openstreetmap.org/way/1392127263"
      },
      {
        "name": "Get Carried Away Southern Market",
        "place": "Charleston",
        "address": "644 Coleman Boulevard Mount Pleasant SC",
        "url": "https://getcarriedaway.com/",
        "osm": "https://www.openstreetmap.org/way/1473407944"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "920 Houston Northcutt Boulevard Mount Pleasant SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/mt-pleasant/village-pointe/097/00019",
        "osm": "https://www.openstreetmap.org/node/1131886181"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "1220 Ben Sawyer Boulevard Mount Pleasant SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/mount-pleasant/sea-island-shopping-center/097/00457",
        "osm": "https://www.openstreetmap.org/node/1987841449"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "620 Long Point Road Mount Pleasant SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/mount-pleasant/belle-hall/097/00087",
        "osm": "https://www.openstreetmap.org/node/1988203164"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "975 Savannah Highway Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/st-andrews/097/00365",
        "osm": "https://www.openstreetmap.org/node/2588094729"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "1739 Maybank Highway Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/james-island-center/097/00455",
        "osm": "https://www.openstreetmap.org/node/3051135466"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "1812 Sam Rittenberg Boulevard Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/westwood-plaza/097/00410",
        "osm": "https://www.openstreetmap.org/node/5972391193"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "1985 Folly Road Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/folly-beach/097/00453",
        "osm": "https://www.openstreetmap.org/node/8319890647"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "1005 Harbor View Road Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/harbor-view/097/00456",
        "osm": "https://www.openstreetmap.org/node/10101361290"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "290 East Bay Street Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/east-bay-trading-station/097/00277",
        "osm": "https://www.openstreetmap.org/way/167029950"
      },
      {
        "name": "Harris Teeter",
        "place": "Charleston",
        "address": "675 Folly Road Charleston SC",
        "url": "https://www.harristeeter.com/stores/grocery/sc/charleston/james-island-oak-point/097/00028",
        "osm": "https://www.openstreetmap.org/way/1159284077"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Charleston",
        "address": "630 Skylark Drive Charleston SC",
        "url": "https://www.openstreetmap.org/node/4108930507",
        "osm": "https://www.openstreetmap.org/node/4108930507"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "1000 Johnnie Dodds Boulevard Mount Pleasant SC",
        "url": "https://www.publix.com/locations/449",
        "osm": "https://www.openstreetmap.org/node/1987815489"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "520 Folly Road Charleston SC",
        "url": "https://www.publix.com/locations/633",
        "osm": "https://www.openstreetmap.org/node/3051120791"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "10 WestEdge Street Charleston SC",
        "url": "https://www.publix.com/locations/1599-10-westedge",
        "osm": "https://www.openstreetmap.org/node/9780614472"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "Charleston",
        "url": "https://www.openstreetmap.org/node/13700203987",
        "osm": "https://www.openstreetmap.org/node/13700203987"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "1401 Sam Rittenberg Boulevard Charleston SC",
        "url": "https://www.publix.com/locations/472",
        "osm": "https://www.openstreetmap.org/way/245740800"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "1411 Folly Road Charleston SC",
        "url": "https://www.publix.com/locations/1645",
        "osm": "https://www.openstreetmap.org/way/1163106105"
      },
      {
        "name": "Publix",
        "place": "Charleston",
        "address": "1435 Ben Sawyer Boulevard Mount Pleasant SC",
        "url": "https://www.publix.com/locations/1055",
        "osm": "https://www.openstreetmap.org/way/1464138493"
      },
      {
        "name": "Southern Season",
        "place": "Charleston",
        "address": "Charleston",
        "url": "https://www.openstreetmap.org/node/2702104901",
        "osm": "https://www.openstreetmap.org/node/2702104901"
      },
      {
        "name": "Target",
        "place": "Charleston",
        "address": "1300 Long Grove Drive Mount Pleasant SC",
        "url": "https://www.target.com/sl/mt-pleasant/1529",
        "osm": "https://www.openstreetmap.org/node/1987851241"
      },
      {
        "name": "The Fresh Market",
        "place": "Charleston",
        "address": "1118 Bowman Road Mount Pleasant SC",
        "url": "https://stores.thefreshmarket.com/sc/mount-pleasant/260",
        "osm": "https://www.openstreetmap.org/node/13448692024"
      },
      {
        "name": "Trader Joe's",
        "place": "Charleston",
        "address": "Charleston",
        "url": "https://locations.traderjoes.com/sc/mt-pleasant/812/",
        "osm": "https://www.openstreetmap.org/node/12291982576"
      },
      {
        "name": "Trader Joe's",
        "place": "Charleston",
        "address": "401 Johnnie Dodds Boulevard Mt Pleasant SC",
        "url": "https://locations.traderjoes.com/sc/mt.-pleasant/752/",
        "osm": "https://www.openstreetmap.org/way/188282435"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charleston",
        "address": "1481 North Highway 17 Mount Pleasant SC",
        "url": "https://www.walmart.com/store/632-mount-pleasant-sc",
        "osm": "https://www.openstreetmap.org/way/188249530"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Charleston",
        "address": "1231 Folly Road Charleston SC",
        "url": "https://www.walmart.com/store/2348-charleston-sc",
        "osm": "https://www.openstreetmap.org/way/1041192760"
      },
      {
        "name": "Whole Foods Market",
        "place": "Charleston",
        "address": "923 Houston Northcutt Boulevard Mount Pleasant SC",
        "url": "https://www.wholefoodsmarket.com/stores/charleston",
        "osm": "https://www.openstreetmap.org/node/1784334526"
      },
      {
        "name": "Whole Foods Market",
        "place": "Charleston",
        "address": "1125 Savannah Highway Charleston SC",
        "url": "https://www.wholefoodsmarket.com/stores/westashley",
        "osm": "https://www.openstreetmap.org/node/9426161206"
      }
    ],
    "transit": [
      {
        "name": "CARTA",
        "fare": "Tuyến cố định $2,00 · express $3,50 · người từ 55 tuổi $1 · khuyết tật $0,75 · chuyển tuyến miễn phí trong 2 giờ.",
        "url": "https://ridecarta.com/fares-passes/"
      }
    ],
    "cars": [
      {
        "title": "Volkswagen Tiguan",
        "price": 7300.0,
        "priceLabel": "$7,300",
        "location": "North Charleston",
        "url": "https://www.craigslist.org/view/d/north-charleston-volkswagen-tiguan/dVEpgsb5Pk4i6vLHV38d44",
        "thumbnail": "https://images.craigslist.org/00T0T_it5HSCSFS2_0lM0t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "1999 Jeep Cherokee XJ 4x4",
        "price": 3800.0,
        "priceLabel": "$3,800",
        "location": "Charleston",
        "url": "https://www.craigslist.org/view/d/charleston-1999-jeep-cherokee-xj-4x4/k6LbWewtz1CNXcum1CA78J",
        "thumbnail": "https://images.craigslist.org/00E0E_iWPZrl9OBhu_0Cz0t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "1957 pink Thunderbird 312 automatic AC runs great",
        "price": 29000.0,
        "priceLabel": "$29,000",
        "location": "Goose Creek",
        "url": "https://www.craigslist.org/view/d/goose-creek-1957-pink-thunderbird-312/ihyEoAvhjBShMPUcexe5zh",
        "thumbnail": "https://images.craigslist.org/00s0s_JQ3rjpOuhk_0lM0t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2007  Toyota Solara Convertible   23,000 miles.",
        "price": 17950.0,
        "priceLabel": "$17,950",
        "location": "Winter Park",
        "url": "https://www.craigslist.org/view/d/winter-park-2007-toyota-solara/ip9cHu9qGEL7MGQz37dpQx",
        "thumbnail": "https://images.craigslist.org/00404_2QFAgAYkeuq_0CI0mP_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2012 Subaru Outback. 2.5L. 163k. Clean title.",
        "price": 4200.0,
        "priceLabel": "$4,200",
        "location": "Summerville",
        "url": "https://www.craigslist.org/view/d/summerville-2012-subaru-outback-25l/jiVPttmdWdaqyaAPUbqRyh",
        "thumbnail": "https://images.craigslist.org/00L0L_gCejlR8cQed_0vg0t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2006 Ford F250 6.0 Turbo Diesel",
        "price": 12500.0,
        "priceLabel": "$12,500",
        "location": "Charleston",
        "url": "https://www.craigslist.org/view/d/charleston-2006-ford-turbo-diesel/caW2YMZq3UfhfmZy49YKHW",
        "thumbnail": "https://images.craigslist.org/00606_6aHHieIiLW1_0t20CI_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "08 altima 2.5s",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Moncks Corner",
        "url": "https://www.craigslist.org/view/d/moncks-corner-08-altima-25s/cuondYzo9LaQUgqgTy7kym",
        "thumbnail": "https://images.craigslist.org/00i0i_duWm5acXY7P_0CI0hS_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "Toyota Corolla",
        "price": 12400.0,
        "priceLabel": "$12,400",
        "location": "Charleston",
        "url": "https://www.craigslist.org/view/d/charleston-toyota-corolla/vWfTDmCu1Dm6qwyqbo71Ci",
        "thumbnail": "https://images.craigslist.org/00303_kKktLwKEWyz_0t20CI_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2012 honda accord",
        "price": 3000.0,
        "priceLabel": "$3,000",
        "location": "Mount Pleasant",
        "url": "https://www.craigslist.org/view/d/mount-pleasant-2012-honda-accord/hJ8pLEvUHFr3qfTz5W8YK7",
        "thumbnail": "https://images.craigslist.org/00i0i_7lvZRYziyic_0CI0t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2008 Ford F-150 Lariat - low miles",
        "price": 4000.0,
        "priceLabel": "$4,000",
        "location": "Charleston",
        "url": "https://www.craigslist.org/view/d/charleston-2008-ford-150-lariat-low/rrHtjcVRYJn2XTjrSHPRS8",
        "thumbnail": "https://images.craigslist.org/00202_8P5tJRlCUNy_0CI0t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2022 Ram 5500 6.7 Diesel Roll back Tow Truck",
        "price": 59000.0,
        "priceLabel": "$59,000",
        "location": "Goose Creek",
        "url": "https://www.craigslist.org/view/d/goose-creek-2022-ram-diesel-roll-back/nQcjfRSBYzkZnQSbRtuQ2P",
        "thumbnail": "https://images.craigslist.org/00g0g_iS5JQLR4lcW_0t20t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      },
      {
        "title": "2016 GMC Yukon SLT Runs Excellent Seats 7",
        "price": 15500.0,
        "priceLabel": "$15,500",
        "location": "Goose Creek",
        "url": "https://www.craigslist.org/view/d/goose-creek-2016-gmc-yukon-slt-runs/okhy5tmBcTHjQVFRnYKXLG",
        "thumbnail": "https://images.craigslist.org/01515_fXIsXqSOm2J_0t20t2_600x450.jpg",
        "site": "charleston",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://charleston.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "charleston"
  },
  "GA:Atlanta–Gwinnett County": {
    "weather": {
      "station": "USW00013874",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013874&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 63.3,
      "summerF": 79.7,
      "autumnF": 64.6,
      "winterF": 46.9,
      "currentF": 26.6,
      "currentText": "",
      "currentStation": "KPDK",
      "currentStationName": "Atlanta, De Kalb-Peachtree Airport",
      "currentUrl": "https://api.weather.gov/stations/KPDK/observations/latest",
      "currentTime": "2026-12-26T07:30:00+00:00"
    },
    "groceries": [
      {
        "name": "ALDI",
        "place": "Atlanta",
        "address": "3221 Peachtree Road Atlanta GA",
        "url": "https://stores.aldi.us/ga/atlanta/3221-peachtree-rd",
        "osm": "https://www.openstreetmap.org/node/8715823269"
      },
      {
        "name": "ALDI",
        "place": "Atlanta",
        "address": "3480 Memorial Drive Decatur GA",
        "url": "https://stores.aldi.us/ga/decatur/3480-memorial-dr",
        "osm": "https://www.openstreetmap.org/way/41456185"
      },
      {
        "name": "ALDI",
        "place": "Atlanta",
        "address": "1461 Moreland Avenue Southeast Atlanta GA",
        "url": "https://stores.aldi.us/ga/atlanta/1461-moreland-ave",
        "osm": "https://www.openstreetmap.org/way/941117131"
      },
      {
        "name": "Aldi",
        "place": "Atlanta",
        "address": "676 Decatur Village Way Decatur GA",
        "url": "https://stores.aldi.us/ga/decatur/676-decatur-village-way",
        "osm": "https://www.openstreetmap.org/way/941123738"
      },
      {
        "name": "Auburn Discount Grocery",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/way/431702349",
        "osm": "https://www.openstreetmap.org/way/431702349"
      },
      {
        "name": "Azalea Fresh Market",
        "place": "Atlanta",
        "address": "25 Peachtree Street Northwest Atlanta GA",
        "url": "https://azaleamarket.com/",
        "osm": "https://www.openstreetmap.org/node/8103924818"
      },
      {
        "name": "Big Bear Supermarket",
        "place": "Atlanta",
        "address": "662 Gordon Place Southwest Atlanta",
        "url": "https://www.openstreetmap.org/way/271306342",
        "osm": "https://www.openstreetmap.org/way/271306342"
      },
      {
        "name": "Caribbean Tropical Market",
        "place": "Atlanta",
        "address": "3356 East Ponce de Leon Avenue Scottdale GA",
        "url": "https://www.openstreetmap.org/way/1455068250",
        "osm": "https://www.openstreetmap.org/way/1455068250"
      },
      {
        "name": "Carver Neighborhood Market",
        "place": "Atlanta",
        "address": "1297 McDonough Boulevard Southeast Atlanta",
        "url": "https://www.openstreetmap.org/way/272293212",
        "osm": "https://www.openstreetmap.org/way/272293212"
      },
      {
        "name": "Cherians International Groceries",
        "place": "Atlanta",
        "address": "751 Dekalb Industrial Way Decatur GA",
        "url": "https://www.openstreetmap.org/node/12907617103",
        "osm": "https://www.openstreetmap.org/node/12907617103"
      },
      {
        "name": "Earth Fare",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/node/5257720864",
        "osm": "https://www.openstreetmap.org/node/5257720864"
      },
      {
        "name": "Eden Fresh",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "http://edenfreshmarket.com",
        "osm": "https://www.openstreetmap.org/node/466115280"
      },
      {
        "name": "Impact Window Tinting",
        "place": "Atlanta",
        "address": "2581 Piedmont Road Northeast Atlanta GA",
        "url": "https://www.tintingatlantaga.com/",
        "osm": "https://www.openstreetmap.org/node/11160268148"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "1799 Briarcliff Road Northeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/sage-hill/011/00655",
        "osm": "https://www.openstreetmap.org/node/492014699"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "2875 North Decatur Road Decatur GA",
        "url": "https://www.kroger.com/stores/grocery/ga/decatur/north-decatur/011/00459",
        "osm": "https://www.openstreetmap.org/node/555085205"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "3871 Peachtree Road Northeast Brookhaven GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/cherokee-plaza/011/00491",
        "osm": "https://www.openstreetmap.org/node/779187546"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "1715 Howell Mill Road Northwest Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/howell-mill-square/011/00346",
        "osm": "https://www.openstreetmap.org/node/1259091114"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "3030 Headland Drive Southwest Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/greenbriar-crossing/011/00462",
        "osm": "https://www.openstreetmap.org/node/3377390832"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "1160 Moreland Avenue Southeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/ripplewater-village/011/00488",
        "osm": "https://www.openstreetmap.org/node/6903317462"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "4715 South Atlanta Road Smyrna GA",
        "url": "https://www.kroger.com/stores/grocery/ga/smyrna/vinings-village/011/00451",
        "osm": "https://www.openstreetmap.org/node/7157064977"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "2685 Metropolitan Parkway Southwest Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/metropolitan-citi-center/011/00364",
        "osm": "https://www.openstreetmap.org/node/9176612265"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "2205 Lavista Road Northeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/toco-hills/011/00318",
        "osm": "https://www.openstreetmap.org/way/41338751"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "1700 Monroe Drive Northeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/ansley-mall/011/00298",
        "osm": "https://www.openstreetmap.org/way/226292664"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "3425 Cascade Road Southwest Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/cascade-corners/011/00465",
        "osm": "https://www.openstreetmap.org/way/241520872"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "1228 Hardee Street Northeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/edgewood/011/00461",
        "osm": "https://www.openstreetmap.org/way/270861605"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "590 Cascade Avenue Southwest Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/cascade-citi-center/011/00412",
        "osm": "https://www.openstreetmap.org/way/271025885"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "800 Glenwood Avenue Southeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/glenwood-kroger/011/00672",
        "osm": "https://www.openstreetmap.org/way/737362883"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "725 Ponce de Leon Avenue Northeast Atlanta GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/kroger-atlanta/011/00695",
        "osm": "https://www.openstreetmap.org/way/741961704"
      },
      {
        "name": "Kroger",
        "place": "Atlanta",
        "address": "3855 Buford Highway Brookhaven GA",
        "url": "https://www.kroger.com/stores/grocery/ga/atlanta/clairmont/011/00218",
        "osm": "https://www.openstreetmap.org/way/902853107"
      },
      {
        "name": "Lidl",
        "place": "Atlanta",
        "address": "2480 Briarcliff Road Northeast Atlanta GA",
        "url": "https://www.openstreetmap.org/node/8895949754",
        "osm": "https://www.openstreetmap.org/node/8895949754"
      },
      {
        "name": "Lidl",
        "place": "Atlanta",
        "address": "1042 Northside Drive Northwest Atlanta GA",
        "url": "https://www.lidl.com/stores/US01584",
        "osm": "https://www.openstreetmap.org/node/13885812229"
      },
      {
        "name": "Lidl",
        "place": "Atlanta",
        "address": "1855 Memorial Drive Southeast Atlanta GA",
        "url": "https://www.openstreetmap.org/way/1235621189",
        "osm": "https://www.openstreetmap.org/way/1235621189"
      },
      {
        "name": "Nourish + Bloom Market",
        "place": "Atlanta",
        "address": "2287 Cascade Road Atlanta GA",
        "url": "https://www.nourishandbloommarket.com/",
        "osm": "https://www.openstreetmap.org/way/1353049075"
      },
      {
        "name": "O4W Market",
        "place": "Atlanta",
        "address": "536 Decatur Street Southeast Atlanta GA",
        "url": "https://www.o4wmarkets.com",
        "osm": "https://www.openstreetmap.org/node/13963526860"
      },
      {
        "name": "Oakhurst Market",
        "place": "Atlanta",
        "address": "650 East Lake Drive Decatur GA",
        "url": "https://www.oakhurstmarket.com/",
        "osm": "https://www.openstreetmap.org/node/7022900326"
      },
      {
        "name": "Patel Brothers",
        "place": "Atlanta",
        "address": "1709 Suite #F Church Street Atlanta",
        "url": "https://www.openstreetmap.org/node/12459585801",
        "osm": "https://www.openstreetmap.org/node/12459585801"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Atlanta",
        "address": "3100 Washington Road East Point GA",
        "url": "https://www.openstreetmap.org/node/466129277",
        "osm": "https://www.openstreetmap.org/node/466129277"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Atlanta",
        "address": "1257 Moreland Avenue Atlanta GA",
        "url": "https://www.openstreetmap.org/node/6903329386",
        "osm": "https://www.openstreetmap.org/node/6903329386"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Atlanta",
        "address": "230 Cleveland Avenue Atlanta GA",
        "url": "https://www.openstreetmap.org/node/11617197123",
        "osm": "https://www.openstreetmap.org/node/11617197123"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2155 North Decatur Road Decatur GA",
        "url": "https://www.publix.com/locations/723",
        "osm": "https://www.openstreetmap.org/node/492022695"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2365 Peachtree Road Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/719",
        "osm": "https://www.openstreetmap.org/node/779212218"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "1250 West Paces Ferry Road Northwest Atlanta GA",
        "url": "https://www.publix.com/locations/720-west-paces-ferry",
        "osm": "https://www.openstreetmap.org/node/1273536542"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2020 Howell Mill Road Northwest Atlanta GA",
        "url": "https://www.publix.com/locations/1119",
        "osm": "https://www.openstreetmap.org/node/1907452776"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "3535 Peachtree Road Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/664",
        "osm": "https://www.openstreetmap.org/node/3177347161"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2900 Peachtree Road Northwest Atlanta GA",
        "url": "https://www.publix.com/",
        "osm": "https://www.openstreetmap.org/node/3376750155"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "3330 Piedmont Road Northeast Atlanta",
        "url": "https://www.publix.com/locations/1867-buckhead-landing",
        "osm": "https://www.openstreetmap.org/node/5735187122"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2235 Glenwood Avenue Southeast Atlanta GA",
        "url": "https://www.publix.com/locations/783",
        "osm": "https://www.openstreetmap.org/node/8409559215"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "950 West Peachtree Street Northwest Atlanta GA",
        "url": "https://www.publix.com/locations/1061",
        "osm": "https://www.openstreetmap.org/node/9244488380"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "4279 Roswell Road Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/718",
        "osm": "https://www.openstreetmap.org/node/9453819821"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "3870 North Druid Hills Road Decatur GA",
        "url": "https://www.publix.com/locations/665",
        "osm": "https://www.openstreetmap.org/way/40977487"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2969 North Druid Hills Road Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/773",
        "osm": "https://www.openstreetmap.org/way/41338744"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "664 Cleburne Terrace Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/724",
        "osm": "https://www.openstreetmap.org/way/208131001"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "595 Piedmont Avenue Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/776",
        "osm": "https://www.openstreetmap.org/way/208355419"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2325 Cheshire Bridge Road Atlanta GA",
        "url": "https://www.publix.com/locations/1044",
        "osm": "https://www.openstreetmap.org/way/220385040"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "1544 Piedmont Avenue Northeast Atlanta GA",
        "url": "https://www.publix.com/locations/599",
        "osm": "https://www.openstreetmap.org/way/226271463"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2275 Marietta Boulevard Northwest Atlanta GA",
        "url": "https://www.publix.com/locations/1226-moores-mill-center",
        "osm": "https://www.openstreetmap.org/way/617122527"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "905 Memorial Drive Southeast Atlanta GA",
        "url": "https://www.publix.com/locations/1647",
        "osm": "https://www.openstreetmap.org/way/750913941"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "1025 Veterans Memorial Highway Southeast Mableton GA",
        "url": "https://www.publix.com/locations/1112",
        "osm": "https://www.openstreetmap.org/way/1008112122"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "2720 East Ponce de Leon Avenue Decatur GA",
        "url": "https://www.publix.com/locations/1724",
        "osm": "https://www.openstreetmap.org/way/1139053433"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "3695 Cascade Road Southwest Atlanta GA",
        "url": "https://www.publix.com/locations/503",
        "osm": "https://www.openstreetmap.org/way/1288979718"
      },
      {
        "name": "Publix",
        "place": "Atlanta",
        "address": "572 Hank Aaron Drive Southeast Atlanta GA",
        "url": "https://www.publix.com/locations/1825",
        "osm": "https://www.openstreetmap.org/relation/22532475"
      },
      {
        "name": "Savi Provisions",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/way/602747617",
        "osm": "https://www.openstreetmap.org/way/602747617"
      },
      {
        "name": "Sevananda",
        "place": "Atlanta",
        "address": "467 Moreland Avenue Northeast Atlanta",
        "url": "https://www.sevananda.coop/",
        "osm": "https://www.openstreetmap.org/way/51291462"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Atlanta",
        "address": "1845 Piedmont Avenue Atlanta GA",
        "url": "https://www.sprouts.com/stores/details/-/store-details/view/store/519",
        "osm": "https://www.openstreetmap.org/node/5351986221"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Atlanta",
        "address": "2551 Blackmon Drive Decatur GA",
        "url": "https://www.sprouts.com/store/ga/decatur/decatur/",
        "osm": "https://www.openstreetmap.org/way/941123730"
      },
      {
        "name": "Talar's Market",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/way/901775017",
        "osm": "https://www.openstreetmap.org/way/901775017"
      },
      {
        "name": "The Fresh Market",
        "place": "Atlanta",
        "address": "2099 Peachtree Road Atlanta GA",
        "url": "https://www.openstreetmap.org/way/269196157",
        "osm": "https://www.openstreetmap.org/way/269196157"
      },
      {
        "name": "The Fresh Market",
        "place": "Atlanta",
        "address": "4405 Roswell Road Northeast Atlanta GA",
        "url": "https://www.thefreshmarket.com/my-market/store/4405roswell-atlanta",
        "osm": "https://www.openstreetmap.org/way/775655481"
      },
      {
        "name": "The Grocery Spot",
        "place": "Atlanta",
        "address": "2615 Donald Lee Hollowell Parkway Northwest Atlanta GA",
        "url": "https://www.openstreetmap.org/way/269895249",
        "osm": "https://www.openstreetmap.org/way/269895249"
      },
      {
        "name": "Trader Joe's",
        "place": "Atlanta",
        "address": "931 Monroe Drive Northeast Atlanta GA",
        "url": "https://locations.traderjoes.com/GA/Atlanta/730/",
        "osm": "https://www.openstreetmap.org/node/532466814"
      },
      {
        "name": "Trader Joe's",
        "place": "Atlanta",
        "address": "3183 Peachtree Road Atlanta GA",
        "url": "https://locations.traderjoes.com/ga/atlanta/735/",
        "osm": "https://www.openstreetmap.org/node/5899746387"
      },
      {
        "name": "Wagaya Groceries",
        "place": "Atlanta",
        "address": "349 14th Street Northwest Atlanta",
        "url": "https://www.wagayaatlanta.com/grocery-store",
        "osm": "https://www.openstreetmap.org/node/14256694551"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Atlanta",
        "address": "835 Martin Luther King Jr Drive Southwest Atlanta GA",
        "url": "https://www.walmart.com/store/7601-atlanta-ga",
        "osm": "https://www.openstreetmap.org/way/343073295"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Atlanta",
        "address": "1105 Research Center Atlanta Drive Southwest Atlanta GA",
        "url": "https://www.walmart.com/store/3741-atlanta-ga",
        "osm": "https://www.openstreetmap.org/node/5315598194"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Atlanta",
        "address": "2427 Gresham Road Southeast Atlanta GA",
        "url": "https://www.walmart.com/store/3709-atlanta-ga",
        "osm": "https://www.openstreetmap.org/way/38939776"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Atlanta",
        "address": "3580 Memorial Drive Decatur GA",
        "url": "https://www.walmart.com/store/3710-decatur-ga",
        "osm": "https://www.openstreetmap.org/way/213559310"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Atlanta",
        "address": "844 Cleveland Avenue East Point GA",
        "url": "https://www.walmart.com/store/6998-east-point-ga",
        "osm": "https://www.openstreetmap.org/way/275580300"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Atlanta",
        "address": "2525 North Decatur Road Decatur GA",
        "url": "https://www.walmart.com/store/3118-decatur-ga",
        "osm": "https://www.openstreetmap.org/way/976636441"
      },
      {
        "name": "Wayfield Foods",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/node/11296742446",
        "osm": "https://www.openstreetmap.org/node/11296742446"
      },
      {
        "name": "Wayfields",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/node/466106596",
        "osm": "https://www.openstreetmap.org/node/466106596"
      },
      {
        "name": "Westview Corner Grocery",
        "place": "Atlanta",
        "address": "Atlanta",
        "url": "https://www.openstreetmap.org/way/271025871",
        "osm": "https://www.openstreetmap.org/way/271025871"
      },
      {
        "name": "Whole Foods Market",
        "place": "Atlanta",
        "address": "650 Ponce de Leon Avenue Northeast Atlanta GA",
        "url": "https://www.wholefoodsmarket.com/stores/poncedeleon",
        "osm": "https://www.openstreetmap.org/node/1923227121"
      },
      {
        "name": "Whole Foods Market",
        "place": "Atlanta",
        "address": "77 West Paces Ferry Road Northwest Atlanta GA",
        "url": "https://www.wholefoodsmarket.com/stores/buckhead",
        "osm": "https://www.openstreetmap.org/way/231824501"
      },
      {
        "name": "Whole Foods Market",
        "place": "Atlanta",
        "address": "22 14th Street Northwest Atlanta GA",
        "url": "https://www.wholefoodsmarket.com/stores/midtownatlanta",
        "osm": "https://www.openstreetmap.org/way/505414293"
      },
      {
        "name": "Whole Foods Market",
        "place": "Atlanta",
        "address": "3535 Northside Parkway Atlanta GA",
        "url": "https://www.wholefoodsmarket.com/stores/northsidebuckhead",
        "osm": "https://www.openstreetmap.org/way/993285311"
      },
      {
        "name": "Whole Foods Market",
        "place": "Atlanta",
        "address": "1555 Church Street Decatur GA",
        "url": "https://www.wholefoodsmarket.com/stores/decatur",
        "osm": "https://www.openstreetmap.org/way/1021974047"
      },
      {
        "name": "Your DeKalb Farmers Market",
        "place": "Atlanta",
        "address": "3000 East Ponce de Leon Avenue Decatur GA",
        "url": "http://www.dekalbfarmersmarket.com/",
        "osm": "https://www.openstreetmap.org/way/167713989"
      },
      {
        "name": "Aldi",
        "place": "Duluth",
        "address": "2618 Pleasant Hill Road Duluth GA",
        "url": "https://stores.aldi.us/ga/duluth/2618-pleasant-hill-road",
        "osm": "https://www.openstreetmap.org/way/273054747"
      },
      {
        "name": "ALDI",
        "place": "Duluth",
        "address": "1165 Peachtree Industrial Boulevard Suwanee GA",
        "url": "https://stores.aldi.us/ga/suwanee/1165-peachtree-industrial-b",
        "osm": "https://www.openstreetmap.org/way/940885919"
      },
      {
        "name": "ASSI",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/461254807",
        "osm": "https://www.openstreetmap.org/way/461254807"
      },
      {
        "name": "City Farmers Market",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/97225672",
        "osm": "https://www.openstreetmap.org/way/97225672"
      },
      {
        "name": "Great Wall Supermarket",
        "place": "Duluth",
        "address": "2300 Pleasant Hill Road Duluth GA",
        "url": "https://www.openstreetmap.org/node/10203200026",
        "osm": "https://www.openstreetmap.org/node/10203200026"
      },
      {
        "name": "Ingles",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/264654305",
        "osm": "https://www.openstreetmap.org/way/264654305"
      },
      {
        "name": "Kroger",
        "place": "Duluth",
        "address": "3455 Peachtree Industrial Boulevard Duluth GA",
        "url": "https://www.kroger.com/stores/grocery/ga/duluth/peachtree-hill/011/00381",
        "osm": "https://www.openstreetmap.org/node/4527398296"
      },
      {
        "name": "Kroger",
        "place": "Duluth",
        "address": "3093 Steve Reynolds Boulevard Duluth GA",
        "url": "https://www.kroger.com/stores/grocery/ga/duluth/reynolds-crossing/011/00636",
        "osm": "https://www.openstreetmap.org/node/11617197105"
      },
      {
        "name": "Kroger",
        "place": "Duluth",
        "address": "6555 Sugarloaf Parkway Duluth GA",
        "url": "https://www.kroger.com/stores/grocery/ga/duluth/sugarloaf-parkway/011/00476",
        "osm": "https://www.openstreetmap.org/way/392361541"
      },
      {
        "name": "Lidl",
        "place": "Duluth",
        "address": "5270 Peachtree Parkway Northwest Peachtree Corners GA",
        "url": "https://www.openstreetmap.org/node/11651005466",
        "osm": "https://www.openstreetmap.org/node/11651005466"
      },
      {
        "name": "Lidl",
        "place": "Duluth",
        "address": "2985 Peachtree Industrial Boulevard Duluth GA",
        "url": "https://www.lidl.com/stores/US01428",
        "osm": "https://www.openstreetmap.org/way/1044181583"
      },
      {
        "name": "Mega Mart",
        "place": "Duluth",
        "address": "2106 Pleasant Hill Road Duluth GA",
        "url": "https://www.megamartatl.com/",
        "osm": "https://www.openstreetmap.org/node/7117819922"
      },
      {
        "name": "Nam Dae Mun Farmers Market",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/97225688",
        "osm": "https://www.openstreetmap.org/way/97225688"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "1000 Peachtree Industrial Boulevard Suwanee GA",
        "url": "https://www.publix.com/locations/615",
        "osm": "https://www.openstreetmap.org/node/544238878"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "7780 McGinnis Ferry Road Suwanee GA",
        "url": "https://www.publix.com/locations/1091",
        "osm": "https://www.openstreetmap.org/node/707521853"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "3870 Peachtree Industrial Boulevard Duluth GA",
        "url": "https://www.publix.com/locations/726",
        "osm": "https://www.openstreetmap.org/node/4119712990"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "5805 State Bridge Road Johns Creek GA",
        "url": "https://www.publix.com/locations/226",
        "osm": "https://www.openstreetmap.org/node/4507476378"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "2750 Buford Highway Duluth GA",
        "url": "https://www.publix.com/locations/585",
        "osm": "https://www.openstreetmap.org/node/9608637751"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "1625 Pleasant Hill Road Duluth GA",
        "url": "https://www.publix.com/locations/505",
        "osm": "https://www.openstreetmap.org/node/11617197104"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Duluth",
        "address": "5130 Peachtree Parkway Peachtree Corners GA",
        "url": "https://www.sprouts.com/store/ga/peachtree-corners/peachtree-corners/",
        "osm": "https://www.openstreetmap.org/way/388242580"
      },
      {
        "name": "Super H Mart",
        "place": "Duluth",
        "address": "10820 Abbotts Bridge Road Johns Creek",
        "url": "https://www.hmart.com/",
        "osm": "https://www.openstreetmap.org/node/2773021948"
      },
      {
        "name": "Super H Mart",
        "place": "Duluth",
        "address": "2550 Pleasant Hill Road Duluth GA",
        "url": "https://www.openstreetmap.org/way/97225657",
        "osm": "https://www.openstreetmap.org/way/97225657"
      },
      {
        "name": "The Fresh Market",
        "place": "Duluth",
        "address": "1500 Peachtree Industrial Boulevard Suwanee GA",
        "url": "https://www.openstreetmap.org/way/392482692",
        "osm": "https://www.openstreetmap.org/way/392482692"
      },
      {
        "name": "Trader Joe's",
        "place": "Duluth",
        "address": "5185 Peachtree Parkway Norcross GA",
        "url": "https://locations.traderjoes.com/ga/norcross/734/",
        "osm": "https://www.openstreetmap.org/node/3398186521"
      },
      {
        "name": "Trader Joe's",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/node/14060321749",
        "osm": "https://www.openstreetmap.org/node/14060321749"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Duluth",
        "address": "2635 Pleasant Hill Road Duluth GA",
        "url": "https://www.walmart.com/store/2154-duluth-ga",
        "osm": "https://www.openstreetmap.org/way/272203249"
      },
      {
        "name": "Whole Foods Market",
        "place": "Duluth",
        "address": "5945 State Bridge Road Duluth GA",
        "url": "https://www.wholefoodsmarket.com/stores/duluth",
        "osm": "https://www.openstreetmap.org/node/627616759"
      },
      {
        "name": "Zion Market",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/node/10846802999",
        "osm": "https://www.openstreetmap.org/node/10846802999"
      },
      {
        "name": "4D's Tropical Market",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/11916083169",
        "osm": "https://www.openstreetmap.org/node/11916083169"
      },
      {
        "name": "Afro-Carib Market",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10251486139",
        "osm": "https://www.openstreetmap.org/node/10251486139"
      },
      {
        "name": "ALDI",
        "place": "Lawrenceville",
        "address": "1225 Scenic Highway Lawrenceville GA",
        "url": "https://stores.aldi.us/ga/lawrenceville/1225-scenic-highway",
        "osm": "https://www.openstreetmap.org/way/560421700"
      },
      {
        "name": "ALDI",
        "place": "Lawrenceville",
        "address": "996 Duluth Highway Lawrenceville GA",
        "url": "https://stores.aldi.us/ga/lawrenceville/996-duluth-highway",
        "osm": "https://www.openstreetmap.org/way/941148156"
      },
      {
        "name": "Carniceria La Perla",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10538299375",
        "osm": "https://www.openstreetmap.org/node/10538299375"
      },
      {
        "name": "Carniceria Viva Jalisco",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/9590189519",
        "osm": "https://www.openstreetmap.org/node/9590189519"
      },
      {
        "name": "Charlotteway Tropical Market",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10218587739",
        "osm": "https://www.openstreetmap.org/node/10218587739"
      },
      {
        "name": "El Ranchito",
        "place": "Lawrenceville",
        "address": "1121 Grayson Highway Lawrenceville GA",
        "url": "https://www.elranchitosupermarket.com",
        "osm": "https://www.openstreetmap.org/node/11692281096"
      },
      {
        "name": "Food Mart",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10089943559",
        "osm": "https://www.openstreetmap.org/node/10089943559"
      },
      {
        "name": "H Mart",
        "place": "Lawrenceville",
        "address": "2700 Lawrenceville Suwanee Road Lawrenceville",
        "url": "https://www.openstreetmap.org/node/4459802696",
        "osm": "https://www.openstreetmap.org/node/4459802696"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "1475 Buford Drive Lawrenceville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/lawrenceville/russell-ridge/011/00424",
        "osm": "https://www.openstreetmap.org/node/1923649242"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "1911 Grayson Highway Grayson GA",
        "url": "https://www.kroger.com/stores/grocery/ga/grayson/grayson-commons/011/00480",
        "osm": "https://www.openstreetmap.org/node/4008637330"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "2100 Riverside Parkway Lawrenceville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/lawrenceville/river-exhange/011/00374",
        "osm": "https://www.openstreetmap.org/node/7363631833"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "1670 Scenic Highway North Snellville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/snellville/presidential-commons/011/00483",
        "osm": "https://www.openstreetmap.org/node/9435527787"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "455 Grayson Highway Lawrenceville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/lawrenceville/lawrenceville-town-center/011/00352",
        "osm": "https://www.openstreetmap.org/node/10089669262"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "950 Herrington Road Lawrenceville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/lawrenceville/cruse-crossing/011/00440",
        "osm": "https://www.openstreetmap.org/node/11183067634"
      },
      {
        "name": "Kroger",
        "place": "Lawrenceville",
        "address": "2121 Lawrenceville Suwanee Road Lawrenceville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/suwanee/dean-taylor-crossing/011/00477",
        "osm": "https://www.openstreetmap.org/node/14101894025"
      },
      {
        "name": "Kroger Marketplace",
        "place": "Lawrenceville",
        "address": "1006 Martin's Chapel Road Lawrenceville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/lawrenceville/martins-chapel-marketplace/011/00639",
        "osm": "https://www.openstreetmap.org/way/1459652086"
      },
      {
        "name": "La Victoria",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10966401983",
        "osm": "https://www.openstreetmap.org/node/10966401983"
      },
      {
        "name": "Lidl",
        "place": "Lawrenceville",
        "address": "3520 Sugarloaf Parkway Lawrenceville GA",
        "url": "https://www.openstreetmap.org/way/1036541137",
        "osm": "https://www.openstreetmap.org/way/1036541137"
      },
      {
        "name": "Lidl",
        "place": "Lawrenceville",
        "address": "1945 Braselton Highway Buford GA",
        "url": "https://www.openstreetmap.org/way/1054237165",
        "osm": "https://www.openstreetmap.org/way/1054237165"
      },
      {
        "name": "Monterrey Supermercado & Taqueria",
        "place": "Lawrenceville",
        "address": "1090 Duluth Highway Lawrenceville GA",
        "url": "https://www.openstreetmap.org/node/7363572689",
        "osm": "https://www.openstreetmap.org/node/7363572689"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "1030 Old Peachtree Road Northwest Lawrenceville GA",
        "url": "https://www.publix.com/locations/863",
        "osm": "https://www.openstreetmap.org/node/894860617"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "2380 Buford Drive Lawrenceville GA",
        "url": "https://www.publix.com/locations/538",
        "osm": "https://www.openstreetmap.org/node/5031392721"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "3370 Sugarloaf Parkway Lawrenceville GA",
        "url": "https://www.publix.com/locations/859",
        "osm": "https://www.openstreetmap.org/node/5808271709"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "911 Duluth Highway Lawrenceville GA",
        "url": "https://www.publix.com/locations/495",
        "osm": "https://www.openstreetmap.org/node/7364310146"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "930 New Hope Road Lawrenceville GA",
        "url": "https://www.publix.com/locations/1078",
        "osm": "https://www.openstreetmap.org/node/11617197102"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "4850 Sugarloaf Parkway Lawrenceville GA",
        "url": "https://www.publix.com/locations/612",
        "osm": "https://www.openstreetmap.org/node/11617197103"
      },
      {
        "name": "Publix",
        "place": "Lawrenceville",
        "address": "720 Dacula Road Dacula GA",
        "url": "https://www.publix.com/locations/803",
        "osm": "https://www.openstreetmap.org/way/544848894"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Lawrenceville",
        "address": "Lawrenceville GA",
        "url": "https://www.sprouts.com/store/ga/lawrenceville/snellville/",
        "osm": "https://www.openstreetmap.org/node/9673011031"
      },
      {
        "name": "Star Mart",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10080463716",
        "osm": "https://www.openstreetmap.org/node/10080463716"
      },
      {
        "name": "Super Mercado Jalisco",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10089943557",
        "osm": "https://www.openstreetmap.org/node/10089943557"
      },
      {
        "name": "Super Mercado La Casita",
        "place": "Lawrenceville",
        "address": "256 Lawrenceville",
        "url": "https://www.openstreetmap.org/way/387624273",
        "osm": "https://www.openstreetmap.org/way/387624273"
      },
      {
        "name": "Superett Food Mart",
        "place": "Lawrenceville",
        "address": "Lawrenceville",
        "url": "https://www.openstreetmap.org/node/10703144034",
        "osm": "https://www.openstreetmap.org/node/10703144034"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Lawrenceville",
        "address": "630 Collins Hill Road Lawrenceville GA",
        "url": "https://www.walmart.com/store/548-lawrenceville-ga",
        "osm": "https://www.openstreetmap.org/node/5315597570"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Lawrenceville",
        "address": "1400 Lawrenceville Highway Lawrenceville GA",
        "url": "https://www.walmart.com/store/3388-lawrenceville-ga",
        "osm": "https://www.openstreetmap.org/way/509491322"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Lawrenceville",
        "address": "1550 Scenic Highway North Snellville GA",
        "url": "https://www.walmart.com/store/1720-snellville-ga",
        "osm": "https://www.openstreetmap.org/way/560425114"
      },
      {
        "name": "Al Madina Halal Market and Restaurant",
        "place": "Norcross",
        "address": "5345 Jimmy Carter Boulevard Norcross",
        "url": "http://almadinaatl.com",
        "osm": "https://www.openstreetmap.org/node/13964144701"
      },
      {
        "name": "ALDI",
        "place": "Norcross",
        "address": "6135 Peachtree Parkway Peachtree Corners GA",
        "url": "https://stores.aldi.us/ga/peachtree-corners/6135-peachtree-pkwyste-302",
        "osm": "https://www.openstreetmap.org/node/4643857694"
      },
      {
        "name": "Buford Highway Farmers Market",
        "place": "Norcross",
        "address": "5600 Buford Highway Doraville GA",
        "url": "https://www.aofwc.com/",
        "osm": "https://www.openstreetmap.org/node/2769357278"
      },
      {
        "name": "Carniceria Y Taqueria La Fe",
        "place": "Norcross",
        "address": "6071 Buford Highway NE Atlanta GA",
        "url": "https://www.openstreetmap.org/node/11067794272",
        "osm": "https://www.openstreetmap.org/node/11067794272"
      },
      {
        "name": "Food Depot",
        "place": "Norcross",
        "address": "Norcross",
        "url": "https://www.openstreetmap.org/node/1444105932",
        "osm": "https://www.openstreetmap.org/node/1444105932"
      },
      {
        "name": "Food Depot",
        "place": "Norcross",
        "address": "Norcross",
        "url": "https://www.openstreetmap.org/node/3386479038",
        "osm": "https://www.openstreetmap.org/node/3386479038"
      },
      {
        "name": "Hong Kong Supermarket",
        "place": "Norcross",
        "address": "5495 Jimmy Carter Boulevard Norcross GA",
        "url": "https://www.openstreetmap.org/node/4027055738",
        "osm": "https://www.openstreetmap.org/node/4027055738"
      },
      {
        "name": "Kroger",
        "place": "Norcross",
        "address": "6050 Singleton Road Norcross GA",
        "url": "https://www.kroger.com/stores/grocery/ga/norcross/singleton-square/011/00389",
        "osm": "https://www.openstreetmap.org/node/11617197106"
      },
      {
        "name": "Publix",
        "place": "Norcross",
        "address": "3200 Holcomb Bridge Road Peachtree Corners GA",
        "url": "https://www.publix.com/locations/560",
        "osm": "https://www.openstreetmap.org/node/829655664"
      },
      {
        "name": "Publix",
        "place": "Norcross",
        "address": "7736 Spalding Drive Norcross GA",
        "url": "https://www.publix.com/locations/722",
        "osm": "https://www.openstreetmap.org/way/238916630"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Norcross",
        "address": "5025 Winters Chapel Road Dunwoody GA",
        "url": "https://www.walmart.com/store/3070-dunwoody-ga",
        "osm": "https://www.openstreetmap.org/node/5315598929"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Norcross",
        "address": "3201 Tucker Norcross Road Tucker GA",
        "url": "https://www.walmart.com/store/3071-tucker-ga",
        "osm": "https://www.openstreetmap.org/way/236148333"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Norcross",
        "address": "4975 Jimmy Carter Boulevard Norcross GA",
        "url": "https://www.walmart.com/store/3067-norcross-ga",
        "osm": "https://www.openstreetmap.org/node/5315598930"
      }
    ],
    "transit": [
      {
        "name": "MARTA",
        "fare": "Vé chuẩn $2,50 · giảm giá $1,00 · tối đa 4 lần chuyển tuyến trong 3 giờ · vé 30 ngày $95.",
        "url": "https://itsmarta.com/ride/how-to-pay/fares-and-transfers"
      },
      {
        "name": "Ride Gwinnett",
        "fare": "Một chiều địa phương $2,50 · nửa giá $1,25 · vé tháng $80 · microtransit $3.",
        "url": "https://www.gwinnettcounty.gov/government/departments/transportation/gwinnett-county-transit/passes-tickets"
      }
    ],
    "cars": [
      {
        "title": "1998 Chevrolet Corvette Convertible - Family-Owned for 20 Years",
        "price": 10000.0,
        "priceLabel": "$10,000",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/duluth-1998-chevrolet-corvette/66FPjfLawCwihRHV1CSHYZ",
        "thumbnail": "https://images.craigslist.org/00i0i_gttCeZnRFdu_0j10eg_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Porsche Macan S AWD, 100K Miles, No Accidents",
        "price": 15000.0,
        "priceLabel": "$15,000",
        "location": "Alpharetta",
        "url": "https://www.craigslist.org/view/d/alpharetta-2016-porsche-macan-awd-100k/qPdH3Y8q5hexPPDGc9pFay",
        "thumbnail": "https://images.craigslist.org/00Z0Z_hmFczFbHOdw_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevy Impala LTZ**Super Clean**Drives Excellent**",
        "price": 8500.0,
        "priceLabel": "$8,500",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2015-chevy-impala-ltzsuper/85aC8PvNQMszGjL8Qtip3U",
        "thumbnail": "https://images.craigslist.org/00r0r_I9eNFx2M0u_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 GLC 300",
        "price": 17000.0,
        "priceLabel": "$17,000",
        "location": "Canton",
        "url": "https://www.craigslist.org/view/d/canton-2016-glc-300/hoskLs47ecH3KvcCT4bbtr",
        "thumbnail": "https://images.craigslist.org/01212_f9tCrEwJ7V5_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Chevy Tahoe LS",
        "price": 16000.0,
        "priceLabel": "$16,000",
        "location": "Covington",
        "url": "https://www.craigslist.org/view/d/covington-2016-chevy-tahoe-ls/rz91rdEkbqxp75n2DUMUzF",
        "thumbnail": "https://images.craigslist.org/00Q0Q_ihzlLcXCgnk_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford Fusion SE Hybrid - 86K Miles | 2 Keys | Clean GA Title",
        "price": 8750.0,
        "priceLabel": "$8,750",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2013-ford-fusion-se-hybrid-86k/7EJVUKYwziQWf978RLD3CK",
        "thumbnail": "https://images.craigslist.org/00X0X_lL2bFwcnwsi_0lV0fC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 super reliable Nissan Ultima",
        "price": 3400.0,
        "priceLabel": "$3,400",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2016-super-reliable-nissan/uSpVXgPqcZr3NmxttkW58X",
        "thumbnail": "https://images.craigslist.org/00L0L_5eUvbsVAUBH_0CI0lC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "HONDA RIDGELINE 2009 4x4",
        "price": 3600.0,
        "priceLabel": "$3,600",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/norcross-honda-ridgeline-x4/4gsjPFHWhzW7pmx3J96qMs",
        "thumbnail": "https://images.craigslist.org/00Z0Z_9zEPNLtHRsi_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan NV 2500",
        "price": 11900.0,
        "priceLabel": "$11,900",
        "location": "Douglasville",
        "url": "https://www.craigslist.org/view/d/douglasville-2018-nissan-nv-2500/ozY46TZrq2noZyDBKpqruk",
        "thumbnail": "https://images.craigslist.org/00h0h_lzsoY0YMxfj_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 Chevrolet Corvette",
        "price": 17500.0,
        "priceLabel": "$17,500",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2007-chevrolet-corvette/1R9FBqr2vnVXEGSLQKCEc5",
        "thumbnail": "https://images.craigslist.org/00d0d_hbKqV92Bih7_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015  CHRYSLER 200 WITH 131K MILES AND NEW EMISSIONS",
        "price": 5800.0,
        "priceLabel": "$5,800",
        "location": "Lawrenceville",
        "url": "https://www.craigslist.org/view/d/lawrenceville-2015-chrysler-200-with/3vw6v5Rrb75W2xmqf97H1g",
        "thumbnail": "https://images.craigslist.org/00y0y_c0jEhZ1kWMR_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 LINCOLN TOWN CAR.",
        "price": 4300.0,
        "priceLabel": "$4,300",
        "location": "Orchard Hill",
        "url": "https://www.craigslist.org/view/d/orchard-hill-2007-lincoln-town-car/hQWPidWG8esUXFreVWMfGB",
        "thumbnail": "https://images.craigslist.org/00m0m_1StLkzJzxSy_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://atlanta.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "atlanta"
  },
  "GA:Gainesville": {
    "weather": {
      "station": "USW00053838",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00053838&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.8,
      "summerF": 77.5,
      "autumnF": 62.0,
      "winterF": 44.3,
      "currentF": 33.8,
      "currentText": "",
      "currentStation": "KGVL",
      "currentStationName": "Gainesville, Gilmer Memorial Airport",
      "currentUrl": "https://api.weather.gov/stations/KGVL/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "ALDI",
        "place": "Gainesville",
        "address": "834 Dawsonville Highway Gainesville GA",
        "url": "https://stores.aldi.us/ga/gainesville/834-b-dawsonville-hwy",
        "osm": "https://www.openstreetmap.org/node/2301659716"
      },
      {
        "name": "ALDI",
        "place": "Gainesville",
        "address": "3640 Mundy Mill Road Oakwood GA",
        "url": "https://stores.aldi.us/ga/gainesville/3640-mundy-mill-rd",
        "osm": "https://www.openstreetmap.org/node/8713626004"
      },
      {
        "name": "Kroger",
        "place": "Gainesville",
        "address": "1931 Jesse Jewell Parkway Gainesville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/gainesville/new-holland-market/011/00682",
        "osm": "https://www.openstreetmap.org/node/3925626774"
      },
      {
        "name": "Kroger",
        "place": "Gainesville",
        "address": "3630 Thompson Bridge Road Gainesville GA",
        "url": "https://www.kroger.com/stores/grocery/ga/gainesville/thompson-bridge-commons/011/00437",
        "osm": "https://www.openstreetmap.org/node/11617197091"
      },
      {
        "name": "Lanear Produce",
        "place": "Gainesville",
        "address": "2814 Frontage Road Gainesville GA",
        "url": "https://www.openstreetmap.org/way/389603032",
        "osm": "https://www.openstreetmap.org/way/389603032"
      },
      {
        "name": "Publix",
        "place": "Gainesville",
        "address": "3446 Winder Highway Flowery Branch GA",
        "url": "https://www.publix.com/locations/634",
        "osm": "https://www.openstreetmap.org/node/9610295483"
      },
      {
        "name": "Publix",
        "place": "Gainesville",
        "address": "1236 Thompson Bridge Road Gainesville GA",
        "url": "https://www.publix.com/locations/717",
        "osm": "https://www.openstreetmap.org/node/11617197092"
      },
      {
        "name": "Publix",
        "place": "Gainesville",
        "address": "879 Dawsonville Highway Gainesville GA",
        "url": "https://www.publix.com/locations/1110",
        "osm": "https://www.openstreetmap.org/node/11617197093"
      },
      {
        "name": "Talpa supermarket",
        "place": "Gainesville",
        "address": "Gainesville",
        "url": "https://www.openstreetmap.org/node/10553183109",
        "osm": "https://www.openstreetmap.org/node/10553183109"
      },
      {
        "name": "Talpa Supermercados - Gainesville",
        "place": "Gainesville",
        "address": "1652 Atlanta Road Gainesville GA",
        "url": "https://www.openstreetmap.org/node/7143250385",
        "osm": "https://www.openstreetmap.org/node/7143250385"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Gainesville",
        "address": "1435 Thompson Bridge Road Gainesville GA",
        "url": "https://www.walmart.com/store/2699/gainesville-ga",
        "osm": "https://www.openstreetmap.org/node/5315599452"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Gainesville",
        "address": "2892 Browns Bridge Road Gainesville GA",
        "url": "https://www.walmart.com/store/2731/gainesville-ga",
        "osm": "https://www.openstreetmap.org/way/389744158"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Gainesville",
        "address": "3875 Mundy Mill Road Oakwood GA",
        "url": "https://www.walmart.com/store/3627-oakwood-ga",
        "osm": "https://www.openstreetmap.org/node/1691271315"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Gainesville",
        "address": "400 Shallowford Road Northwest Gainesville GA",
        "url": "https://www.walmart.com/store/510-gainesville-ga",
        "osm": "https://www.openstreetmap.org/way/389279547"
      }
    ],
    "transit": [
      {
        "name": "Hall Area Transit WeGo",
        "fare": "Ban ngày $2 cho 5 dặm đầu + $0,50 mỗi dặm thêm; sau 18:30 $4 cho 5 dặm đầu. Thứ Hai–Thứ Sáu 5:15–21:00.",
        "url": "https://www.gainesville.org/520/WeGo/"
      }
    ],
    "cars": [
      {
        "title": "1998 Chevrolet Corvette Convertible - Family-Owned for 20 Years",
        "price": 10000.0,
        "priceLabel": "$10,000",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/duluth-1998-chevrolet-corvette/66FPjfLawCwihRHV1CSHYZ",
        "thumbnail": "https://images.craigslist.org/00i0i_gttCeZnRFdu_0j10eg_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Porsche Macan S AWD, 100K Miles, No Accidents",
        "price": 15000.0,
        "priceLabel": "$15,000",
        "location": "Alpharetta",
        "url": "https://www.craigslist.org/view/d/alpharetta-2016-porsche-macan-awd-100k/qPdH3Y8q5hexPPDGc9pFay",
        "thumbnail": "https://images.craigslist.org/00Z0Z_hmFczFbHOdw_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevy Impala LTZ**Super Clean**Drives Excellent**",
        "price": 8500.0,
        "priceLabel": "$8,500",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2015-chevy-impala-ltzsuper/85aC8PvNQMszGjL8Qtip3U",
        "thumbnail": "https://images.craigslist.org/00r0r_I9eNFx2M0u_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 GLC 300",
        "price": 17000.0,
        "priceLabel": "$17,000",
        "location": "Canton",
        "url": "https://www.craigslist.org/view/d/canton-2016-glc-300/hoskLs47ecH3KvcCT4bbtr",
        "thumbnail": "https://images.craigslist.org/01212_f9tCrEwJ7V5_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Chevy Tahoe LS",
        "price": 16000.0,
        "priceLabel": "$16,000",
        "location": "Covington",
        "url": "https://www.craigslist.org/view/d/covington-2016-chevy-tahoe-ls/rz91rdEkbqxp75n2DUMUzF",
        "thumbnail": "https://images.craigslist.org/00Q0Q_ihzlLcXCgnk_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford Fusion SE Hybrid - 86K Miles | 2 Keys | Clean GA Title",
        "price": 8750.0,
        "priceLabel": "$8,750",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2013-ford-fusion-se-hybrid-86k/7EJVUKYwziQWf978RLD3CK",
        "thumbnail": "https://images.craigslist.org/00X0X_lL2bFwcnwsi_0lV0fC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 super reliable Nissan Ultima",
        "price": 3400.0,
        "priceLabel": "$3,400",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2016-super-reliable-nissan/uSpVXgPqcZr3NmxttkW58X",
        "thumbnail": "https://images.craigslist.org/00L0L_5eUvbsVAUBH_0CI0lC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "HONDA RIDGELINE 2009 4x4",
        "price": 3600.0,
        "priceLabel": "$3,600",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/norcross-honda-ridgeline-x4/4gsjPFHWhzW7pmx3J96qMs",
        "thumbnail": "https://images.craigslist.org/00Z0Z_9zEPNLtHRsi_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan NV 2500",
        "price": 11900.0,
        "priceLabel": "$11,900",
        "location": "Douglasville",
        "url": "https://www.craigslist.org/view/d/douglasville-2018-nissan-nv-2500/ozY46TZrq2noZyDBKpqruk",
        "thumbnail": "https://images.craigslist.org/00h0h_lzsoY0YMxfj_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 Chevrolet Corvette",
        "price": 17500.0,
        "priceLabel": "$17,500",
        "location": "Atlanta",
        "url": "https://www.craigslist.org/view/d/atlanta-2007-chevrolet-corvette/1R9FBqr2vnVXEGSLQKCEc5",
        "thumbnail": "https://images.craigslist.org/00d0d_hbKqV92Bih7_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015  CHRYSLER 200 WITH 131K MILES AND NEW EMISSIONS",
        "price": 5800.0,
        "priceLabel": "$5,800",
        "location": "Lawrenceville",
        "url": "https://www.craigslist.org/view/d/lawrenceville-2015-chrysler-200-with/3vw6v5Rrb75W2xmqf97H1g",
        "thumbnail": "https://images.craigslist.org/00y0y_c0jEhZ1kWMR_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 LINCOLN TOWN CAR.",
        "price": 4300.0,
        "priceLabel": "$4,300",
        "location": "Orchard Hill",
        "url": "https://www.craigslist.org/view/d/orchard-hill-2007-lincoln-town-car/hQWPidWG8esUXFreVWMfGB",
        "thumbnail": "https://images.craigslist.org/00m0m_1StLkzJzxSy_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://atlanta.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "atlanta"
  },
  "GA:Savannah": {
    "weather": {
      "station": "USW00003822",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00003822&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 66.9,
      "summerF": 81.7,
      "autumnF": 68.5,
      "winterF": 52.6,
      "currentF": 30.0,
      "currentText": "",
      "currentStation": "KSVN",
      "currentStationName": "Hunter U. S. Army Airfield",
      "currentUrl": "https://api.weather.gov/stations/KSVN/observations/latest",
      "currentTime": "2026-12-26T06:55:00+00:00"
    },
    "groceries": [
      {
        "name": "Ben's Meat Market",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/way/914492364",
        "osm": "https://www.openstreetmap.org/way/914492364"
      },
      {
        "name": "Black Shear",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/node/13715998216",
        "osm": "https://www.openstreetmap.org/node/13715998216"
      },
      {
        "name": "Commissary",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/way/658863417",
        "osm": "https://www.openstreetmap.org/way/658863417"
      },
      {
        "name": "Enson Market",
        "place": "Savannah",
        "address": "5501 Abercorn Street Savannah GA",
        "url": "https://www.openstreetmap.org/node/12854087925",
        "osm": "https://www.openstreetmap.org/node/12854087925"
      },
      {
        "name": "Food Lion",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/node/6100273998",
        "osm": "https://www.openstreetmap.org/node/6100273998"
      },
      {
        "name": "Fresh Market",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/node/14241178940",
        "osm": "https://www.openstreetmap.org/node/14241178940"
      },
      {
        "name": "Georgia Farmers Market",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/node/11895973224",
        "osm": "https://www.openstreetmap.org/node/11895973224"
      },
      {
        "name": "Han Me Oriental Food Market",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/node/14248966012",
        "osm": "https://www.openstreetmap.org/node/14248966012"
      },
      {
        "name": "Kroger",
        "place": "Savannah",
        "address": "318 Mall Boulevard Savannah GA",
        "url": "https://www.openstreetmap.org/node/13969415280",
        "osm": "https://www.openstreetmap.org/node/13969415280"
      },
      {
        "name": "Kroger",
        "place": "Savannah",
        "address": "1900 East Victory Drive Savannah GA",
        "url": "https://www.kroger.com/stores/grocery/ga/savannah/mcalpin-square/011/00979",
        "osm": "https://www.openstreetmap.org/way/461750097"
      },
      {
        "name": "Kroger",
        "place": "Savannah",
        "address": "311 East Gwinnett Street Savannah GA",
        "url": "https://www.kroger.com/stores/grocery/ga/savannah/savannah/011/00418",
        "osm": "https://www.openstreetmap.org/way/840312306"
      },
      {
        "name": "Market Basket",
        "place": "Savannah",
        "address": "East Montgomery Cross Road Savannah",
        "url": "https://www.openstreetmap.org/way/914492378",
        "osm": "https://www.openstreetmap.org/way/914492378"
      },
      {
        "name": "Publix",
        "place": "Savannah",
        "address": "4717 US Highway 80 East Savannah GA",
        "url": "https://www.publix.com/locations/521",
        "osm": "https://www.openstreetmap.org/node/4266669602"
      },
      {
        "name": "Publix",
        "place": "Savannah",
        "address": "5500 Abercorn Street Savannah GA",
        "url": "https://www.publix.com/locations/522",
        "osm": "https://www.openstreetmap.org/way/121666738"
      },
      {
        "name": "Red & White",
        "place": "Savannah",
        "address": "Savannah",
        "url": "https://www.openstreetmap.org/node/14241178941",
        "osm": "https://www.openstreetmap.org/node/14241178941"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Savannah",
        "address": "1955 East Montgomery Xrd Savannah GA",
        "url": "https://www.walmart.com/store/605-savannah-ga",
        "osm": "https://www.openstreetmap.org/way/568280031"
      },
      {
        "name": "Wheaton Markety",
        "place": "Savannah",
        "address": "1321 Wheaton Street Savannah GA",
        "url": "https://www.openstreetmap.org/way/949853300",
        "osm": "https://www.openstreetmap.org/way/949853300"
      },
      {
        "name": "Whole Foods Market",
        "place": "Savannah",
        "address": "1821 East Victory Drive Savannah GA",
        "url": "https://www.wholefoodsmarket.com/stores/savannah",
        "osm": "https://www.openstreetmap.org/way/567035280"
      }
    ],
    "transit": [
      {
        "name": "Chatham Area Transit (CAT)",
        "fare": "Một chiều $1,50 · vé ngày $3 · vé tháng $50 · chuyển tuyến miễn phí trong 90 phút.",
        "url": "https://catchacat.org/fares-passes/"
      }
    ],
    "cars": [
      {
        "title": "1 Owner  2017 Buick Encore",
        "price": 8500.0,
        "priceLabel": "$8,500",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-owner-2017-buick-encore/gVsscf48XGfYjoXrKT3RGX",
        "thumbnail": "https://images.craigslist.org/00303_6FCG1WWmqRV_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2016 Ford F150 Suepr Crew Cab 2WD",
        "price": 18500.0,
        "priceLabel": "$18,500",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2016-ford-f150-suepr-crew-cab/mb8x6BmQxD1AcwANkPcjoc",
        "thumbnail": "https://images.craigslist.org/00e0e_8qNAdtMWIjX_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "+++2011 MERCEDES-BENZ ML 350 DIESEL+++AUTOMATIC+++LEATHER / POWER+++CO",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Jacksonville",
        "url": "https://www.craigslist.org/view/d/jacksonville-2011-mercedes-benz-ml-350/6k3FxXZPYt2qcUTRFQB6xm",
        "thumbnail": "https://images.craigslist.org/00n0n_bym6yqBvgS3_0pO0jm_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2010 CHEVROLET IMPALA LS",
        "price": 7800.0,
        "priceLabel": "$7,800",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2010-chevrolet-impala-ls/bqztf64UiMXpBUePHg8AFw",
        "thumbnail": "https://images.craigslist.org/00f0f_62kvKQN5Hih_06c08g_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2012 Ford f150 xlt Super crew cab",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Bloomingdale",
        "url": "https://www.craigslist.org/view/d/bloomingdale-2012-ford-f150-xlt-super/bB68bCQhzmjoqMG83CZLjX",
        "thumbnail": "https://images.craigslist.org/00N0N_dFqMW9zbbsS_0t20CI_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2015 GMC Terrain SLT 3.6L V6 FWD - Clean Title, 109k Miles",
        "price": 10500.0,
        "priceLabel": "$10,500",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2015-gmc-terrain-slt-36l-v6/vJaXKZsUM6yPEayfqoN22L",
        "thumbnail": "https://images.craigslist.org/00o0o_hAbyVYWkTJa_0er0i4_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2015 Ford F150 Super Crew Cab 4x4",
        "price": 16900.0,
        "priceLabel": "$16,900",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2015-ford-f150-super-crew-cab/3PPkN2Ahw4XWpFhnNYsVMc",
        "thumbnail": "https://images.craigslist.org/00u0u_19sUn5VFcgZ_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2016 Ford Fusion SE",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2016-ford-fusion-se/fE817rqE1EeKD16NrFvf7Z",
        "thumbnail": "https://images.craigslist.org/00B0B_1gJSIIpy9T4_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2018 Ford Escape SE",
        "price": 5900.0,
        "priceLabel": "$5,900",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2018-ford-escape-se/rptZvL6w6wvki9mJcGELBA",
        "thumbnail": "https://images.craigslist.org/00r0r_dbeSOOXI7U8_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2013 Chevy Volt",
        "price": 4200.0,
        "priceLabel": "$4,200",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2013-chevy-volt/36qEtqaieSKhJyL4vks8Vt",
        "thumbnail": "https://images.craigslist.org/00808_7AQUs4g41o_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2003 Toyota van, work van.",
        "price": 1100.0,
        "priceLabel": "$1,100",
        "location": "Richmond Hill",
        "url": "https://www.craigslist.org/view/d/richmond-hill-2003-toyota-van-work-van/wxUmGZp1YSBigyk84PsR6H",
        "thumbnail": "https://images.craigslist.org/00I0I_7sxhV6TWqhm_0t20CI_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      },
      {
        "title": "2001 Ford Ranger XLT",
        "price": 3900.0,
        "priceLabel": "$3,900",
        "location": "Savannah",
        "url": "https://www.craigslist.org/view/d/savannah-2001-ford-ranger-xlt/kA7d9sa6HRpa8JbSx7knVP",
        "thumbnail": "https://images.craigslist.org/00E0E_2dHwQNjQYvi_0CI0t2_600x450.jpg",
        "site": "savannah",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://savannah.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "savannah"
  },
  "CA:Westminster–Garden Grove": {
    "weather": {
      "station": "USW00093184",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00093184&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 62.6,
      "summerF": 71.5,
      "autumnF": 67.6,
      "winterF": 57.9,
      "currentF": 51.0,
      "currentText": "",
      "currentStation": "F0058",
      "currentStationName": "FW0058 Santa Ana Fire",
      "currentUrl": "https://api.weather.gov/stations/F0058/observations/latest",
      "currentTime": "2026-12-26T07:15:00+00:00"
    },
    "groceries": [
      {
        "name": "AL-KARMEL MEAT MARKET",
        "place": "Garden Grove",
        "address": "521 South Brookhurst Street Garden Grove",
        "url": "https://www.openstreetmap.org/node/14360555701",
        "osm": "https://www.openstreetmap.org/node/14360555701"
      },
      {
        "name": "ALDI",
        "place": "Garden Grove",
        "address": "275 South Euclid Street Anaheim CA",
        "url": "https://stores.aldi.us/ca/anaheim/275-s-euclid-st",
        "osm": "https://www.openstreetmap.org/way/437877395"
      },
      {
        "name": "Big Saver Foods",
        "place": "Garden Grove",
        "address": "420 West 17th Street Santa Ana CA",
        "url": "https://www.openstreetmap.org/node/5970052162",
        "osm": "https://www.openstreetmap.org/node/5970052162"
      },
      {
        "name": "El Super",
        "place": "Garden Grove",
        "address": "1221 South Anaheim Boulevard Anaheim CA",
        "url": "https://elsupermarkets.com/store-detail/?store_id=608",
        "osm": "https://www.openstreetmap.org/way/230799916"
      },
      {
        "name": "Mother's Market",
        "place": "Garden Grove",
        "address": "151 East Memory Lane Santa Ana CA",
        "url": "https://www.openstreetmap.org/way/184332331",
        "osm": "https://www.openstreetmap.org/way/184332331"
      },
      {
        "name": "Puerto Madero",
        "place": "Garden Grove",
        "address": "1225 West 17th Street Santa Ana CA",
        "url": "https://www.openstreetmap.org/way/786039745",
        "osm": "https://www.openstreetmap.org/way/786039745"
      },
      {
        "name": "Ralphs",
        "place": "Garden Grove",
        "address": "915 South Brookhurst Street Anaheim CA",
        "url": "https://www.ralphs.com/stores/grocery/ca/anaheim/brookhurst-sc/703/00296",
        "osm": "https://www.openstreetmap.org/node/471293427"
      },
      {
        "name": "Ralphs",
        "place": "Garden Grove",
        "address": "1435 West Chapman Avenue Orange CA",
        "url": "https://www.ralphs.com/stores/grocery/ca/orange/chapman-main-center/703/00008",
        "osm": "https://www.openstreetmap.org/way/171298158"
      },
      {
        "name": "Smart & Final",
        "place": "Garden Grove",
        "address": "1523 West 17th Street Santa Ana CA",
        "url": "https://www.openstreetmap.org/way/41687245",
        "osm": "https://www.openstreetmap.org/way/41687245"
      },
      {
        "name": "Stater Bros.",
        "place": "Garden Grove",
        "address": "610 South Brookhurst Street Anaheim CA",
        "url": "https://www.staterbros.com/stores/166",
        "osm": "https://www.openstreetmap.org/node/471293428"
      },
      {
        "name": "Stater Bros.",
        "place": "Garden Grove",
        "address": "2630 West Edinger Avenue Santa Ana CA",
        "url": "https://www.staterbros.com/stores/29",
        "osm": "https://www.openstreetmap.org/node/11607935096"
      },
      {
        "name": "Superior",
        "place": "Garden Grove",
        "address": "Garden Grove",
        "url": "https://www.openstreetmap.org/node/4780335447",
        "osm": "https://www.openstreetmap.org/node/4780335447"
      },
      {
        "name": "Thanh Long Maria Market",
        "place": "Garden Grove",
        "address": "12451 Westminster Boulevard Garden Grove",
        "url": "https://www.thanhlongmarket.com",
        "osm": "https://www.openstreetmap.org/node/7929440685"
      },
      {
        "name": "Vons",
        "place": "Garden Grove",
        "address": "12961 West Capman Avenue Garden Grove CA",
        "url": "https://local.vons.com/ca/garden-grove/12961-w-chapman-ave.html",
        "osm": "https://www.openstreetmap.org/way/131512793"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Garden Grove",
        "address": "1120 South Anaheim Boulevard Anaheim CA",
        "url": "https://www.walmart.com/store/5640-anaheim-ca",
        "osm": "https://www.openstreetmap.org/way/230307349"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Garden Grove",
        "address": "3600 McFadden Avenue;West McFadden Avenue Santa Ana CA",
        "url": "https://www.walmart.com/store/2517-santa-ana-ca",
        "osm": "https://www.openstreetmap.org/way/212490897"
      },
      {
        "name": "A Dong Supermarket",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/12364517738",
        "osm": "https://www.openstreetmap.org/node/12364517738"
      },
      {
        "name": "ABC Market",
        "place": "Westminster",
        "address": "West Ball Road Westminster",
        "url": "https://www.openstreetmap.org/node/9161255622",
        "osm": "https://www.openstreetmap.org/node/9161255622"
      },
      {
        "name": "ABC Supermarket",
        "place": "Westminster",
        "address": "8970 Bolsa Avenue Westminster",
        "url": "https://www.openstreetmap.org/node/12383402630",
        "osm": "https://www.openstreetmap.org/node/12383402630"
      },
      {
        "name": "Albertsons",
        "place": "Westminster",
        "address": "16600 Bolsa Chica Street Huntington Beach CA",
        "url": "https://local.albertsons.com/ca/huntington-beach/16600-bolsa-chica-st.html",
        "osm": "https://www.openstreetmap.org/node/11651200774"
      },
      {
        "name": "Albertsons",
        "place": "Westminster",
        "address": "6755 Westminster Boulevard Westminster CA",
        "url": "https://local.albertsons.com/ca/westminster/6755-westminster-blvd.html",
        "osm": "https://www.openstreetmap.org/way/437654834"
      },
      {
        "name": "Albertsons",
        "place": "Westminster",
        "address": "Brookhurst Street Fountain Valley CA",
        "url": "https://local.albertsons.com/ca/fountain-valley/16061-brookhurst-st.html",
        "osm": "https://www.openstreetmap.org/way/721299733"
      },
      {
        "name": "Aldi",
        "place": "Westminster",
        "address": "9901 Chapman Avenue Garden Grove CA",
        "url": "https://stores.aldi.us/ca/garden-grove/9901-chapman-ave",
        "osm": "https://www.openstreetmap.org/node/8670192407"
      },
      {
        "name": "Aldi",
        "place": "Westminster",
        "address": "17070 Magnolia Street Fountain Valley CA",
        "url": "https://info.aldi.us/stores/l/ca/fountain-valley/17070-magnolia-st/fb47",
        "osm": "https://www.openstreetmap.org/way/195017801"
      },
      {
        "name": "ALDI",
        "place": "Westminster",
        "address": "13900 Goldenwest Street Westminster CA",
        "url": "https://stores.aldi.us/ca/westminster/13900-goldenwest-st",
        "osm": "https://www.openstreetmap.org/way/935637925"
      },
      {
        "name": "Anh Minh",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/7165812027",
        "osm": "https://www.openstreetmap.org/node/7165812027"
      },
      {
        "name": "Dalat Supermarket",
        "place": "Westminster",
        "address": "13075 Euclid Street Garden Grove CA",
        "url": "https://www.openstreetmap.org/way/160439391",
        "osm": "https://www.openstreetmap.org/way/160439391"
      },
      {
        "name": "El Super",
        "place": "Westminster",
        "address": "Garden Grove CA",
        "url": "https://www.openstreetmap.org/node/12717355883",
        "osm": "https://www.openstreetmap.org/node/12717355883"
      },
      {
        "name": "Food 4 Less",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/2386564635",
        "osm": "https://www.openstreetmap.org/node/2386564635"
      },
      {
        "name": "Food 4 Less",
        "place": "Westminster",
        "address": "West Katella Avenue Westminster",
        "url": "https://www.openstreetmap.org/node/9159829918",
        "osm": "https://www.openstreetmap.org/node/9159829918"
      },
      {
        "name": "Grocery Outlet",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/way/353556811",
        "osm": "https://www.openstreetmap.org/way/353556811"
      },
      {
        "name": "Guadalajara",
        "place": "Westminster",
        "address": "West Ball Road Westminster",
        "url": "https://www.openstreetmap.org/node/9161255418",
        "osm": "https://www.openstreetmap.org/node/9161255418"
      },
      {
        "name": "H Mart",
        "place": "Westminster",
        "address": "8911 Garden Grove Boulevard Garden Grove CA",
        "url": "https://www.openstreetmap.org/node/12338878781",
        "osm": "https://www.openstreetmap.org/node/12338878781"
      },
      {
        "name": "H Mart",
        "place": "Westminster",
        "address": "16450 Beach Boulevard Westminster",
        "url": "https://local.pavilions.com/ca/westminster-2206.html",
        "osm": "https://www.openstreetmap.org/way/129381509"
      },
      {
        "name": "Harvest Fresh Market",
        "place": "Westminster",
        "address": "9922 Katella Avenue Anaheim CA",
        "url": "https://www.openstreetmap.org/way/171265242",
        "osm": "https://www.openstreetmap.org/way/171265242"
      },
      {
        "name": "Hòa Bình Supermarket",
        "place": "Westminster",
        "address": "13922 Brookhurst Street Garden Grove CA",
        "url": "http://www.hoabinhusa.com/",
        "osm": "https://www.openstreetmap.org/way/184839298"
      },
      {
        "name": "John's Produce",
        "place": "Westminster",
        "address": "15062 Weststate Street Westminster CA",
        "url": "https://www.openstreetmap.org/node/9709766582",
        "osm": "https://www.openstreetmap.org/node/9709766582"
      },
      {
        "name": "Jon's Marketplace",
        "place": "Westminster",
        "address": "15300 Goldenwest Street Westminster",
        "url": "https://www.openstreetmap.org/way/353556806",
        "osm": "https://www.openstreetmap.org/way/353556806"
      },
      {
        "name": "Kabul Supermarket",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/13093175565",
        "osm": "https://www.openstreetmap.org/node/13093175565"
      },
      {
        "name": "Lucky Lucky Seafood Supermarket",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/14037075603",
        "osm": "https://www.openstreetmap.org/node/14037075603"
      },
      {
        "name": "Mom Supermarket",
        "place": "Westminster",
        "address": "5111 West Edinger Santa Ana CA",
        "url": "https://www.openstreetmap.org/way/242867951",
        "osm": "https://www.openstreetmap.org/way/242867951"
      },
      {
        "name": "Mỹ Thuận Market",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/4855341167",
        "osm": "https://www.openstreetmap.org/node/4855341167"
      },
      {
        "name": "Northgate Market",
        "place": "Westminster",
        "address": "770 South Harbor Boulevard Santa Ana CA",
        "url": "https://www.openstreetmap.org/way/212490904",
        "osm": "https://www.openstreetmap.org/way/212490904"
      },
      {
        "name": "Pacific Market",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/way/491258429",
        "osm": "https://www.openstreetmap.org/way/491258429"
      },
      {
        "name": "Ralphs",
        "place": "Westminster",
        "address": "12051 Euclid Street Garden Grove CA",
        "url": "https://www.openstreetmap.org/way/171261076",
        "osm": "https://www.openstreetmap.org/way/171261076"
      },
      {
        "name": "Ralphs Fresh Fare",
        "place": "Westminster",
        "address": "5241 Warner Avenue Huntington Beach CA",
        "url": "https://www.ralphs.com/stores/grocery/ca/huntington-beach/meadowlark-plaza/703/00131",
        "osm": "https://www.openstreetmap.org/node/11651200775"
      },
      {
        "name": "Saigon City Marketplace",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/259915965",
        "osm": "https://www.openstreetmap.org/node/259915965"
      },
      {
        "name": "Saigon Supermarket",
        "place": "Westminster",
        "address": "10131 Westminster Boulevard Garden Grove CA",
        "url": "https://www.openstreetmap.org/way/485761820",
        "osm": "https://www.openstreetmap.org/way/485761820"
      },
      {
        "name": "SF Supermarket",
        "place": "Westminster",
        "address": "13861 Brookhurst Street Garden Grove CA",
        "url": "https://www.shunfatsupermarket.com",
        "osm": "https://www.openstreetmap.org/node/4785624872"
      },
      {
        "name": "Smart & Final",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/5666998927",
        "osm": "https://www.openstreetmap.org/node/5666998927"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Westminster",
        "address": "9848 Chapman Avenue Garden Grove CA",
        "url": "https://www.sprouts.com/store/ca/garden-grove/446/",
        "osm": "https://www.openstreetmap.org/node/11607935098"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Westminster",
        "address": "6942 Warner Avenue Huntington Beach CA",
        "url": "https://www.sprouts.com/store/ca/huntington-beach/huntington-beach-warner-ave/",
        "osm": "https://www.openstreetmap.org/node/11651200776"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Westminster",
        "address": "17950 Magnolia Street Fountain Valley CA",
        "url": "https://www.sprouts.com/store/ca/fountain-valley/448-fountain-valley/",
        "osm": "https://www.openstreetmap.org/node/11651200777"
      },
      {
        "name": "Stater Bros.",
        "place": "Westminster",
        "address": "11085 Warner Avenue Fountain Valley CA",
        "url": "https://www.staterbros.com/stores/77",
        "osm": "https://www.openstreetmap.org/node/5674142522"
      },
      {
        "name": "Stater Bros.",
        "place": "Westminster",
        "address": "8522 Westminster Boulevard Westminster CA",
        "url": "https://www.staterbros.com/stores/27",
        "osm": "https://www.openstreetmap.org/node/8910115203"
      },
      {
        "name": "Stater Bros.",
        "place": "Westminster",
        "address": "8888 Chapman Avenue Garden Grove CA",
        "url": "https://www.staterbros.com/stores/32",
        "osm": "https://www.openstreetmap.org/node/11607935099"
      },
      {
        "name": "Stater Bros.",
        "place": "Westminster",
        "address": "7101 Warner Avenue Huntington Beach CA",
        "url": "https://www.staterbros.com/stores/148",
        "osm": "https://www.openstreetmap.org/way/675913816"
      },
      {
        "name": "T&K Food",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/4723976257",
        "osm": "https://www.openstreetmap.org/node/4723976257"
      },
      {
        "name": "Thuan Phat",
        "place": "Westminster",
        "address": "Westminster",
        "url": "https://www.openstreetmap.org/node/10102037817",
        "osm": "https://www.openstreetmap.org/node/10102037817"
      },
      {
        "name": "Trader Joe's",
        "place": "Westminster",
        "address": "5245 Katella Avenue Cypress CA",
        "url": "https://locations.traderjoes.com/ca/cypress/242/",
        "osm": "https://www.openstreetmap.org/node/11607935101"
      },
      {
        "name": "Vons",
        "place": "Westminster",
        "address": "11861 Valley View Street Garden Grove CA",
        "url": "https://local.vons.com/ca/garden-grove/11861-valley-view-st.html",
        "osm": "https://www.openstreetmap.org/way/131513451"
      },
      {
        "name": "Vons",
        "place": "Westminster",
        "address": "5922 Edinger Avenue Huntington Beach CA",
        "url": "https://local.vons.com/ca/huntington-beach/5922-edinger-ave.html",
        "osm": "https://www.openstreetmap.org/way/131542479"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Westminster",
        "address": "12840 Beach Boulevard Stanton CA",
        "url": "https://www.walmart.com/store/4134-stanton-ca",
        "osm": "https://www.openstreetmap.org/node/5315598124"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Westminster",
        "address": "10912 Katella Avenue Garden Grove CA",
        "url": "https://www.walmart.com/store/5639/garden-grove-ca/whats-new",
        "osm": "https://www.openstreetmap.org/way/171265265"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Westminster",
        "address": "11822 Gilbert Street Garden Grove CA",
        "url": "https://www.walmart.com/store/4171-garden-grove-ca",
        "osm": "https://www.openstreetmap.org/way/171261063"
      },
      {
        "name": "Whole Foods Market",
        "place": "Westminster",
        "address": "7881 Edinger Avenue Huntington Beach CA",
        "url": "https://www.wholefoodsmarket.com/stores/huntingtonbeach",
        "osm": "https://www.openstreetmap.org/node/8910125598"
      }
    ],
    "transit": [
      {
        "name": "Orange County Transportation Authority (OCTA)",
        "fare": "Một chiều $2,00 · trần Wave $4,50/ngày và $69/tháng · người cao tuổi / khuyết tật $0,75 · thanh thiếu niên 6–18 miễn phí.",
        "url": "https://www.octa.net/getting-around/bus/oc-bus/fares-and-passes/overview"
      }
    ],
    "cars": [
      {
        "title": "Ford 150 CNG",
        "price": 2000.0,
        "priceLabel": "$2,000",
        "location": "Huntington Beach",
        "url": "https://www.craigslist.org/view/d/huntington-beach-ford-150-cng/pKjtb5y1AMhm25yX4ontuP",
        "thumbnail": "https://images.craigslist.org/00W0W_amldHSy5MjU_0t20CI_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2013 Chevy Volt, fully loaded",
        "price": 3950.0,
        "priceLabel": "$3,950",
        "location": "Irvine",
        "url": "https://www.craigslist.org/view/d/irvine-2013-chevy-volt-fully-loaded/8KXDVzzvFYCDKAtkEYd4zt",
        "thumbnail": "https://images.craigslist.org/01212_6zVL2BYy8ad_0g006y_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2007 Hyundai Santa Fe",
        "price": 2400.0,
        "priceLabel": "$2,400",
        "location": "Gardena",
        "url": "https://www.craigslist.org/view/d/gardena-2007-hyundai-santa-fe/7prqBZtXdQhizjXTFdurmX",
        "thumbnail": "https://images.craigslist.org/00909_2NyrODZ06rK_0x20iB_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2003 Chevrolet Monte Carlo",
        "price": 5000.0,
        "priceLabel": "$5,000",
        "location": "Costa Mesa",
        "url": "https://www.craigslist.org/view/d/costa-mesa-2003-chevrolet-monte-carlo/rsBnvVF4mZ3DxVEDda14sc",
        "thumbnail": "https://images.craigslist.org/00L0L_dS9dYvqtg8q_0CI0t2_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "For sale Clean 2016 Honda Pilot AWD Elite package",
        "price": 9800.0,
        "priceLabel": "$9,800",
        "location": "Ontario",
        "url": "https://www.craigslist.org/view/d/ontario-for-sale-clean-2016-honda-pilot/9MzERfYwf3oMGJSU9pp88B",
        "thumbnail": "https://images.craigslist.org/00606_dzuxoTDU8af_0CI0t2_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "Toyota Prius 2011",
        "price": 3800.0,
        "priceLabel": "$3,800",
        "location": "El Toro",
        "url": "https://www.craigslist.org/view/d/el-toro-toyota-prius-2011/2S5wveqmrvvRPKGo3Wvwcy",
        "thumbnail": "https://images.craigslist.org/00V0V_gj0UZX26WGJ_0uY0kE_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "1999 TOYOTA 4RUNNER – 4 CYLINDER – 2WD – ONE OWNER –",
        "price": 4000.0,
        "priceLabel": "$4,000",
        "location": "Garden Grove",
        "url": "https://www.craigslist.org/view/d/garden-grove-1999-toyota-4runner/6aDhuykqDF5Kincbq8LZ5E",
        "thumbnail": "https://images.craigslist.org/00T0T_i9NZm1EOAOz_0CI0t2_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2003 toyota 4runner SR5 $3500 OBO",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Westminster",
        "url": "https://www.craigslist.org/view/d/westminster-2003-toyota-4runner-sr-obo/nZPv7yvXrfEMd5LQu5nSZs",
        "thumbnail": "https://images.craigslist.org/00k0k_iv1Cb3gnL7t_0t20CI_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2012 Kia Optima Ex GD1",
        "price": 4700.0,
        "priceLabel": "$4,700",
        "location": "El Toro",
        "url": "https://www.craigslist.org/view/d/el-toro-2012-kia-optima-ex-gd1/d5M4rqN6rw5U5ryZn3NH3z",
        "thumbnail": "https://images.craigslist.org/00505_d5T6lNl9ic8_0uY0kE_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2021 Honda HRV EX - Only 54,000 Miles - Clean Title - Clean Carfax",
        "price": 17000.0,
        "priceLabel": "$17,000",
        "location": "Midway City",
        "url": "https://www.craigslist.org/view/d/midway-city-2021-honda-hrv-ex-only/bbsv5DDwofZ932iKGaya4a",
        "thumbnail": "https://images.craigslist.org/00C0C_lUOUDy6lV2_0nm0hw_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2016 Lexus NX200T Low Miles - Clean Title - Clean Carfax - Excellent",
        "price": 17950.0,
        "priceLabel": "$17,950",
        "location": "Midway City",
        "url": "https://www.craigslist.org/view/d/midway-city-2016-lexus-nx200t-low-miles/m2b1nGDcYE6qdLSFhZc8pc",
        "thumbnail": "https://images.craigslist.org/00H0H_fNAunoVNjAX_0nm0hw_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      },
      {
        "title": "2008 Toyota Truck Tacoma TRD Sport 4Door 2nd Owner 12Year",
        "price": 17000.0,
        "priceLabel": "$17,000",
        "location": "Fountain Valley",
        "url": "https://www.craigslist.org/view/d/fountain-valley-2008-toyota-truck/4CiDQhDsvzxmJpvQE5uo9X",
        "thumbnail": "https://images.craigslist.org/01111_3LWfYknPEiB_0CI0t2_600x450.jpg",
        "site": "orangecounty",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://orangecounty.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "orangecounty"
  },
  "CA:San Jose": {
    "weather": {
      "station": "USW00023293",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00023293&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 59.3,
      "summerF": 68.9,
      "autumnF": 63.1,
      "winterF": 51.5,
      "currentF": 53.6,
      "currentText": "Mostly Clear",
      "currentStation": "KSJC",
      "currentStationName": "San Jose, San Jose International Airport",
      "currentUrl": "https://api.weather.gov/stations/KSJC/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "99 Ranch Market",
        "place": "San Jose",
        "address": "338 Barber Lane Milpitas CA",
        "url": "https://www.99ranch.com/stores/milpitas-california",
        "osm": "https://www.openstreetmap.org/node/1700616945"
      },
      {
        "name": "99 Ranch Market",
        "place": "San Jose",
        "address": "1688 Hostetter Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/2235254641",
        "osm": "https://www.openstreetmap.org/node/2235254641"
      },
      {
        "name": "99 Ranch Market",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/2418420316",
        "osm": "https://www.openstreetmap.org/node/2418420316"
      },
      {
        "name": "99 Ranch Market",
        "place": "San Jose",
        "address": "10425 South De Anza Boulevard Cupertino CA",
        "url": "https://www.openstreetmap.org/node/3814942152",
        "osm": "https://www.openstreetmap.org/node/3814942152"
      },
      {
        "name": "99 Ranch Market",
        "place": "San Jose",
        "address": "925 Blossom Hill Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/9609939408",
        "osm": "https://www.openstreetmap.org/node/9609939408"
      },
      {
        "name": "AA Perucho Oriental Mart",
        "place": "San Jose",
        "address": "1605 Flickinger Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/8455746561",
        "osm": "https://www.openstreetmap.org/node/8455746561"
      },
      {
        "name": "Aborn Oriental Market",
        "place": "San Jose",
        "address": "3321 San Felipe Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8178632128",
        "osm": "https://www.openstreetmap.org/node/8178632128"
      },
      {
        "name": "African Food and Market Plus",
        "place": "San Jose",
        "address": "1645 South Bascom Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/12941858705",
        "osm": "https://www.openstreetmap.org/node/12941858705"
      },
      {
        "name": "Apatzingan",
        "place": "San Jose",
        "address": "901 Oakland Road San Jose",
        "url": "https://www.openstreetmap.org/way/347759483",
        "osm": "https://www.openstreetmap.org/way/347759483"
      },
      {
        "name": "Apni Mandi Farmers Market",
        "place": "San Jose",
        "address": "1350 South Park Victoria Drive Milpitas CA",
        "url": "https://www.openstreetmap.org/node/5018469890",
        "osm": "https://www.openstreetmap.org/node/5018469890"
      },
      {
        "name": "Arteaga's Food Center",
        "place": "San Jose",
        "address": "204 Willow Street San Jose",
        "url": "https://www.openstreetmap.org/way/839531143",
        "osm": "https://www.openstreetmap.org/way/839531143"
      },
      {
        "name": "Arteagas Food Center",
        "place": "San Jose",
        "address": "1003 Lincoln Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/4424116803",
        "osm": "https://www.openstreetmap.org/node/4424116803"
      },
      {
        "name": "Arteagas Food Center",
        "place": "San Jose",
        "address": "2103 Scott Boulevard Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/8415988457",
        "osm": "https://www.openstreetmap.org/node/8415988457"
      },
      {
        "name": "Artega's",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/14195995828",
        "osm": "https://www.openstreetmap.org/node/14195995828"
      },
      {
        "name": "Baraka Market",
        "place": "San Jose",
        "address": "101 East El Camino Real Sunnyvale CA",
        "url": "https://www.openstreetmap.org/node/2287108553",
        "osm": "https://www.openstreetmap.org/node/2287108553"
      },
      {
        "name": "Bharat Bazaar",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/3640211825",
        "osm": "https://www.openstreetmap.org/node/3640211825"
      },
      {
        "name": "Cardenas",
        "place": "San Jose",
        "address": "320 North Capitol Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/5125341638",
        "osm": "https://www.openstreetmap.org/node/5125341638"
      },
      {
        "name": "Cardenas",
        "place": "San Jose",
        "address": "1070 South White Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/7571543302",
        "osm": "https://www.openstreetmap.org/node/7571543302"
      },
      {
        "name": "Cardenas",
        "place": "San Jose",
        "address": "235 East Julian Street San Jose CA",
        "url": "https://locations.cardenasmarkets.com/ll/us/ca/san-jose/235-e-julian-st/",
        "osm": "https://www.openstreetmap.org/way/345802569"
      },
      {
        "name": "Cardenas",
        "place": "San Jose",
        "address": "1745 Story Road San Jose",
        "url": "https://www.openstreetmap.org/way/973202237",
        "osm": "https://www.openstreetmap.org/way/973202237"
      },
      {
        "name": "Chaparral Supermarket",
        "place": "San Jose",
        "address": "1001 East Santa Clara Street San Jose",
        "url": "https://www.openstreetmap.org/way/39020219",
        "osm": "https://www.openstreetmap.org/way/39020219"
      },
      {
        "name": "Chavez Supermarket",
        "place": "San Jose",
        "address": "2327 McKee Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/6383699035",
        "osm": "https://www.openstreetmap.org/node/6383699035"
      },
      {
        "name": "Chavez Supermarket",
        "place": "San Jose",
        "address": "2926 Aborn Square San Jose CA",
        "url": "https://www.openstreetmap.org/node/6965787511",
        "osm": "https://www.openstreetmap.org/node/6965787511"
      },
      {
        "name": "Chavez Supermarket",
        "place": "San Jose",
        "address": "646 Blossom Hill Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8180652989",
        "osm": "https://www.openstreetmap.org/node/8180652989"
      },
      {
        "name": "Chavez Supermarket",
        "place": "San Jose",
        "address": "666 North Fair Oaks Avenue San Jose",
        "url": "https://www.openstreetmap.org/way/255737621",
        "osm": "https://www.openstreetmap.org/way/255737621"
      },
      {
        "name": "Chavez Supermarket",
        "place": "San Jose",
        "address": "2670 Monterey Road San Jose",
        "url": "https://www.openstreetmap.org/way/357297900",
        "osm": "https://www.openstreetmap.org/way/357297900"
      },
      {
        "name": "Coconut Hill",
        "place": "San Jose",
        "address": "3325 San Felipe Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8759077373",
        "osm": "https://www.openstreetmap.org/node/8759077373"
      },
      {
        "name": "Coconut Hill Indian Grocery",
        "place": "San Jose",
        "address": "1261 East Calaveras Boulevard San Jose",
        "url": "https://www.openstreetmap.org/node/9835057217",
        "osm": "https://www.openstreetmap.org/node/9835057217"
      },
      {
        "name": "Conasuper",
        "place": "San Jose",
        "address": "3826 Seven Trees Boulevard San Jose CA",
        "url": "https://www.openstreetmap.org/node/8053207416",
        "osm": "https://www.openstreetmap.org/node/8053207416"
      },
      {
        "name": "dd's Discounts",
        "place": "San Jose",
        "address": "1792 Southwest Expressway San Jose",
        "url": "https://ddsdiscounts.com/",
        "osm": "https://www.openstreetmap.org/node/4709221189"
      },
      {
        "name": "Desi Fresh Halal Meat & Grocery",
        "place": "San Jose",
        "address": "4481 Stevens Creek Boulevard Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/8406818426",
        "osm": "https://www.openstreetmap.org/node/8406818426"
      },
      {
        "name": "Eataly",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.eataly.com/us_en/stores/silicon-valley/",
        "osm": "https://www.openstreetmap.org/node/10160532358"
      },
      {
        "name": "Eataly",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/11927617748",
        "osm": "https://www.openstreetmap.org/node/11927617748"
      },
      {
        "name": "Etminan Market",
        "place": "San Jose",
        "address": "1373 Kooser Road San Jose",
        "url": "https://www.openstreetmap.org/node/8944478206",
        "osm": "https://www.openstreetmap.org/node/8944478206"
      },
      {
        "name": "Fatima Bazaar",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://fatimabazaar.com/",
        "osm": "https://www.openstreetmap.org/node/9251272890"
      },
      {
        "name": "Fiesta Market",
        "place": "San Jose",
        "address": "110 Dempsey Road Milpitas CA",
        "url": "https://www.openstreetmap.org/node/8262966502",
        "osm": "https://www.openstreetmap.org/node/8262966502"
      },
      {
        "name": "Five Spice Indian Grocery",
        "place": "San Jose",
        "address": "680 River Oaks Parkway San Jose CA",
        "url": "https://five-spice-indian-grocery.square.site",
        "osm": "https://www.openstreetmap.org/node/13661059908"
      },
      {
        "name": "FoodMaxx",
        "place": "San Jose",
        "address": "3705 El Camino Real Santa Clara CA",
        "url": "https://foodmaxx.com/stores/422",
        "osm": "https://www.openstreetmap.org/node/309331540"
      },
      {
        "name": "FoodMaxx",
        "place": "San Jose",
        "address": "5510 Monterey Road San Jose",
        "url": "https://www.openstreetmap.org/node/1161981912",
        "osm": "https://www.openstreetmap.org/node/1161981912"
      },
      {
        "name": "FoodMaxx",
        "place": "San Jose",
        "address": "1539 Parkmoor Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/2388067817",
        "osm": "https://www.openstreetmap.org/node/2388067817"
      },
      {
        "name": "FoodMaxx",
        "place": "San Jose",
        "address": "1972 Tully Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8505350807",
        "osm": "https://www.openstreetmap.org/node/8505350807"
      },
      {
        "name": "FoodMaxx",
        "place": "San Jose",
        "address": "3002 Story Road San Jose CA",
        "url": "https://www.foodmaxx.com/stores/story-rd-491/6707",
        "osm": "https://www.openstreetmap.org/way/239401342"
      },
      {
        "name": "Fresco Supermarket",
        "place": "San Jose",
        "address": "2217 Quimby Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/38942561",
        "osm": "https://www.openstreetmap.org/way/38942561"
      },
      {
        "name": "Garudas Indian Market",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/14246828805",
        "osm": "https://www.openstreetmap.org/node/14246828805"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "1665 Foxworthy Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/1925610616",
        "osm": "https://www.openstreetmap.org/node/1925610616"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "272 East Santa Clara Street San Jose CA",
        "url": "https://www.openstreetmap.org/node/2620441931",
        "osm": "https://www.openstreetmap.org/node/2620441931"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "215 West Calaveras Boulevard Milpitas CA",
        "url": "https://www.openstreetmap.org/node/5080242674",
        "osm": "https://www.openstreetmap.org/node/5080242674"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "3140 Williams Road San Jose",
        "url": "https://www.openstreetmap.org/node/8961847662",
        "osm": "https://www.openstreetmap.org/node/8961847662"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "331 North Capitol Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/9576665818",
        "osm": "https://www.openstreetmap.org/node/9576665818"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/10951060817",
        "osm": "https://www.openstreetmap.org/node/10951060817"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "1180 North Fair Oaks Avenue Sunnyvale CA",
        "url": "https://www.openstreetmap.org/way/197474303",
        "osm": "https://www.openstreetmap.org/way/197474303"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "2300 Monterey Road San Jose",
        "url": "https://www.openstreetmap.org/way/227074023",
        "osm": "https://www.openstreetmap.org/way/227074023"
      },
      {
        "name": "Grocery Outlet",
        "place": "San Jose",
        "address": "3520 Homestead Road Santa Clara CA",
        "url": "https://www.openstreetmap.org/way/258200674",
        "osm": "https://www.openstreetmap.org/way/258200674"
      },
      {
        "name": "Guadalajara Market",
        "place": "San Jose",
        "address": "829 Borregas Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/4330348989",
        "osm": "https://www.openstreetmap.org/node/4330348989"
      },
      {
        "name": "H Mart",
        "place": "San Jose",
        "address": "1710 Oakland Road San Jose",
        "url": "https://www.hmart.com",
        "osm": "https://www.openstreetmap.org/node/5780848800"
      },
      {
        "name": "H Mart",
        "place": "San Jose",
        "address": "1179 South De Anza Boulevard San Jose CA",
        "url": "https://www.openstreetmap.org/way/114059853",
        "osm": "https://www.openstreetmap.org/way/114059853"
      },
      {
        "name": "Halal Market",
        "place": "San Jose",
        "address": "583 Saratoga Avenue Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/8178588514",
        "osm": "https://www.openstreetmap.org/node/8178588514"
      },
      {
        "name": "Halal Meats",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/10160036924",
        "osm": "https://www.openstreetmap.org/node/10160036924"
      },
      {
        "name": "Hankook Supermarket",
        "place": "San Jose",
        "address": "1092 East El Camino Real Sunnyvale CA",
        "url": "https://www.hankooksupermarket.com/",
        "osm": "https://www.openstreetmap.org/node/2658424321"
      },
      {
        "name": "Hashi Market",
        "place": "San Jose",
        "address": "20558 Stevens Creek Boulevard Cupertino CA",
        "url": "https://www.hashimarket.com/",
        "osm": "https://www.openstreetmap.org/node/3814942165"
      },
      {
        "name": "Hashi Market",
        "place": "San Jose",
        "address": "25 North Milpitas Boulevard Milpitas CA",
        "url": "https://www.hashimarket.com/blank",
        "osm": "https://www.openstreetmap.org/node/6681812689"
      },
      {
        "name": "India Cash & Carry",
        "place": "San Jose",
        "address": "1032 East El Camino Real Sunnyvale CA",
        "url": "https://www.openstreetmap.org/node/266630158",
        "osm": "https://www.openstreetmap.org/node/266630158"
      },
      {
        "name": "India Cash & Carry",
        "place": "San Jose",
        "address": "1138 South De Anza Boulevard San Jose",
        "url": "https://www.openstreetmap.org/node/7757334646",
        "osm": "https://www.openstreetmap.org/node/7757334646"
      },
      {
        "name": "India Metro Hypermarket",
        "place": "San Jose",
        "address": "699 East Calaveras Boulevard Milpitas CA",
        "url": "https://m.facebook.com/100083450838029/",
        "osm": "https://www.openstreetmap.org/node/10555336001"
      },
      {
        "name": "Indian Market",
        "place": "San Jose",
        "address": "899 East El Camino Real Sunnyvale CA",
        "url": "https://www.openstreetmap.org/node/2663431533",
        "osm": "https://www.openstreetmap.org/node/2663431533"
      },
      {
        "name": "Indian Market",
        "place": "San Jose",
        "address": "380 South Main Street Milpitas CA",
        "url": "https://www.openstreetmap.org/node/10760296576",
        "osm": "https://www.openstreetmap.org/node/10760296576"
      },
      {
        "name": "Indo-Pak Halal Market",
        "place": "San Jose",
        "address": "1729 Berryessa Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/7111430533",
        "osm": "https://www.openstreetmap.org/node/7111430533"
      },
      {
        "name": "International Food Bazaar",
        "place": "San Jose",
        "address": "2052 Curtner Avenue San Jose CA",
        "url": "https://www.intlfoodbazaar.com",
        "osm": "https://www.openstreetmap.org/node/1931736081"
      },
      {
        "name": "Jiffy Market",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/2494393481",
        "osm": "https://www.openstreetmap.org/node/2494393481"
      },
      {
        "name": "K Food Mall",
        "place": "San Jose",
        "address": "3330 El Camino Real Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/12582654793",
        "osm": "https://www.openstreetmap.org/node/12582654793"
      },
      {
        "name": "Kumud Groceries",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/266630161",
        "osm": "https://www.openstreetmap.org/node/266630161"
      },
      {
        "name": "La Estrella Market",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/way/357150469",
        "osm": "https://www.openstreetmap.org/way/357150469"
      },
      {
        "name": "La Plaza",
        "place": "San Jose",
        "address": "3065 McKee Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/10996455315",
        "osm": "https://www.openstreetmap.org/node/10996455315"
      },
      {
        "name": "La Plaza Market",
        "place": "San Jose",
        "address": "515 McLaughlin Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/7439879249",
        "osm": "https://www.openstreetmap.org/node/7439879249"
      },
      {
        "name": "La Raza Super Market",
        "place": "San Jose",
        "address": "960 East Santa Clara Street San Jose",
        "url": "https://www.openstreetmap.org/way/357009908",
        "osm": "https://www.openstreetmap.org/way/357009908"
      },
      {
        "name": "Lakshmi Bazaar",
        "place": "San Jose",
        "address": "5154 Moorpark Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/4685660792",
        "osm": "https://www.openstreetmap.org/node/4685660792"
      },
      {
        "name": "Las Palmas",
        "place": "San Jose",
        "address": "1080 Saratoga Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/4770055625",
        "osm": "https://www.openstreetmap.org/node/4770055625"
      },
      {
        "name": "Lee's Supermarket Milpitas",
        "place": "San Jose",
        "address": "777 East Capitol Avenue Milpitas CA",
        "url": "https://www.openstreetmap.org/way/828242350",
        "osm": "https://www.openstreetmap.org/way/828242350"
      },
      {
        "name": "Lee’s Supermarket",
        "place": "San Jose",
        "address": "2889 Senter Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/497044638",
        "osm": "https://www.openstreetmap.org/way/497044638"
      },
      {
        "name": "Lion",
        "place": "San Jose",
        "address": "471 Saratoga Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/2120292072",
        "osm": "https://www.openstreetmap.org/node/2120292072"
      },
      {
        "name": "Lion Market",
        "place": "San Jose",
        "address": "1070 Story Road San Jose",
        "url": "https://lionsupermarket.com/",
        "osm": "https://www.openstreetmap.org/node/445291449"
      },
      {
        "name": "Lion Market",
        "place": "San Jose",
        "address": "1031 East Capitol Expressway San Jose CA",
        "url": "https://www.openstreetmap.org/node/3579138983",
        "osm": "https://www.openstreetmap.org/node/3579138983"
      },
      {
        "name": "Lion Supermarket",
        "place": "San Jose",
        "address": "1838 North Milpitas Boulevard Milpitas CA",
        "url": "https://www.lionsupermarket.com/",
        "osm": "https://www.openstreetmap.org/node/3213621500"
      },
      {
        "name": "Lion Supermarket",
        "place": "San Jose",
        "address": "1710 Tully Road San Jose CA",
        "url": "https://www.lionsupermarket.com/",
        "osm": "https://www.openstreetmap.org/node/3700418046"
      },
      {
        "name": "Loving Hut Vegan Supply",
        "place": "San Jose",
        "address": "2300 Zanker Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/12469569005",
        "osm": "https://www.openstreetmap.org/node/12469569005"
      },
      {
        "name": "Luck 7 Supermercado",
        "place": "San Jose",
        "address": "398 South King Road San Jose",
        "url": "https://www.openstreetmap.org/node/2510589067",
        "osm": "https://www.openstreetmap.org/node/2510589067"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "430 Blossom Hill Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/431891127",
        "osm": "https://www.openstreetmap.org/node/431891127"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "484 North Mathilda Avenue Sunnyvale CA",
        "url": "https://luckysupermarkets.com/stores/f37f906e-3b46-4968-b952-2aa7992107b3/SUNNYVALE/780/SUNNYVALE",
        "osm": "https://www.openstreetmap.org/node/487082163"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "565 West Capitol Expressway San Jose CA",
        "url": "https://www.openstreetmap.org/node/922296124",
        "osm": "https://www.openstreetmap.org/node/922296124"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "2027 Camden Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/1925626241",
        "osm": "https://www.openstreetmap.org/node/1925626241"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "6109 Meridian Avenue San Jose",
        "url": "https://www.luckysupermarkets.com/index.php?req=bins_view&id=39",
        "osm": "https://www.openstreetmap.org/node/2068009989"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "844 Blossom Hill Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/2572195811",
        "osm": "https://www.openstreetmap.org/node/2572195811"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "234 Saratoga Avenue Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/3137935930",
        "osm": "https://www.openstreetmap.org/node/3137935930"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "1675 Tully Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/3700417832",
        "osm": "https://www.openstreetmap.org/node/3700417832"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "3270 South White Road San Jose",
        "url": "http://luckysupermarket.com",
        "osm": "https://www.openstreetmap.org/node/4665254389"
      },
      {
        "name": "Lucky",
        "place": "San Jose",
        "address": "3457 McKee Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/309620808",
        "osm": "https://www.openstreetmap.org/way/309620808"
      },
      {
        "name": "Lucky 7 Supermarket",
        "place": "San Jose",
        "address": "1625 McKee Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8057328573",
        "osm": "https://www.openstreetmap.org/node/8057328573"
      },
      {
        "name": "Lunardi's",
        "place": "San Jose",
        "address": "4650 Meridian Avenue San Jose CA",
        "url": "https://www.lunardis.com/san-jose-meridian.html",
        "osm": "https://www.openstreetmap.org/node/461671351"
      },
      {
        "name": "Lunardi's",
        "place": "San Jose",
        "address": "720 Blossom Hill Road Los Gatos CA",
        "url": "https://www.openstreetmap.org/node/1680552195",
        "osm": "https://www.openstreetmap.org/node/1680552195"
      },
      {
        "name": "Lunardi's",
        "place": "San Jose",
        "address": "2666 South Bascom Avenue San Jose CA",
        "url": "https://www.lunardis.com",
        "osm": "https://www.openstreetmap.org/way/37664863"
      },
      {
        "name": "Manila Oriental Market",
        "place": "San Jose",
        "address": "2812 South White Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/6965784683",
        "osm": "https://www.openstreetmap.org/node/6965784683"
      },
      {
        "name": "Marina Foods",
        "place": "San Jose",
        "address": "10118 Bandley Drive San Jose",
        "url": "https://www.openstreetmap.org/node/3808428945",
        "osm": "https://www.openstreetmap.org/node/3808428945"
      },
      {
        "name": "Marina Grocery",
        "place": "San Jose",
        "address": "4148 Monterey Road San Jose",
        "url": "https://www.openstreetmap.org/node/1406268248",
        "osm": "https://www.openstreetmap.org/node/1406268248"
      },
      {
        "name": "Maxim Market",
        "place": "San Jose",
        "address": "955 McLaughlin Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/3560256373",
        "osm": "https://www.openstreetmap.org/node/3560256373"
      },
      {
        "name": "Maxim Market",
        "place": "San Jose",
        "address": "1930 Aborn Road San Jose",
        "url": "https://www.openstreetmap.org/node/3711324855",
        "osm": "https://www.openstreetmap.org/node/3711324855"
      },
      {
        "name": "Mega Mart",
        "place": "San Jose",
        "address": "760 East El Camino Real Sunnyvale CA",
        "url": "https://megamart-usa.com/",
        "osm": "https://www.openstreetmap.org/way/61113456"
      },
      {
        "name": "Mercado California",
        "place": "San Jose",
        "address": "5302 Monterey Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/1744636503",
        "osm": "https://www.openstreetmap.org/node/1744636503"
      },
      {
        "name": "Mi Ranchito Produce",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/4331564473",
        "osm": "https://www.openstreetmap.org/node/4331564473"
      },
      {
        "name": "Mi Ranchito Produce",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/6383660412",
        "osm": "https://www.openstreetmap.org/node/6383660412"
      },
      {
        "name": "Mi Rancho",
        "place": "San Jose",
        "address": "2806 Story Road San Jose",
        "url": "https://www.openstreetmap.org/way/779049144",
        "osm": "https://www.openstreetmap.org/way/779049144"
      },
      {
        "name": "Mi Rancho Carniceria",
        "place": "San Jose",
        "address": "1383 Kooser Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8459372449",
        "osm": "https://www.openstreetmap.org/node/8459372449"
      },
      {
        "name": "Mi Rancho Supermarket",
        "place": "San Jose",
        "address": "3840 Monterey Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/760672334",
        "osm": "https://www.openstreetmap.org/way/760672334"
      },
      {
        "name": "Middle East Foods",
        "place": "San Jose",
        "address": "26 Washington Street Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/8774017345",
        "osm": "https://www.openstreetmap.org/node/8774017345"
      },
      {
        "name": "Mitsuwa Marketplace",
        "place": "San Jose",
        "address": "675 Saratoga Avenue San Jose CA",
        "url": "https://mitsuwa.com/sj/",
        "osm": "https://www.openstreetmap.org/node/2655263941"
      },
      {
        "name": "Namaste Plaza",
        "place": "San Jose",
        "address": "1763 East Capitol Expressway San Jose CA",
        "url": "https://www.openstreetmap.org/node/3711317174",
        "osm": "https://www.openstreetmap.org/node/3711317174"
      },
      {
        "name": "Namaste Plaza",
        "place": "San Jose",
        "address": "1637 Hollenbeck Avenue Sunnyvale CA",
        "url": "https://www.openstreetmap.org/node/8735359324",
        "osm": "https://www.openstreetmap.org/node/8735359324"
      },
      {
        "name": "Namaste Plaza",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/9995709259",
        "osm": "https://www.openstreetmap.org/node/9995709259"
      },
      {
        "name": "New India Bazaar",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/487639344",
        "osm": "https://www.openstreetmap.org/node/487639344"
      },
      {
        "name": "New India Bazar",
        "place": "San Jose",
        "address": "2850 Quimby Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8583929480",
        "osm": "https://www.openstreetmap.org/node/8583929480"
      },
      {
        "name": "New India Bazar",
        "place": "San Jose",
        "address": "440 South Main Street Milpitas CA",
        "url": "https://www.openstreetmap.org/node/10602191995",
        "osm": "https://www.openstreetmap.org/node/10602191995"
      },
      {
        "name": "New Wing Yuan Market",
        "place": "San Jose",
        "address": "1139 Lawrence Expressway San Jose",
        "url": "https://www.openstreetmap.org/node/2604149621",
        "osm": "https://www.openstreetmap.org/node/2604149621"
      },
      {
        "name": "Nijiya Market",
        "place": "San Jose",
        "address": "240 Jackson Street San Jose",
        "url": "https://www.nijiya.com/stores/nca/sj",
        "osm": "https://www.openstreetmap.org/way/350497020"
      },
      {
        "name": "Nilgris Cash and Carry",
        "place": "San Jose",
        "address": "114 South Abel Street Milpitas CA",
        "url": "https://nilgiriscashandcarry.com/",
        "osm": "https://www.openstreetmap.org/node/10613546063"
      },
      {
        "name": "Nob Hill Foods",
        "place": "San Jose",
        "address": "1602 West Campbell Avenue Campbell CA",
        "url": "https://www.openstreetmap.org/node/2162262736",
        "osm": "https://www.openstreetmap.org/node/2162262736"
      },
      {
        "name": "Nob Hill Foods",
        "place": "San Jose",
        "address": "6061 Snell Avenue San Jose CA",
        "url": "https://www.raleys.com/store/635",
        "osm": "https://www.openstreetmap.org/node/2607378267"
      },
      {
        "name": "Nob Hill Foods",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/3272065315",
        "osm": "https://www.openstreetmap.org/node/3272065315"
      },
      {
        "name": "Nob Hill Foods",
        "place": "San Jose",
        "address": "3555 Monroe Street Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/8455769426",
        "osm": "https://www.openstreetmap.org/node/8455769426"
      },
      {
        "name": "Oakmont Produce Market",
        "place": "San Jose",
        "address": "19944 Homestead Road Cupertino CA",
        "url": "https://www.openstreetmap.org/way/377386323",
        "osm": "https://www.openstreetmap.org/way/377386323"
      },
      {
        "name": "Ocean Supermarket",
        "place": "San Jose",
        "address": "2 South Park Victoria Drive Milpitas CA",
        "url": "https://www.openstreetmap.org/node/6682154727",
        "osm": "https://www.openstreetmap.org/node/6682154727"
      },
      {
        "name": "Patel Brothers",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/2195192134",
        "osm": "https://www.openstreetmap.org/node/2195192134"
      },
      {
        "name": "Quality Produce",
        "place": "San Jose",
        "address": "1696 McKee Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/527139280",
        "osm": "https://www.openstreetmap.org/way/527139280"
      },
      {
        "name": "rose market",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/4370678952",
        "osm": "https://www.openstreetmap.org/node/4370678952"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "20620 West Homestead Road Cupertino CA",
        "url": "https://local.safeway.com/safeway/ca/cupertino/20620-w-homestead-rd.html",
        "osm": "https://www.openstreetmap.org/node/2856527717"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "1489 Bird Avenue San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/1489-bird-ave.html",
        "osm": "https://www.openstreetmap.org/node/4714747788"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "2980 East Capitol Expressway San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/2980-e-capitol-expy.html",
        "osm": "https://www.openstreetmap.org/node/8415974019"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "2558 Berryessa Road San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/1455-berryessa-rd.html",
        "osm": "https://www.openstreetmap.org/node/8715367042"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "1305 South Winchester Boulevard San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/1305-s-winchester-blvd.html",
        "osm": "https://www.openstreetmap.org/node/11595494905"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "950 West Hamilton Avenue Campbell CA",
        "url": "https://local.safeway.com/safeway/ca/campbell/950-w-hamilton-ave.html",
        "osm": "https://www.openstreetmap.org/node/11648313285"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "1300 West San Carlos Street San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/1300-w-san-carlos-st.html",
        "osm": "https://www.openstreetmap.org/way/31262546"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "150 East El Camino Real Sunnyvale CA",
        "url": "https://local.safeway.com/safeway/ca/sunnyvale/150-e-el-camino-real.html",
        "osm": "https://www.openstreetmap.org/way/238699216"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "785 East El Camino Real Sunnyvale CA",
        "url": "https://local.safeway.com/safeway/ca/sunnyvale/785-e-el-camino-real.html",
        "osm": "https://www.openstreetmap.org/way/238699879"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "1663 Branham Lane San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/1663-branham-ln.html",
        "osm": "https://www.openstreetmap.org/way/239400356"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "2558 Berryessa Road San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/2558-berryessa-rd.html",
        "osm": "https://www.openstreetmap.org/way/239710417"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "6132 Bollinger Road San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/6150-bollinger-rd.html",
        "osm": "https://www.openstreetmap.org/way/239712120"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "6477 Almaden Expressway San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/6477-almaden-expwy.html",
        "osm": "https://www.openstreetmap.org/way/239712855"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "179 Branham Lane San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/179-branham-ln.html",
        "osm": "https://www.openstreetmap.org/way/239713688"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "4950 Almaden Expressway San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/4950-almaden-expy.html",
        "osm": "https://www.openstreetmap.org/way/239716066"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "1530 Hamilton Avenue San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/1530-hamilton-ave.html",
        "osm": "https://www.openstreetmap.org/way/239717604"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "5146 Stevens Creek Boulevard San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/5146-stevens-creek-blvd.html",
        "osm": "https://www.openstreetmap.org/way/239719276"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "2605 The Alameda Santa Clara CA",
        "url": "https://local.safeway.com/safeway/ca/santa-clara/2605-the-alameda-ave.html",
        "osm": "https://www.openstreetmap.org/way/239727558"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "2760 Homestead Road Santa Clara CA",
        "url": "https://local.safeway.com/safeway/ca/santa-clara/2760-homestead-rd.html",
        "osm": "https://www.openstreetmap.org/way/239728576"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "3970 Rivermark Plaza Santa Clara CA",
        "url": "https://local.safeway.com/safeway/ca/santa-clara/3970-rivermark-plaza.html",
        "osm": "https://www.openstreetmap.org/way/239729391"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "555 East Calaveras Boulevard Milpitas CA",
        "url": "https://local.safeway.com/safeway/ca/milpitas/555-e-calaveras-blvd.html",
        "osm": "https://www.openstreetmap.org/way/252246859"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "1500 Pollard Road Los Gatos CA",
        "url": "https://local.safeway.com/safeway/ca/los-gatos/1500-pollard-rd.html",
        "osm": "https://www.openstreetmap.org/way/252699848"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "15549 Union Avenue Los Gatos CA",
        "url": "https://local.safeway.com/safeway/ca/los-gatos/15549-union-ave.html",
        "osm": "https://www.openstreetmap.org/way/252705423"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "2341 South Winchester Boulevard Campbell CA",
        "url": "https://local.safeway.com/safeway/ca/campbell/2341-s-winchester-blvd.html",
        "osm": "https://www.openstreetmap.org/way/254305140"
      },
      {
        "name": "Safeway",
        "place": "San Jose",
        "address": "5760 Cottle Road San Jose CA",
        "url": "https://local.safeway.com/safeway/ca/san-jose/5760-cottle-rd.html",
        "osm": "https://www.openstreetmap.org/way/530667355"
      },
      {
        "name": "San Carlos Market",
        "place": "San Jose",
        "address": "1755 West San Carlos Street San Jose",
        "url": "https://www.openstreetmap.org/node/8177828784",
        "osm": "https://www.openstreetmap.org/node/8177828784"
      },
      {
        "name": "Santa Fe",
        "place": "San Jose",
        "address": "860 South White Road San Jose",
        "url": "https://www.openstreetmap.org/node/7399808758",
        "osm": "https://www.openstreetmap.org/node/7399808758"
      },
      {
        "name": "Santo Market",
        "place": "San Jose",
        "address": "245 East Taylor Street San Jose CA",
        "url": "https://santomarket.com/",
        "osm": "https://www.openstreetmap.org/way/347004931"
      },
      {
        "name": "Seafood City",
        "place": "San Jose",
        "address": "1535 Landess Avenue Milpitas CA",
        "url": "https://www.openstreetmap.org/node/8253284728",
        "osm": "https://www.openstreetmap.org/node/8253284728"
      },
      {
        "name": "Selam Market",
        "place": "San Jose",
        "address": "2294 South Bascom Avenue Campbell CA",
        "url": "https://www.openstreetmap.org/node/8419268787",
        "osm": "https://www.openstreetmap.org/node/8419268787"
      },
      {
        "name": "Senter Foods",
        "place": "San Jose",
        "address": "3975 Senter Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8052658030",
        "osm": "https://www.openstreetmap.org/node/8052658030"
      },
      {
        "name": "Slavic Shop",
        "place": "San Jose",
        "address": "1080 Saratoga Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/4770074021",
        "osm": "https://www.openstreetmap.org/node/4770074021"
      },
      {
        "name": "Smart & Final",
        "place": "San Jose",
        "address": "2065 El Camino Real Santa Clara",
        "url": "https://www.openstreetmap.org/node/611542090",
        "osm": "https://www.openstreetmap.org/node/611542090"
      },
      {
        "name": "Smart & Final",
        "place": "San Jose",
        "address": "401 Jacklin Road Milpitas CA",
        "url": "https://www.openstreetmap.org/node/1700633025",
        "osm": "https://www.openstreetmap.org/node/1700633025"
      },
      {
        "name": "Smart & Final",
        "place": "San Jose",
        "address": "1783 Hillsdale Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/1931723146",
        "osm": "https://www.openstreetmap.org/node/1931723146"
      },
      {
        "name": "Smart & Final Extra!",
        "place": "San Jose",
        "address": "1180 South King Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/37928552",
        "osm": "https://www.openstreetmap.org/way/37928552"
      },
      {
        "name": "Smart & Final Extra!",
        "place": "San Jose",
        "address": "1290 West San Carlos Street San Jose CA",
        "url": "https://www.openstreetmap.org/way/598416592",
        "osm": "https://www.openstreetmap.org/way/598416592"
      },
      {
        "name": "Spice Valley Groceries",
        "place": "San Jose",
        "address": "375 Saratoga Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/9590491979",
        "osm": "https://www.openstreetmap.org/node/9590491979"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "111 East El Camino Real Sunnyvale CA",
        "url": "https://www.sprouts.com/store/ca/sunnyvale/e-el-camino-real/",
        "osm": "https://www.openstreetmap.org/node/343600298"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "5205 Prospect Road San Jose CA",
        "url": "https://www.sprouts.com/store/ca/san-jose/san-jose-prospect-rd/",
        "osm": "https://www.openstreetmap.org/node/2162251896"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "2060 El Camino Real Santa Clara CA",
        "url": "https://www.sprouts.com/store/ca/santa-clara/el-camino-real-2/",
        "osm": "https://www.openstreetmap.org/node/3379039894"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "615 Coleman Avenue San Jose CA",
        "url": "https://www.sprouts.com/store/ca/san-jose/coleman-ave/",
        "osm": "https://www.openstreetmap.org/node/3676933244"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "1771 East Capitol Expressway San Jose CA",
        "url": "https://www.sprouts.com/store/ca/san-jose/san-jose-capitol-expwy/",
        "osm": "https://www.openstreetmap.org/node/3711317169"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "1130 Branham Lane San Jose CA",
        "url": "https://www.sprouts.com/store/ca/san-jose/san-jose-branham-ln/",
        "osm": "https://www.openstreetmap.org/node/4289326624"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "375 North Capitol Avenue San Jose CA",
        "url": "https://www.sprouts.com/store/ca/san-jose/n-capitol-ave/",
        "osm": "https://www.openstreetmap.org/node/7165411373"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "San Jose",
        "address": "1028 East Brokaw Road San Jose CA",
        "url": "https://www.sprouts.com/store/ca/san-jose/san-jose-brokaw-rd/",
        "osm": "https://www.openstreetmap.org/node/7307703480"
      },
      {
        "name": "Stop & Save Food Store",
        "place": "San Jose",
        "address": "1212 East Julian Street San Jose",
        "url": "https://www.openstreetmap.org/node/3624973535",
        "osm": "https://www.openstreetmap.org/node/3624973535"
      },
      {
        "name": "Stop ’n’ Save",
        "place": "San Jose",
        "address": "12304 Saratoga-Sunnyvale Road Saratoga CA",
        "url": "https://www.openstreetmap.org/way/207977152",
        "osm": "https://www.openstreetmap.org/way/207977152"
      },
      {
        "name": "Story Supermarket",
        "place": "San Jose",
        "address": "1200 Story Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/3560256861",
        "osm": "https://www.openstreetmap.org/node/3560256861"
      },
      {
        "name": "Super India",
        "place": "San Jose",
        "address": "2772 Aborn Road San Jose",
        "url": "https://www.openstreetmap.org/node/8178537930",
        "osm": "https://www.openstreetmap.org/node/8178537930"
      },
      {
        "name": "Super Kyo-po Plaza;교포마켓",
        "place": "San Jose",
        "address": "3521 Homestead Road Santa Clara CA",
        "url": "https://www.openstreetmap.org/way/258213390",
        "osm": "https://www.openstreetmap.org/way/258213390"
      },
      {
        "name": "Super Mercado El Sol",
        "place": "San Jose",
        "address": "705 North 13th Street San Jose",
        "url": "https://www.openstreetmap.org/way/355360067",
        "osm": "https://www.openstreetmap.org/way/355360067"
      },
      {
        "name": "T&T Supermarket",
        "place": "San Jose",
        "address": "1600 Saratoga Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/way/203192922",
        "osm": "https://www.openstreetmap.org/way/203192922"
      },
      {
        "name": "Taj Mahal Fresh Market",
        "place": "San Jose",
        "address": "San Jose",
        "url": "https://www.openstreetmap.org/node/5737709898",
        "osm": "https://www.openstreetmap.org/node/5737709898"
      },
      {
        "name": "Target",
        "place": "San Jose",
        "address": "1811 Hillsdale Avenue San Jose CA",
        "url": "https://www.target.com/sl/san-jose-west/324",
        "osm": "https://www.openstreetmap.org/node/1925608546"
      },
      {
        "name": "Target",
        "place": "San Jose",
        "address": "20745 Stevens Creek Boulevard Cupertino CA",
        "url": "https://www.target.com/sl/cupertino-de-anza-blvd/323",
        "osm": "https://www.openstreetmap.org/way/105823778"
      },
      {
        "name": "Thiên Thanh Market",
        "place": "San Jose",
        "address": "1080 South 10th Street San Jose CA",
        "url": "https://www.openstreetmap.org/way/350264238",
        "osm": "https://www.openstreetmap.org/way/350264238"
      },
      {
        "name": "Tiranga Super Market",
        "place": "San Jose",
        "address": "3379 El Camino Real Santa Clara CA",
        "url": "https://www.openstreetmap.org/node/8458894617",
        "osm": "https://www.openstreetmap.org/node/8458894617"
      },
      {
        "name": "Tokyo Central",
        "place": "San Jose",
        "address": "19750 Stevens Creek Boulevard Cupertino",
        "url": "https://www.openstreetmap.org/node/435104547",
        "osm": "https://www.openstreetmap.org/node/435104547"
      },
      {
        "name": "Trade Rite Market & Liquor",
        "place": "San Jose",
        "address": "1555 Alum Rock Avenue San Jose",
        "url": "http://bacalhaugrill.com/",
        "osm": "https://www.openstreetmap.org/node/3677119614"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "1875 South Bascom Avenue Campbell CA",
        "url": "https://locations.traderjoes.com/ca/campbell/73/",
        "osm": "https://www.openstreetmap.org/node/357522348"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "635 Coleman Avenue San Jose CA",
        "url": "https://locations.traderjoes.com/ca/san-jose/212/",
        "osm": "https://www.openstreetmap.org/node/373374203"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "5269 Prospect Road San Jose CA",
        "url": "https://locations.traderjoes.com/ca/san-jose/62/",
        "osm": "https://www.openstreetmap.org/node/429187144"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "15466 Los Gatos Boulevard Los Gatos CA",
        "url": "https://locations.traderjoes.com/ca/los-gatos/181/",
        "osm": "https://www.openstreetmap.org/node/1078357957"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "316 West El Camino Real Sunnyvale CA",
        "url": "https://locations.traderjoes.com/ca/sunnyvale/68/",
        "osm": "https://www.openstreetmap.org/node/2125918594"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "1306 Great Mall Parkway Milpitas CA",
        "url": "https://locations.traderjoes.com/ca/milpitas/229/",
        "osm": "https://www.openstreetmap.org/node/8416812579"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "7250 Bollinger Road San Jose CA",
        "url": "https://locations.traderjoes.com/ca/san-jose/232/",
        "osm": "https://www.openstreetmap.org/way/114059840"
      },
      {
        "name": "Trader Joe's",
        "place": "San Jose",
        "address": "5353 Almaden Expressway San Jose CA",
        "url": "https://locations.traderjoes.com/ca/san-jose/63/",
        "osm": "https://www.openstreetmap.org/way/200828487"
      },
      {
        "name": "Trinethra Supermarket",
        "place": "San Jose",
        "address": "4436 Pearl Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/12798608303",
        "osm": "https://www.openstreetmap.org/node/12798608303"
      },
      {
        "name": "Tropicana Foods",
        "place": "San Jose",
        "address": "1630 Story Road San Jose CA",
        "url": "https://www.openstreetmap.org/node/8400920137",
        "osm": "https://www.openstreetmap.org/node/8400920137"
      },
      {
        "name": "Tân Lập Supermarket",
        "place": "San Jose",
        "address": "2374 Senter Road San Jose",
        "url": "https://www.openstreetmap.org/node/3624624017",
        "osm": "https://www.openstreetmap.org/node/3624624017"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "San Jose",
        "address": "1450 Monterey Road San Jose CA",
        "url": "https://www.walmart.com/store/4174-san-jose-ca",
        "osm": "https://www.openstreetmap.org/node/5315598110"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "San Jose",
        "address": "4080 Stevens Creek Boulevard San Jose CA",
        "url": "https://www.walmart.com/store/2486-san-jose-ca",
        "osm": "https://www.openstreetmap.org/node/12616856232"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "San Jose",
        "address": "3255 Mission College Boulevard Santa Clara CA",
        "url": "https://www.walmart.com/store/3123-santa-clara-ca",
        "osm": "https://www.openstreetmap.org/way/254577755"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "San Jose",
        "address": "4055 Evergreen Village Square San Jose CA",
        "url": "https://www.walmart.com/store/3023-san-jose-ca",
        "osm": "https://www.openstreetmap.org/way/532621822"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Jose",
        "address": "777 Story Road San Jose CA",
        "url": "https://www.walmart.com/store/5435-san-jose-ca",
        "osm": "https://www.openstreetmap.org/way/28519445"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Jose",
        "address": "301 Ranch Drive Milpitas CA",
        "url": "https://www.walmart.com/store/2119-milpitas-ca",
        "osm": "https://www.openstreetmap.org/way/117455287"
      },
      {
        "name": "Walmart Supercenter",
        "place": "San Jose",
        "address": "5095 Almaden Expressway San Jose CA",
        "url": "https://www.walmart.com/store/5884-san-jose-ca",
        "osm": "https://www.openstreetmap.org/way/192181751"
      },
      {
        "name": "Western Pacific Filipino Grocery",
        "place": "San Jose",
        "address": "905A East Duane Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/2607498435",
        "osm": "https://www.openstreetmap.org/node/2607498435"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "1690 South Bascom Avenue Campbell CA",
        "url": "https://www.wholefoodsmarket.com/stores/campbell",
        "osm": "https://www.openstreetmap.org/node/357524353"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "15890 Los Gatos Boulevard Los Gatos CA",
        "url": "https://www.wholefoodsmarket.com/stores/losgatos",
        "osm": "https://www.openstreetmap.org/node/1680552206"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "150 East McKinley Avenue Sunnyvale CA",
        "url": "https://www.wholefoodsmarket.com/stores/sunnyvale",
        "osm": "https://www.openstreetmap.org/node/9231196949"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "20955 Stevens Creek Boulevard Cupertino CA",
        "url": "https://www.wholefoodsmarket.com/stores/cupertino",
        "osm": "https://www.openstreetmap.org/way/105884717"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "777 The Alameda San Jose CA",
        "url": "https://www.wholefoodsmarket.com/stores/sanjose",
        "osm": "https://www.openstreetmap.org/way/338746232"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "2732 Augustine Drive Santa Clara CA",
        "url": "https://www.wholefoodsmarket.com/stores/santaclara",
        "osm": "https://www.openstreetmap.org/way/438908869"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "1146 Blossom Hill Road San Jose CA",
        "url": "https://www.wholefoodsmarket.com/stores/blossomhill",
        "osm": "https://www.openstreetmap.org/way/750300257"
      },
      {
        "name": "Whole Foods Market",
        "place": "San Jose",
        "address": "15650 Los Gatos Boulevard Los Gatos CA",
        "url": "https://www.wholefoodsmarket.com/stores/losgatosalmaden",
        "osm": "https://www.openstreetmap.org/way/1545929091"
      },
      {
        "name": "Wolfe India Bazar",
        "place": "San Jose",
        "address": "Old San Francisco Road San Jose",
        "url": "https://www.openstreetmap.org/node/2663431885",
        "osm": "https://www.openstreetmap.org/node/2663431885"
      },
      {
        "name": "Wolfe India Bazar",
        "place": "San Jose",
        "address": "2270 South Bascom Avenue San Jose",
        "url": "https://www.openstreetmap.org/node/12784331569",
        "osm": "https://www.openstreetmap.org/node/12784331569"
      },
      {
        "name": "Zanotto's",
        "place": "San Jose",
        "address": "1421 Foxworthy Avenue San Jose",
        "url": "https://www.zanottos.com/",
        "osm": "https://www.openstreetmap.org/node/9503994847"
      },
      {
        "name": "Zanotto’s Family Market",
        "place": "San Jose",
        "address": "1970 Naglee Avenue San Jose CA",
        "url": "https://www.zanottos.com/locations",
        "osm": "https://www.openstreetmap.org/way/230601060"
      },
      {
        "name": "Đại Thành Supermarket",
        "place": "San Jose",
        "address": "1641 North Capitol Avenue San Jose CA",
        "url": "https://www.openstreetmap.org/node/5125211237",
        "osm": "https://www.openstreetmap.org/node/5125211237"
      },
      {
        "name": "Đại Thành Supermarket",
        "place": "San Jose",
        "address": "2040 Tully Road San Jose CA",
        "url": "https://www.openstreetmap.org/way/38715371",
        "osm": "https://www.openstreetmap.org/way/38715371"
      }
    ],
    "transit": [
      {
        "name": "Santa Clara Valley Transportation Authority (VTA)",
        "fare": "Người lớn một chiều $2,50 · người cao tuổi / khuyết tật / Medicare $1,25 · thanh thiếu niên 5–18 $1,25 · vé tháng người lớn $90.",
        "url": "https://www.vta.org/go/fares"
      }
    ],
    "cars": [
      {
        "title": "2021 Honda Civic Sport Touring Hatchback – $17,000 OBO",
        "price": 17000.0,
        "priceLabel": "$17,000",
        "location": "Watsonville",
        "url": "https://www.craigslist.org/view/d/watsonville-2021-honda-civic-sport/dzM6uaMkS5ywp46DZDZwFP",
        "thumbnail": "https://images.craigslist.org/00q0q_FlRzISvesR_0t20CI_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "1980 Chevrolet Camaro",
        "price": 14600.0,
        "priceLabel": "$14,600",
        "location": "Watsonville",
        "url": "https://www.craigslist.org/view/d/watsonville-1980-chevrolet-camaro/poa1SZnVq9sdZ4TpReJEBH",
        "thumbnail": "https://images.craigslist.org/00v0v_k1DKFPGXy6S_0x20oM_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2015 BMW 428i Gran Coupe xDrive –",
        "price": 12900.0,
        "priceLabel": "$12,900",
        "location": "Newark",
        "url": "https://www.craigslist.org/view/d/newark-2015-bmw-428i-gran-coupe-xdrive/hBCEGRsKUBfPuSVxBUbaHw",
        "thumbnail": "https://images.craigslist.org/00O0O_19cquzyqfqR_0qg0hw_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "Honda Pilot EX-Sport Utility 2012",
        "price": 4699.0,
        "priceLabel": "$4,699",
        "location": "San Mateo",
        "url": "https://www.craigslist.org/view/d/san-mateo-honda-pilot-ex-sport-utility/8Jd17gFGUwtBmNB5tCDnQX",
        "thumbnail": "https://images.craigslist.org/00m0m_eYvDuv71nuT_0t20CI_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2018 Mazda Mazda3 Hatchback 2.5L great conditions 91,000 miles",
        "price": 14000.0,
        "priceLabel": "$14,000",
        "location": "Santa Rosa",
        "url": "https://www.craigslist.org/view/d/santa-rosa-2018-mazda-mazda3-hatchback/cjR2phRXs9UT25m9YPgh3V",
        "thumbnail": "https://images.craigslist.org/00f0f_l2LmEEryKhJ_0CI0t9_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2010 Mercedes Benz E-350 Sport BLACK/BLACK Clean Title e350 e 350",
        "price": 6800.0,
        "priceLabel": "$6,800",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2010-mercedes-benz-350-sport/r2Ff2EgZocG3q4fBoMNc5u",
        "thumbnail": "https://images.craigslist.org/00t0t_9Fv88FNYhTI_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2019 Audi Q7 Premium Plus AWD Clean Title 7-Passenger ONLY 97K Miles",
        "price": 12900.0,
        "priceLabel": "$12,900",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2019-audi-q7-premium-plus-awd/2yHziFkBbU4gY9CXtXvu8F",
        "thumbnail": "https://images.craigslist.org/00303_eHzU6pV2RUM_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2015 Land Rover Range Rover Evoque AWD Clean Title LOW MILES Black",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2015-land-rover-range-rover/tDu7Emi7Xhdgt3h11n56sG",
        "thumbnail": "https://images.craigslist.org/01212_iCq7hbqALkY_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2018 Chrysler Pacifica Touring L Minivan 7-Passenger DVD Clean Title",
        "price": 8500.0,
        "priceLabel": "$8,500",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2018-chrysler-pacifica-touring/7rYfJhbmxcV3qdhtVLGsko",
        "thumbnail": "https://images.craigslist.org/00B0B_aaMQlYfXv6Z_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2011 Mercedes-Benz GL 350 Bluetec Diesel 7-Passenger AWD gl350 gl450",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2011-mercedes-benz-gl-350/iLTtWtMuc8YBxXoR6Jn4CW",
        "thumbnail": "https://images.craigslist.org/00P0P_8Hef1YVy6oX_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2011 BMW 328i Clean Title LOW MILES Automatic Leather 330i 325i",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2011-bmw-328i-clean-title-low/eVLpfbnXXmBC5cea5UJhU7",
        "thumbnail": "https://images.craigslist.org/01515_cgx4nRWLvYY_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      },
      {
        "title": "2011 Subaru Forester 2.5X Premium ONE OWNER Clean Title AWD Gas Saver",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Hayward",
        "url": "https://www.craigslist.org/view/d/hayward-2011-subaru-forester-25x/ciAmcBpy6je1pJVBwvpxJk",
        "thumbnail": "https://images.craigslist.org/00e0e_ayiLMXViddI_0CI0t2_600x450.jpg",
        "site": "sfbay",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://sfbay.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "sfbay"
  },
  "CA:Sacramento": {
    "weather": {
      "station": "USW00023232",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00023232&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.3,
      "summerF": 74.5,
      "autumnF": 63.6,
      "winterF": 48.8,
      "currentF": 42.8,
      "currentText": "Fog/Mist",
      "currentStation": "KSAC",
      "currentStationName": "Sacramento Executive Airport",
      "currentUrl": "https://api.weather.gov/stations/KSAC/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "99 Ranch Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/2143340383",
        "osm": "https://www.openstreetmap.org/node/2143340383"
      },
      {
        "name": "A & A Supermarket",
        "place": "Sacramento",
        "address": "6545 Stockton Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9484958721",
        "osm": "https://www.openstreetmap.org/node/9484958721"
      },
      {
        "name": "Asian Food Center",
        "place": "Sacramento",
        "address": "3011 Broadway Sacramento CA",
        "url": "https://www.openstreetmap.org/node/5756910436",
        "osm": "https://www.openstreetmap.org/node/5756910436"
      },
      {
        "name": "Babylon City Market",
        "place": "Sacramento",
        "address": "1745 Watt Avenue Sacramento CA",
        "url": "https://www.openstreetmap.org/way/403721314",
        "osm": "https://www.openstreetmap.org/way/403721314"
      },
      {
        "name": "Barg Afghan Market & Restaurants",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/12877885139",
        "osm": "https://www.openstreetmap.org/node/12877885139"
      },
      {
        "name": "Bel Air",
        "place": "Sacramento",
        "address": "1301 Florin Road Sacramento",
        "url": "https://www.openstreetmap.org/node/2085502813",
        "osm": "https://www.openstreetmap.org/node/2085502813"
      },
      {
        "name": "Bel Air",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/2116536659",
        "osm": "https://www.openstreetmap.org/node/2116536659"
      },
      {
        "name": "Bel Air",
        "place": "Sacramento",
        "address": "3250 Arena Boulevard Sacramento",
        "url": "https://www.openstreetmap.org/way/190861802",
        "osm": "https://www.openstreetmap.org/way/190861802"
      },
      {
        "name": "Bel Air",
        "place": "Sacramento",
        "address": "4320 Arden Way Sacramento CA",
        "url": "https://www.raleys.com/store/502",
        "osm": "https://www.openstreetmap.org/way/403731771"
      },
      {
        "name": "Bel Air",
        "place": "Sacramento",
        "address": "6231 Fruitridge Road Sacramento CA",
        "url": "https://www.openstreetmap.org/way/1071339368",
        "osm": "https://www.openstreetmap.org/way/1071339368"
      },
      {
        "name": "Bel Air Supermarket",
        "place": "Sacramento",
        "address": "7465 Rush River Drive Sacramento CA",
        "url": "https://www.openstreetmap.org/node/761843487",
        "osm": "https://www.openstreetmap.org/node/761843487"
      },
      {
        "name": "Berëzka European Market",
        "place": "Sacramento",
        "address": "958 Sacramento Avenue Sacramento",
        "url": "https://www.openstreetmap.org/node/14507370101",
        "osm": "https://www.openstreetmap.org/node/14507370101"
      },
      {
        "name": "BESAME MUCHO MARKET",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/way/700916195",
        "osm": "https://www.openstreetmap.org/way/700916195"
      },
      {
        "name": "Compton's Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/7207426198",
        "osm": "https://www.openstreetmap.org/node/7207426198"
      },
      {
        "name": "Corti Brothers",
        "place": "Sacramento",
        "address": "5810 Folsom Boulevard Sacramento CA",
        "url": "http://cortibrothers.com",
        "osm": "https://www.openstreetmap.org/node/5794960573"
      },
      {
        "name": "East Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/11378365216",
        "osm": "https://www.openstreetmap.org/node/11378365216"
      },
      {
        "name": "Elliott's Natural Foods",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/9854064698",
        "osm": "https://www.openstreetmap.org/node/9854064698"
      },
      {
        "name": "Eshan Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/10179988713",
        "osm": "https://www.openstreetmap.org/node/10179988713"
      },
      {
        "name": "Fiji Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/6755477913",
        "osm": "https://www.openstreetmap.org/node/6755477913"
      },
      {
        "name": "Food 4 Less",
        "place": "Sacramento",
        "address": "4551 Mack Road Sacramento CA",
        "url": "https://www.openstreetmap.org/node/1712260517",
        "osm": "https://www.openstreetmap.org/node/1712260517"
      },
      {
        "name": "Food Source",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/2562275944",
        "osm": "https://www.openstreetmap.org/node/2562275944"
      },
      {
        "name": "FoodCo",
        "place": "Sacramento",
        "address": "3625 Northgate Boulevard Sacramento",
        "url": "https://95834",
        "osm": "https://www.openstreetmap.org/node/2062508419"
      },
      {
        "name": "FoodMaxx",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/2617825633",
        "osm": "https://www.openstreetmap.org/node/2617825633"
      },
      {
        "name": "FoodMaxx",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/6764001241",
        "osm": "https://www.openstreetmap.org/node/6764001241"
      },
      {
        "name": "Foods Co",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/5855350646",
        "osm": "https://www.openstreetmap.org/node/5855350646"
      },
      {
        "name": "Goldstar Supermarket",
        "place": "Sacramento",
        "address": "5803 Stockton Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9484980752",
        "osm": "https://www.openstreetmap.org/node/9484980752"
      },
      {
        "name": "Grocery Outlet",
        "place": "Sacramento",
        "address": "6419 Riverside Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/4344001952",
        "osm": "https://www.openstreetmap.org/node/4344001952"
      },
      {
        "name": "Grocery Outlet",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/5805622845",
        "osm": "https://www.openstreetmap.org/node/5805622845"
      },
      {
        "name": "Grocery Outlet",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/9027612526",
        "osm": "https://www.openstreetmap.org/node/9027612526"
      },
      {
        "name": "Grocery Outlet",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/11721667608",
        "osm": "https://www.openstreetmap.org/node/11721667608"
      },
      {
        "name": "Grocery Outlet",
        "place": "Sacramento",
        "address": "845 Harbor Boulevard West Sacramento CA",
        "url": "https://www.openstreetmap.org/way/120651489",
        "osm": "https://www.openstreetmap.org/way/120651489"
      },
      {
        "name": "Grocery Outlet",
        "place": "Sacramento",
        "address": "1700 Capitol Avenue Sacramento",
        "url": "https://www.groceryoutlet.com/store-locator?store_location=95816",
        "osm": "https://www.openstreetmap.org/way/305777095"
      },
      {
        "name": "Indian Groceries",
        "place": "Sacramento",
        "address": "2000 Club Center Drive Sacramento",
        "url": "http://sacramentoindiangroceries.com/",
        "osm": "https://www.openstreetmap.org/node/2583206999"
      },
      {
        "name": "Indian Grocery Outlet",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/8934828261",
        "osm": "https://www.openstreetmap.org/node/8934828261"
      },
      {
        "name": "Indian Supermarket",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/10981579446",
        "osm": "https://www.openstreetmap.org/node/10981579446"
      },
      {
        "name": "Khw Moos Pheeb",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/14178236145",
        "osm": "https://www.openstreetmap.org/node/14178236145"
      },
      {
        "name": "King's Supermarkets",
        "place": "Sacramento",
        "address": "400 El Camino Avenue Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9485082862",
        "osm": "https://www.openstreetmap.org/node/9485082862"
      },
      {
        "name": "La Esperanza Supermarket",
        "place": "Sacramento",
        "address": "5040 Franklin Boulevard Sacramento",
        "url": "https://laesperanzaca.com/",
        "osm": "https://www.openstreetmap.org/node/9485067081"
      },
      {
        "name": "La Superior Mercados",
        "place": "Sacramento",
        "address": "2210 Northgate Boulevard Sacramento CA",
        "url": "https://www.lasuperiormercados.com/",
        "osm": "https://www.openstreetmap.org/node/9484917004"
      },
      {
        "name": "La Superior Mercados",
        "place": "Sacramento",
        "address": "4940 Stockton Boulevard Sacramento CA",
        "url": "https://lasuperiorfoods.com/",
        "osm": "https://www.openstreetmap.org/node/9485069140"
      },
      {
        "name": "La Superior Mercados",
        "place": "Sacramento",
        "address": "4604 Franklin Boulevard Sacramento CA",
        "url": "https://www.lasuperiormercados.com/",
        "osm": "https://www.openstreetmap.org/node/9485106909"
      },
      {
        "name": "La Victoria Supermercado",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/5309751258",
        "osm": "https://www.openstreetmap.org/node/5309751258"
      },
      {
        "name": "Mercado Loco",
        "place": "Sacramento",
        "address": "3049 West Capitol Avenue West Sacramento CA",
        "url": "https://www.openstreetmap.org/node/2120443743",
        "osm": "https://www.openstreetmap.org/node/2120443743"
      },
      {
        "name": "Mi Rancho Supermercado",
        "place": "Sacramento",
        "address": "2355 Florin Road Sacramento CA",
        "url": "https://www.miranchosupermercado.com/",
        "osm": "https://www.openstreetmap.org/node/9485015490"
      },
      {
        "name": "Mi Tierra",
        "place": "Sacramento",
        "address": "8484 Florin Road Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9484965367",
        "osm": "https://www.openstreetmap.org/node/9484965367"
      },
      {
        "name": "Natraj Indian Foods",
        "place": "Sacramento",
        "address": "4301 Truxel Road Sacramento",
        "url": "https://www.openstreetmap.org/node/2583207782",
        "osm": "https://www.openstreetmap.org/node/2583207782"
      },
      {
        "name": "New Asia Super Market",
        "place": "Sacramento",
        "address": "6418 Stockton Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9485004159",
        "osm": "https://www.openstreetmap.org/node/9485004159"
      },
      {
        "name": "Nugget Market",
        "place": "Sacramento",
        "address": "2000 West Sacramento CA",
        "url": "https://www.nuggetmarket.com/locations/west-sacramento/",
        "osm": "https://www.openstreetmap.org/way/120610528"
      },
      {
        "name": "Nugget Markets",
        "place": "Sacramento",
        "address": "1040 Florin Road Sacramento CA",
        "url": "https://www.nuggetmarket.com/locations/florin-sacramento/",
        "osm": "https://www.openstreetmap.org/node/761845564"
      },
      {
        "name": "Oak Park Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/13535568120",
        "osm": "https://www.openstreetmap.org/node/13535568120"
      },
      {
        "name": "Oto's Marketplace",
        "place": "Sacramento",
        "address": "4990 Freeport Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/4489792574",
        "osm": "https://www.openstreetmap.org/node/4489792574"
      },
      {
        "name": "Pita",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/13522913087",
        "osm": "https://www.openstreetmap.org/node/13522913087"
      },
      {
        "name": "Pothong Market",
        "place": "Sacramento",
        "address": "3540 Norwood Avenue Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9485051382",
        "osm": "https://www.openstreetmap.org/node/9485051382"
      },
      {
        "name": "R&H Distressed Properties - Sacramento",
        "place": "Sacramento",
        "address": "2390 Fruitridge Road Sacramento CA",
        "url": "https://www.rhdistressed.com/",
        "osm": "https://www.openstreetmap.org/node/13254398223"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/2031483845",
        "osm": "https://www.openstreetmap.org/node/2031483845"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/3748087527",
        "osm": "https://www.openstreetmap.org/node/3748087527"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "8391 Folsom Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/6562384112",
        "osm": "https://www.openstreetmap.org/node/6562384112"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "4690 Freeport Boulevard Sacramento CA",
        "url": "http://Raleys.com",
        "osm": "https://www.openstreetmap.org/node/8777686511"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/9987580601",
        "osm": "https://www.openstreetmap.org/node/9987580601"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "1601 West Capitol Avenue West Sacramento CA",
        "url": "https://www.openstreetmap.org/way/120651926",
        "osm": "https://www.openstreetmap.org/way/120651926"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/way/558138965",
        "osm": "https://www.openstreetmap.org/way/558138965"
      },
      {
        "name": "Raley's",
        "place": "Sacramento",
        "address": "3518 Marconi Avenue Sacramento CA",
        "url": "https://www.openstreetmap.org/way/1074695873",
        "osm": "https://www.openstreetmap.org/way/1074695873"
      },
      {
        "name": "Rancho San Miguel Markets",
        "place": "Sacramento",
        "address": "4401 Broadway Sacramento CA",
        "url": "https://www.openstreetmap.org/node/2617822805",
        "osm": "https://www.openstreetmap.org/node/2617822805"
      },
      {
        "name": "Sacramento Natural Foods Co-op",
        "place": "Sacramento",
        "address": "2820 R Street Sacramento CA",
        "url": "https://www.sac.coop/",
        "osm": "https://www.openstreetmap.org/way/620726973"
      },
      {
        "name": "Safeway",
        "place": "Sacramento",
        "address": "3680 Crocker Drive Sacramento CA",
        "url": "https://local.safeway.com/safeway/ca/sacramento/3680-crocker-dr.html",
        "osm": "https://www.openstreetmap.org/node/9485113720"
      },
      {
        "name": "Safeway",
        "place": "Sacramento",
        "address": "1025 Alhambra Boulevard Sacramento CA",
        "url": "https://local.safeway.com/safeway/ca/sacramento/1025-alhambra-blvd.html",
        "osm": "https://www.openstreetmap.org/way/198423273"
      },
      {
        "name": "Safeway",
        "place": "Sacramento",
        "address": "2851 Del Paso Road Sacramento CA",
        "url": "https://local.safeway.com/safeway/ca/sacramento/2851-del-paso-rd.html",
        "osm": "https://www.openstreetmap.org/way/239964409"
      },
      {
        "name": "Safeway",
        "place": "Sacramento",
        "address": "1814 19th Street Sacramento CA",
        "url": "https://local.safeway.com/safeway/ca/sacramento/1814-19th-st.html",
        "osm": "https://www.openstreetmap.org/way/239964949"
      },
      {
        "name": "Safeway",
        "place": "Sacramento",
        "address": "424 Howe Avenue Sacramento CA",
        "url": "https://local.safeway.com/safeway/ca/sacramento/424-howe-ave.html",
        "osm": "https://www.openstreetmap.org/way/239968530"
      },
      {
        "name": "Safeway",
        "place": "Sacramento",
        "address": "3320 Arden Way Sacramento CA",
        "url": "https://local.safeway.com/safeway/ca/sacramento/3320-arden-way.html",
        "osm": "https://www.openstreetmap.org/way/239968985"
      },
      {
        "name": "Save Mart",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/5794960560",
        "osm": "https://www.openstreetmap.org/node/5794960560"
      },
      {
        "name": "Save Mart",
        "place": "Sacramento",
        "address": "9137 Kiefer Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9717017525",
        "osm": "https://www.openstreetmap.org/node/9717017525"
      },
      {
        "name": "Save Mart",
        "place": "Sacramento",
        "address": "Sacramento CA",
        "url": "https://www.openstreetmap.org/way/615997649",
        "osm": "https://www.openstreetmap.org/way/615997649"
      },
      {
        "name": "SF Supermarket",
        "place": "Sacramento",
        "address": "6930 Sacramento",
        "url": "https://www.openstreetmap.org/node/2047684786",
        "osm": "https://www.openstreetmap.org/node/2047684786"
      },
      {
        "name": "SF Supermarket",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/2103501933",
        "osm": "https://www.openstreetmap.org/node/2103501933"
      },
      {
        "name": "SF Supermarket",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/5778410512",
        "osm": "https://www.openstreetmap.org/node/5778410512"
      },
      {
        "name": "Shan Market",
        "place": "Sacramento",
        "address": "2309 Northgate Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/6534451134",
        "osm": "https://www.openstreetmap.org/node/6534451134"
      },
      {
        "name": "Smart & Final",
        "place": "Sacramento",
        "address": "3315 Northgate Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/5276287053",
        "osm": "https://www.openstreetmap.org/node/5276287053"
      },
      {
        "name": "Smart & Final",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/9484984848",
        "osm": "https://www.openstreetmap.org/node/9484984848"
      },
      {
        "name": "Smart & Final",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/way/252929364",
        "osm": "https://www.openstreetmap.org/way/252929364"
      },
      {
        "name": "Smart & Final Extra!",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/6789685457",
        "osm": "https://www.openstreetmap.org/node/6789685457"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Sacramento",
        "address": "2735 Marconi Avenue Sacramento CA",
        "url": "https://www.sprouts.com/store/ca/sacramento/sacramento-town-country/",
        "osm": "https://www.openstreetmap.org/node/3104444346"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Sacramento",
        "address": "4408 Del Rio Road Sacramento CA",
        "url": "https://www.sprouts.com/store/ca/sacramento/del-rio-rd/",
        "osm": "https://www.openstreetmap.org/node/5710022644"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Sacramento",
        "address": "2810 Del Paso Road Sacramento CA",
        "url": "https://www.sprouts.com/store/ca/sacramento/natomas/",
        "osm": "https://www.openstreetmap.org/way/194741309"
      },
      {
        "name": "State Foods Supermarket",
        "place": "Sacramento",
        "address": "940 Sacramento Avenue Sacramento",
        "url": "http://statefoods.net",
        "osm": "https://www.openstreetmap.org/node/14507374301"
      },
      {
        "name": "Sunrise Halal Market",
        "place": "Sacramento",
        "address": "6964 65th Street Sacramento CA",
        "url": "https://www.openstreetmap.org/node/12191240873",
        "osm": "https://www.openstreetmap.org/node/12191240873"
      },
      {
        "name": "Super X Market",
        "place": "Sacramento",
        "address": "2711 Fairfield Street Sacramento CA",
        "url": "https://www.openstreetmap.org/node/12840662242",
        "osm": "https://www.openstreetmap.org/node/12840662242"
      },
      {
        "name": "T & Y Market",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/5843170364",
        "osm": "https://www.openstreetmap.org/node/5843170364"
      },
      {
        "name": "Trader Joe's",
        "place": "Sacramento",
        "address": "2625 Marconi Avenue Sacramento CA",
        "url": "https://locations.traderjoes.com/ca/sacramento/70/",
        "osm": "https://www.openstreetmap.org/node/5274568992"
      },
      {
        "name": "Trader Joe's",
        "place": "Sacramento",
        "address": "5000 Folsom Boulevard Sacramento CA",
        "url": "https://locations.traderjoes.com/ca/sacramento/175/",
        "osm": "https://www.openstreetmap.org/way/252924351"
      },
      {
        "name": "Venera European Market",
        "place": "Sacramento",
        "address": "2927 West Capitol Avenue Sacramento",
        "url": "https://www.openstreetmap.org/node/14507374302",
        "osm": "https://www.openstreetmap.org/node/14507374302"
      },
      {
        "name": "Vinai Wholesale",
        "place": "Sacramento",
        "address": "6968 65th Street Expressway Sacramento",
        "url": "https://www.openstreetmap.org/node/13740957040",
        "osm": "https://www.openstreetmap.org/node/13740957040"
      },
      {
        "name": "Vinh Phat",
        "place": "Sacramento",
        "address": "6105 Stockton Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/6389297011",
        "osm": "https://www.openstreetmap.org/node/6389297011"
      },
      {
        "name": "Viva",
        "place": "Sacramento",
        "address": "Sacramento",
        "url": "https://www.openstreetmap.org/node/3281579647",
        "osm": "https://www.openstreetmap.org/node/3281579647"
      },
      {
        "name": "Viva Supermarket",
        "place": "Sacramento",
        "address": "3845 Marysville Boulevard Sacramento CA",
        "url": "https://vivasupermarket.com/",
        "osm": "https://www.openstreetmap.org/node/9485114180"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Sacramento",
        "address": "2700 Marconi Avenue Sacramento CA",
        "url": "https://www.walmart.com/store/5982-sacramento-ca",
        "osm": "https://www.openstreetmap.org/node/5274519618"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Sacramento",
        "address": "755 Riverpoint Court West Sacramento CA",
        "url": "https://www.walmart.com/store/3652-west-sacramento-ca",
        "osm": "https://www.openstreetmap.org/way/120652138"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Sacramento",
        "address": "6051 Florin Road Sacramento CA",
        "url": "https://www.walmart.com/store/2735-sacramento-ca",
        "osm": "https://www.openstreetmap.org/way/194248172"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Sacramento",
        "address": "4675 Watt Avenue North Highlands CA",
        "url": "https://www.walmart.com/store/4393-north-highlands-ca",
        "osm": "https://www.openstreetmap.org/way/884549065"
      },
      {
        "name": "Welco Supermarket",
        "place": "Sacramento",
        "address": "7100 Fruitridge Road Sacramento CA",
        "url": "https://www.welcosupermarket.net/",
        "osm": "https://www.openstreetmap.org/node/9485064914"
      },
      {
        "name": "Whole Foods Market",
        "place": "Sacramento",
        "address": "4315 Arden Way Sacramento CA",
        "url": "https://www.wholefoodsmarket.com/stores/sacramento",
        "osm": "https://www.openstreetmap.org/way/403724681"
      },
      {
        "name": "WinCo Foods",
        "place": "Sacramento",
        "address": "2300 Watt Avenue Sacramento",
        "url": "https://www.wincofoods.com/",
        "osm": "https://www.openstreetmap.org/node/9717012015"
      },
      {
        "name": "Wing Wa Seafood Supermarket",
        "place": "Sacramento",
        "address": "6021 Stockton Boulevard Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9484921603",
        "osm": "https://www.openstreetmap.org/node/9484921603"
      },
      {
        "name": "Your Family Groceries",
        "place": "Sacramento",
        "address": "5984 14th Avenue Sacramento CA",
        "url": "https://www.openstreetmap.org/node/9485061375",
        "osm": "https://www.openstreetmap.org/node/9485061375"
      }
    ],
    "transit": [
      {
        "name": "SacRT",
        "fare": "Người 19–61 tuổi một chiều $2,50 · vé ngày $7 · vé tháng $100 · người từ 62 tuổi và người khuyết tật $1,25.",
        "url": "https://www.sacrt.com/fares/"
      }
    ],
    "cars": [
      {
        "title": "2027 Cybertruck Dual-Motor AWD",
        "price": 95000.0,
        "priceLabel": "$95,000",
        "location": "Represa",
        "url": "https://www.craigslist.org/view/d/represa-2027-cybertruck-dual-motor-awd/c84xPQNGhaTvXCSGQHh9ra",
        "thumbnail": "https://images.craigslist.org/00v0v_dPFSVNXKlzZ_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2005 Honda CRV LX/ Very Good condition/ very Clean",
        "price": 5995.0,
        "priceLabel": "$5,995",
        "location": "Sacramento",
        "url": "https://www.craigslist.org/view/d/sacramento-2005-honda-crv-lx-very-good/e2sDd4uhFSH6LGZb6Hb2n3",
        "thumbnail": "https://images.craigslist.org/00101_c66FYOuJQF4_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "1974 Triumph TR6 convertible",
        "price": 9500.0,
        "priceLabel": "$9,500",
        "location": "Rocklin",
        "url": "https://www.craigslist.org/view/d/rocklin-1974-triumph-tr6-convertible/gtaG6uaqTTuU25n6xsRpfK",
        "thumbnail": "https://images.craigslist.org/00N0N_77xxTun37UF_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "1976 Triumph TR6",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Rocklin",
        "url": "https://www.craigslist.org/view/d/rocklin-1976-triumph-tr6/cQxmXP4zvTkGm1ZsKGi1ga",
        "thumbnail": "https://images.craigslist.org/00p0p_cYzr6x1ztOd_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2008 Nissan Versa SL",
        "price": 2750.0,
        "priceLabel": "$2,750",
        "location": "Sacramento",
        "url": "https://www.craigslist.org/view/d/sacramento-2008-nissan-versa-sl/3MYzKJ6tsVAZkupLiwya3x",
        "thumbnail": "https://images.craigslist.org/00s0s_83q2t6mNv0G_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2002 Lexus RX 300 Very Clean 4WD!!!!",
        "price": 4250.0,
        "priceLabel": "$4,250",
        "location": "Sacramento",
        "url": "https://www.craigslist.org/view/d/sacramento-2002-lexus-rx-300-very-clean/fqqAegRWKbdJAKqNMJV1tz",
        "thumbnail": "https://images.craigslist.org/00p0p_2ArMVT2or0f_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "Volkswagen Jetta Tdi Wagon",
        "price": 10500.0,
        "priceLabel": "$10,500",
        "location": "Roseville",
        "url": "https://www.craigslist.org/view/d/roseville-volkswagen-jetta-tdi-wagon/5rd72GtXR9hPwLZe4MjcUW",
        "thumbnail": "https://images.craigslist.org/00H0H_41G1VYcLrmd_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "1964 Plymouth Valiant",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Sacramento",
        "url": "https://www.craigslist.org/view/d/sacramento-1964-plymouth-valiant/npEjTbK3DRXRf8VjXeVwL1",
        "thumbnail": "https://images.craigslist.org/00O0O_1dLsiSKRGd9_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2014 Chevy Malibu",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Sacramento",
        "url": "https://www.craigslist.org/view/d/sacramento-2014-chevy-malibu/7gUVdPrrD38CfBv18ZJXPQ",
        "thumbnail": "https://images.craigslist.org/00N0N_1edHlMYTw67_0CI0lM_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2011 BMW X5",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Rancho Cordova",
        "url": "https://www.craigslist.org/view/d/rancho-cordova-2011-bmw-x5/fi1QKtFkhyZzhrMBYK3hgQ",
        "thumbnail": "https://images.craigslist.org/00x0x_b3KNO4nUgT4_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2009 KIA SPECTRA RUNS GREAT",
        "price": 1900.0,
        "priceLabel": "$1,900",
        "location": "Lodi",
        "url": "https://www.craigslist.org/view/d/lodi-2009-kia-spectra-runs-great/3D5wGpS1bYGqbJTQGFZRKt",
        "thumbnail": "https://images.craigslist.org/00e0e_jJXdLKyFH09_0CI0t2_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      },
      {
        "title": "2007 Toyota Camry Hybrid- 125,992 mi -Sedan 4 DR2.4L I4 F Hybrid Front",
        "price": 5995.0,
        "priceLabel": "$5,995",
        "location": "Citrus Heights",
        "url": "https://www.craigslist.org/view/d/citrus-heights-2007-toyota-camry-hybrid/vqzx1GiVvqsqa7Hgzgt2c5",
        "thumbnail": "https://images.craigslist.org/00202_1cqqCmIgacy_05a03S_600x450.jpg",
        "site": "sacramento",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://sacramento.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "sacramento"
  },
  "CA:Fresno": {
    "weather": {
      "station": "USW00093193",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00093193&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 63.3,
      "summerF": 81.1,
      "autumnF": 66.3,
      "winterF": 49.3,
      "currentF": 44.6,
      "currentText": "Clear",
      "currentStation": "KFAT",
      "currentStationName": "Fresno, Fresno Air Terminal",
      "currentUrl": "https://api.weather.gov/stations/KFAT/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Aldi",
        "place": "Fresno",
        "address": "2072 West Shaw Avenue Fresno CA",
        "url": "https://stores.aldi.us/ca/fresno/2072-w-shaw-ave",
        "osm": "https://www.openstreetmap.org/way/1275177631"
      },
      {
        "name": "Cell Pros",
        "place": "Fresno",
        "address": "5211 East Kings Canyon Road Fresno CA",
        "url": "https://www.openstreetmap.org/node/4664760803",
        "osm": "https://www.openstreetmap.org/node/4664760803"
      },
      {
        "name": "Discount Market",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/61821396",
        "osm": "https://www.openstreetmap.org/way/61821396"
      },
      {
        "name": "Dollar General Market",
        "place": "Fresno",
        "address": "Clovis CA",
        "url": "https://www.dollargeneral.com/store-directory/ca/clovis/13518",
        "osm": "https://www.openstreetmap.org/node/9196747449"
      },
      {
        "name": "Dollar General Market",
        "place": "Fresno",
        "address": "1625 North Fruit Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13304983910",
        "osm": "https://www.openstreetmap.org/node/13304983910"
      },
      {
        "name": "El Super",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/node/1918053663",
        "osm": "https://www.openstreetmap.org/node/1918053663"
      },
      {
        "name": "El Super",
        "place": "Fresno",
        "address": "3636 N. Blackstone Ave. Fresno CA",
        "url": "https://www.openstreetmap.org/node/13502812710",
        "osm": "https://www.openstreetmap.org/node/13502812710"
      },
      {
        "name": "Family Express Food & Liquor",
        "place": "Fresno",
        "address": "1102 Fresno Street Fresno CA",
        "url": "https://www.openstreetmap.org/way/1063934882",
        "osm": "https://www.openstreetmap.org/way/1063934882"
      },
      {
        "name": "FoodMaxx",
        "place": "Fresno",
        "address": "5422 North Blackstone Avenue Fresno CA",
        "url": "https://www.foodmaxx.com/stores/ee3d5b11-00c7-492e-b23c-2c63add1773e/BLACKSTONE/414/FRESNO",
        "osm": "https://www.openstreetmap.org/node/12976103524"
      },
      {
        "name": "FoodMaxx",
        "place": "Fresno",
        "address": "3241 West Shaw Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13121933539",
        "osm": "https://www.openstreetmap.org/node/13121933539"
      },
      {
        "name": "FoodMaxx",
        "place": "Fresno",
        "address": "1177 Fresno Fresno",
        "url": "https://www.openstreetmap.org/way/61709882",
        "osm": "https://www.openstreetmap.org/way/61709882"
      },
      {
        "name": "Foods Co",
        "place": "Fresno",
        "address": "4838 East Kings Canyon Road Fresno CA",
        "url": "https://www.foodsco.net/stores/details/704/00316",
        "osm": "https://www.openstreetmap.org/way/491652201"
      },
      {
        "name": "Grocery Depot & Farmers Market",
        "place": "Fresno",
        "address": "4065 West Shaw Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13676244430",
        "osm": "https://www.openstreetmap.org/node/13676244430"
      },
      {
        "name": "Grocery Outlet",
        "place": "Fresno",
        "address": "2820 Tulare Street Fresno",
        "url": "https://groceryoutlet.com/",
        "osm": "https://www.openstreetmap.org/node/3146681807"
      },
      {
        "name": "Grocery Outlet",
        "place": "Fresno",
        "address": "3566 West Shaw Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13114982255",
        "osm": "https://www.openstreetmap.org/node/13114982255"
      },
      {
        "name": "Grocery Outlet",
        "place": "Fresno",
        "address": "1848 Clovis Avenue Clovis CA",
        "url": "https://www.openstreetmap.org/way/443634069",
        "osm": "https://www.openstreetmap.org/way/443634069"
      },
      {
        "name": "Grocery Outlet",
        "place": "Fresno",
        "address": "5175 East Belmont Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/way/443634070",
        "osm": "https://www.openstreetmap.org/way/443634070"
      },
      {
        "name": "Grocery Outlet",
        "place": "Fresno",
        "address": "1825 East Ashlan Avenue Fresno CA",
        "url": "https://www.groceryoutlet.com/circulars/storeid/56",
        "osm": "https://www.openstreetmap.org/way/443634073"
      },
      {
        "name": "Kearney Palms Shopping Mall",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/node/358763951",
        "osm": "https://www.openstreetmap.org/node/358763951"
      },
      {
        "name": "Los Amigos",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/183599497",
        "osm": "https://www.openstreetmap.org/way/183599497"
      },
      {
        "name": "New India Sweets & Spices",
        "place": "Fresno",
        "address": "3225 West Shaw Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13121933542",
        "osm": "https://www.openstreetmap.org/node/13121933542"
      },
      {
        "name": "North Fresno Foods",
        "place": "Fresno",
        "address": "7391 North Palm Avenue Fresno CA",
        "url": "https://northfresnofoods.com/",
        "osm": "https://www.openstreetmap.org/node/13570816099"
      },
      {
        "name": "Papaya Fresh",
        "place": "Fresno",
        "address": "2047 West Shaw Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13123599014",
        "osm": "https://www.openstreetmap.org/node/13123599014"
      },
      {
        "name": "Pitco Foods",
        "place": "Fresno",
        "address": "4491 West Shaw Avenue Fresno CA",
        "url": "https://pitcofoods.com/",
        "osm": "https://www.openstreetmap.org/node/13672214877"
      },
      {
        "name": "Quick 'N' E-Z",
        "place": "Fresno",
        "address": "3098 West Bullard Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/14020665009",
        "osm": "https://www.openstreetmap.org/node/14020665009"
      },
      {
        "name": "Quickeroo",
        "place": "Fresno",
        "address": "5102 North West Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13122148930",
        "osm": "https://www.openstreetmap.org/node/13122148930"
      },
      {
        "name": "R-N Market",
        "place": "Fresno",
        "address": "6670 North Cedar Avenue Fresno CA",
        "url": "https://rnsupermarkets.com/",
        "osm": "https://www.openstreetmap.org/node/11921596314"
      },
      {
        "name": "Save Mart",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/node/2277852329",
        "osm": "https://www.openstreetmap.org/node/2277852329"
      },
      {
        "name": "Save Mart",
        "place": "Fresno",
        "address": "4120 North West Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/11846391884",
        "osm": "https://www.openstreetmap.org/node/11846391884"
      },
      {
        "name": "Save Mart",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/61405180",
        "osm": "https://www.openstreetmap.org/way/61405180"
      },
      {
        "name": "Save Mart",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/1109087619",
        "osm": "https://www.openstreetmap.org/way/1109087619"
      },
      {
        "name": "Save Mart",
        "place": "Fresno",
        "address": "4041 East Ashlan Avenue Fresno CA",
        "url": "https://savemart.com/stores/19",
        "osm": "https://www.openstreetmap.org/way/1427248761"
      },
      {
        "name": "Savemart",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/191509578",
        "osm": "https://www.openstreetmap.org/way/191509578"
      },
      {
        "name": "SF Supermarket",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/469148774",
        "osm": "https://www.openstreetmap.org/way/469148774"
      },
      {
        "name": "Shaibi Market",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/61820806",
        "osm": "https://www.openstreetmap.org/way/61820806"
      },
      {
        "name": "Smart & Final",
        "place": "Fresno",
        "address": "613 South H Street Fresno CA",
        "url": "https://www.smartandfinal.com/sm/delivery/rsid/328/store",
        "osm": "https://www.openstreetmap.org/node/13970865214"
      },
      {
        "name": "Smart & Final",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/962413340",
        "osm": "https://www.openstreetmap.org/way/962413340"
      },
      {
        "name": "Smart & Final Extra!",
        "place": "Fresno",
        "address": "5700 North Blackstone Avenue Fresno CA",
        "url": "https://www.smartandfinal.com/store",
        "osm": "https://www.openstreetmap.org/node/11889588912"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Fresno",
        "address": "7477 North Blackstone Avenue Fresno CA",
        "url": "https://sprouts.com/store/ca/fresno/fresno",
        "osm": "https://www.openstreetmap.org/way/61297849"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/1449916504",
        "osm": "https://www.openstreetmap.org/way/1449916504"
      },
      {
        "name": "Sunrise Health Foods",
        "place": "Fresno",
        "address": "3071 West Shaw Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/13122003895",
        "osm": "https://www.openstreetmap.org/node/13122003895"
      },
      {
        "name": "Taj Yeeb Market",
        "place": "Fresno",
        "address": "4905 East Kings Canyon Road Fresno CA",
        "url": "https://www.openstreetmap.org/node/9225732599",
        "osm": "https://www.openstreetmap.org/node/9225732599"
      },
      {
        "name": "The Market",
        "place": "Fresno",
        "address": "7088 North West Avenue Fresno CA",
        "url": "https://www.themarketfresno.com/",
        "osm": "https://www.openstreetmap.org/way/1295614979"
      },
      {
        "name": "Tower Market & Deli",
        "place": "Fresno",
        "address": "1233 North Van Ness Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/14077094494",
        "osm": "https://www.openstreetmap.org/node/14077094494"
      },
      {
        "name": "Vallarta",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/node/5568515982",
        "osm": "https://www.openstreetmap.org/node/5568515982"
      },
      {
        "name": "Vallarta",
        "place": "Fresno",
        "address": "1951 West Clinton Avenue Fresno CA",
        "url": "https://vallartasupermarkets.com/store-locations/Fresno-49",
        "osm": "https://www.openstreetmap.org/node/11846391937"
      },
      {
        "name": "Vallarta",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/471237605",
        "osm": "https://www.openstreetmap.org/way/471237605"
      },
      {
        "name": "Ventura",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/61574023",
        "osm": "https://www.openstreetmap.org/way/61574023"
      },
      {
        "name": "Vons",
        "place": "Fresno",
        "address": "3100 Fowler Avenue Clovis CA",
        "url": "https://local.vons.com/ca/clovis/3100-fowler-ave.html",
        "osm": "https://www.openstreetmap.org/node/4004486094"
      },
      {
        "name": "Vons",
        "place": "Fresno",
        "address": "5638 East Kings Canyon Road Fresno CA",
        "url": "https://local.vons.com/ca/fresno/5638-e-kings-canyon.html",
        "osm": "https://www.openstreetmap.org/way/131506703"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Fresno",
        "address": "6855 North Willow Avenue Fresno CA",
        "url": "https://www.walmart.com/store/5634-fresno-ca",
        "osm": "https://www.openstreetmap.org/way/454970361"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Fresno",
        "address": "3131 North Cedar Avenue Fresno CA",
        "url": "https://www.walmart.com/store/2689-fresno-ca",
        "osm": "https://www.openstreetmap.org/way/692381020"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fresno",
        "address": "5125 East Kings Canyon Road Fresno CA",
        "url": "https://www.walmart.com/store/2001/fresno-ca",
        "osm": "https://www.openstreetmap.org/way/183654763"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fresno",
        "address": "1804 East Ashlan Avenue Fresno CA",
        "url": "https://www.walmart.com/store/5632-fresno-ca",
        "osm": "https://www.openstreetmap.org/way/457196948"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fresno",
        "address": "323 West Shaw Avenue Clovis CA",
        "url": "https://www.walmart.com/store/2277-clovis-ca",
        "osm": "https://www.openstreetmap.org/way/692391356"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fresno",
        "address": "7065 North Ingram Avenue Fresno CA",
        "url": "https://www.walmart.com/store/2985-fresno-ca",
        "osm": "https://www.openstreetmap.org/way/692404431"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Fresno",
        "address": "4080 West Shaw Avenue Fresno CA",
        "url": "https://www.walmart.com/store/1815-fresno-ca",
        "osm": "https://www.openstreetmap.org/way/1130956089"
      },
      {
        "name": "West Park Market",
        "place": "Fresno",
        "address": "3466 South Valentine Avenue Fresno CA",
        "url": "https://www.openstreetmap.org/node/14040240759",
        "osm": "https://www.openstreetmap.org/node/14040240759"
      },
      {
        "name": "Whole Foods Market",
        "place": "Fresno",
        "address": "650 West Shaw Avenue Fresno CA",
        "url": "https://www.wholefoodsmarket.com/stores/fresno",
        "osm": "https://www.openstreetmap.org/way/610073242"
      },
      {
        "name": "WinCo Foods",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/node/4633455258",
        "osm": "https://www.openstreetmap.org/node/4633455258"
      },
      {
        "name": "WinCo Foods",
        "place": "Fresno",
        "address": "Fresno",
        "url": "https://www.openstreetmap.org/way/61865534",
        "osm": "https://www.openstreetmap.org/way/61865534"
      },
      {
        "name": "WinCo Foods",
        "place": "Fresno",
        "address": "4488 West Shaw Avenue Fresno CA",
        "url": "https://wincofoods.com/",
        "osm": "https://www.openstreetmap.org/way/164623689"
      }
    ],
    "transit": [
      {
        "name": "Fresno Area Express (FAX)",
        "fare": "Vé thường $1,00 · giảm giá hiện miễn phí · học sinh $0,75 · vé 31 ngày thường $36.",
        "url": "https://www.fresno.gov/transportation/fares-passes/"
      }
    ],
    "cars": [
      {
        "title": "2018Ford Escape SE",
        "price": 5900.0,
        "priceLabel": "$5,900",
        "location": "Fresno",
        "url": "https://www.craigslist.org/view/d/fresno-2018ford-escape-se/uJz9tLfmA9LuCsd2MRyJNe",
        "thumbnail": "https://images.craigslist.org/00808_q9MmuldWgh_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "Salvage title",
        "price": 800.0,
        "priceLabel": "$800",
        "location": "Fresno",
        "url": "https://www.craigslist.org/view/d/fresno-salvage-title/tNQmp5GAY4KFi9NkGht9Be",
        "thumbnail": "https://images.craigslist.org/00z0z_dccYlnIYJXP_0ti132_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2012 Hyundai Elantra GLS *Smogged* Gas Saver!",
        "price": 2650.0,
        "priceLabel": "$2,650",
        "location": "Clovis",
        "url": "https://www.craigslist.org/view/d/clovis-2012-hyundai-elantra-gls-smogged/nbinHSK54JAfykXTMrWKC8",
        "thumbnail": "https://images.craigslist.org/00w0w_hH5fU5ZwnHd_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford F-150",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Fresno",
        "url": "https://www.craigslist.org/view/d/fresno-2014-ford-150/bGmffwSbnYRZjTQUKJRo1K",
        "thumbnail": "https://images.craigslist.org/00S0S_kh91vrxpXIx_0t20CI_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2009 Mazda Cx-9",
        "price": 3200.0,
        "priceLabel": "$3,200",
        "location": "Clovis",
        "url": "https://www.craigslist.org/view/d/clovis-2009-mazda-cx/sCbArFddqrJQfVqyVykfDN",
        "thumbnail": "https://images.craigslist.org/00R0R_5UIflEynkSi_0t20CI_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2010 Chevrolet Cobalt",
        "price": 3400.0,
        "priceLabel": "$3,400",
        "location": "Clovis",
        "url": "https://www.craigslist.org/view/d/clovis-2010-chevrolet-cobalt/kWgwKofxq42BgangZUJV5s",
        "thumbnail": "https://images.craigslist.org/00202_er4vgP9kJ8I_0t20CI_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "Grandmas Beauiful Chrysler 2012 300 Elderly Owned Garage Kept",
        "price": 8400.0,
        "priceLabel": "$8,400",
        "location": "Fresno",
        "url": "https://www.craigslist.org/view/d/fresno-grandmas-beauiful-chrysler/trow4F4P5qZ7KL2dmTx9E9",
        "thumbnail": "https://images.craigslist.org/00r0r_4Wx9I5g0jsl_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2017 Volkswagen Jetta Clean Title",
        "price": 5800.0,
        "priceLabel": "$5,800",
        "location": "Fresno",
        "url": "https://www.craigslist.org/view/d/fresno-2017-volkswagen-jetta-clean-title/u27kC52wqkYDjuUB8cHScH",
        "thumbnail": "https://images.craigslist.org/00A0A_kv2Fx0TCAeK_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2003 Toyota Camry *Smogged* Low Miles!",
        "price": 3500.0,
        "priceLabel": "$3,500",
        "location": "Clovis",
        "url": "https://www.craigslist.org/view/d/clovis-2003-toyota-camry-smogged-low/3iJ8fGp6TWKFHytnrfKneV",
        "thumbnail": "https://images.craigslist.org/00N0N_c9Gg4vMSvw9_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2006 Saturn Ion *Smogged* 66k Miles! Low Miles!",
        "price": 3999.0,
        "priceLabel": "$3,999",
        "location": "Clovis",
        "url": "https://www.craigslist.org/view/d/clovis-2006-saturn-ion-smogged-66k/tjG3wEB7SFYs3Vdgd3DMVN",
        "thumbnail": "https://images.craigslist.org/00V0V_dCsavhtE0lc_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "Toyota Corolla 2027",
        "price": 23000.0,
        "priceLabel": "$23,000",
        "location": "Madera",
        "url": "https://www.craigslist.org/view/d/madera-toyota-corolla-2027/hTpA9Jh4SuzAf7pAWSqh1f",
        "thumbnail": "https://images.craigslist.org/00O0O_5wFZNEdHRIP_0ps0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      },
      {
        "title": "2013 kia optima",
        "price": 5300.0,
        "priceLabel": "$5,300",
        "location": "Modesto",
        "url": "https://www.craigslist.org/view/d/modesto-2013-kia-optima/iRtxTfynK13Ck7ai2QKeKs",
        "thumbnail": "https://images.craigslist.org/00y0y_bsLB2eVLTbo_0CI0t2_600x450.jpg",
        "site": "fresno",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://fresno.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "fresno"
  },
  "TN:Nashville": {
    "weather": {
      "station": "USW00013897",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013897&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 60.5,
      "summerF": 79.2,
      "autumnF": 61.7,
      "winterF": 41.9,
      "currentF": 35.6,
      "currentText": "Clear",
      "currentStation": "KBNA",
      "currentStationName": "Nashville, Nashville International Airport",
      "currentUrl": "https://api.weather.gov/stations/KBNA/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Al Rasoul Market",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/way/678427843",
        "osm": "https://www.openstreetmap.org/way/678427843"
      },
      {
        "name": "ALDI",
        "place": "Nashville",
        "address": "615 Gallatin Avenue Nashville TN",
        "url": "https://stores.aldi.us/tn/nashville/615-gallatin-ave",
        "osm": "https://www.openstreetmap.org/node/7143831086"
      },
      {
        "name": "ALDI",
        "place": "Nashville",
        "address": "135 South Gallatin Pike Madison TN",
        "url": "https://stores.aldi.us/tn/madison/135-s-gallatin-pike",
        "osm": "https://www.openstreetmap.org/way/568778787"
      },
      {
        "name": "ALDI",
        "place": "Nashville",
        "address": "3758 Nolensville Pike Nashville TN",
        "url": "https://stores.aldi.us/tn/nashville/3758-nolensville-pike",
        "osm": "https://www.openstreetmap.org/way/658879838"
      },
      {
        "name": "ALDI",
        "place": "Nashville",
        "address": "405 American Road Nashville TN",
        "url": "https://stores.aldi.us/tn/nashville/405-american-rd",
        "osm": "https://www.openstreetmap.org/way/852476060"
      },
      {
        "name": "Aleksey's Russian & Eastern European Market",
        "place": "Nashville",
        "address": "718 Thompson Lane Nashville",
        "url": "https://www.openstreetmap.org/node/2057011340",
        "osm": "https://www.openstreetmap.org/node/2057011340"
      },
      {
        "name": "Apna Bazaar",
        "place": "Nashville",
        "address": "3808 Nolensville Pike Nashville",
        "url": "https://www.openstreetmap.org/node/2069046143",
        "osm": "https://www.openstreetmap.org/node/2069046143"
      },
      {
        "name": "Azdi International Market & Bakery",
        "place": "Nashville",
        "address": "391 Elysian Fields  Court Nashville",
        "url": "https://www.openstreetmap.org/node/2069046144",
        "osm": "https://www.openstreetmap.org/node/2069046144"
      },
      {
        "name": "Bangkok Market",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/7108287962",
        "osm": "https://www.openstreetmap.org/node/7108287962"
      },
      {
        "name": "Bill Martin's",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/1802886321",
        "osm": "https://www.openstreetmap.org/node/1802886321"
      },
      {
        "name": "Bordeaux Foods",
        "place": "Nashville",
        "address": "3205 Clarksville Pike Nashville TN",
        "url": "https://www.openstreetmap.org/way/874460080",
        "osm": "https://www.openstreetmap.org/way/874460080"
      },
      {
        "name": "Botan Market",
        "place": "Nashville",
        "address": "4905 Edmondson Pike Nashville",
        "url": "https://www.openstreetmap.org/node/2052183034",
        "osm": "https://www.openstreetmap.org/node/2052183034"
      },
      {
        "name": "Cairo Eagle Market",
        "place": "Nashville",
        "address": "4601 Illinois Avenue Nashville",
        "url": "https://www.openstreetmap.org/node/12489988801",
        "osm": "https://www.openstreetmap.org/node/12489988801"
      },
      {
        "name": "Dollar General Market",
        "place": "Nashville",
        "address": "Nashville TN",
        "url": "https://www.dollargeneral.com/store-directory/tn/nashville/9821",
        "osm": "https://www.openstreetmap.org/way/755972987"
      },
      {
        "name": "E+Rose Wellness Bodega",
        "place": "Nashville",
        "address": "610 Merritt Avenue Nashville TN",
        "url": "https://eandrose.com/",
        "osm": "https://www.openstreetmap.org/way/647470221"
      },
      {
        "name": "El Gallito Supermercado",
        "place": "Nashville",
        "address": "2801 Foster Avenue Nashville TN",
        "url": "https://www.openstreetmap.org/way/864505617",
        "osm": "https://www.openstreetmap.org/way/864505617"
      },
      {
        "name": "El Paraiso Supermercado Y Carniceria",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/way/568782837",
        "osm": "https://www.openstreetmap.org/way/568782837"
      },
      {
        "name": "Fiesta E-Mart",
        "place": "Nashville",
        "address": "3905 Nolensville Pike Nashville",
        "url": "https://www.openstreetmap.org/node/2044164083",
        "osm": "https://www.openstreetmap.org/node/2044164083"
      },
      {
        "name": "Food Lion",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/753062814",
        "osm": "https://www.openstreetmap.org/node/753062814"
      },
      {
        "name": "Food Lion",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://foodlion.com/",
        "osm": "https://www.openstreetmap.org/node/1945354462"
      },
      {
        "name": "InterAsian Market & Deli",
        "place": "Nashville",
        "address": "2160 Nolensville Pike Nashville TN",
        "url": "https://interasianmarket.com/",
        "osm": "https://www.openstreetmap.org/way/654505584"
      },
      {
        "name": "K & S World Market",
        "place": "Nashville",
        "address": "4225 Nolensville Pike Nashville",
        "url": "https://www.openstreetmap.org/node/2046004027",
        "osm": "https://www.openstreetmap.org/node/2046004027"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/561182516",
        "osm": "https://www.openstreetmap.org/node/561182516"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "143 McGavock Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/mcgavock-pike/026/00845",
        "osm": "https://www.openstreetmap.org/node/1666287488"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "4560 Harding Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/belle-meade/026/00843",
        "osm": "https://www.openstreetmap.org/node/1962179601"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "2131 Abbott Martin Road Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/green-hills/026/00895",
        "osm": "https://www.openstreetmap.org/node/3686242869"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "5705 Charlotte Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/charlotte-pike/026/00547",
        "osm": "https://www.openstreetmap.org/node/4816594785"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "2615 8th Avenue South Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/melrose/026/00511",
        "osm": "https://www.openstreetmap.org/node/11651005424"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "5713 Edmondson Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/edmondson-pike/026/00537",
        "osm": "https://www.openstreetmap.org/way/242422712"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "2201 21st Avenue South Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/kroger-hillsboro-village-nashville-tn/026/00567",
        "osm": "https://www.openstreetmap.org/way/391782791"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "200 Gallatin Pike South Madison TN",
        "url": "https://www.kroger.com/stores/grocery/tn/madison/old-hickory-sc/026/00514",
        "osm": "https://www.openstreetmap.org/way/568781906"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "61 East Thompson Lane Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/briley-pkwy/026/00542",
        "osm": "https://www.openstreetmap.org/way/661776226"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "5771 Nolensville Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/hickory-plaza/026/00851",
        "osm": "https://www.openstreetmap.org/way/737470901"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "800 Monroe Street Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/monroe/026/00502",
        "osm": "https://www.openstreetmap.org/way/763407558"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "717 Gallatin Avenue Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/east-nashville/026/00880",
        "osm": "https://www.openstreetmap.org/way/764684556"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "3930 Clarksville Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/bordeaux/026/00533",
        "osm": "https://www.openstreetmap.org/way/874462334"
      },
      {
        "name": "Kroger",
        "place": "Nashville",
        "address": "3410 Gallatin Pike Nashville TN",
        "url": "https://www.kroger.com/stores/grocery/tn/nashville/inglewood/026/00884",
        "osm": "https://www.openstreetmap.org/way/875299299"
      },
      {
        "name": "Madison Inglewood Market",
        "place": "Nashville",
        "address": "4702 Gallatin Pike Nashville TN",
        "url": "https://www.openstreetmap.org/way/1131961346",
        "osm": "https://www.openstreetmap.org/way/1131961346"
      },
      {
        "name": "Mazfresco Market",
        "place": "Nashville",
        "address": "3953 Nolensville Pike Nashville TN",
        "url": "https://mazfresco.com/",
        "osm": "https://www.openstreetmap.org/node/6263288157"
      },
      {
        "name": "Mazi Market",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/7042204747",
        "osm": "https://www.openstreetmap.org/node/7042204747"
      },
      {
        "name": "Newroz Market",
        "place": "Nashville",
        "address": "389 Elysian Fields Court Nashville",
        "url": "https://www.openstreetmap.org/node/2069046140",
        "osm": "https://www.openstreetmap.org/node/2069046140"
      },
      {
        "name": "Noor International Market",
        "place": "Nashville",
        "address": "540 Paragon Mills Road Nashville",
        "url": "https://www.openstreetmap.org/node/2047019613",
        "osm": "https://www.openstreetmap.org/node/2047019613"
      },
      {
        "name": "Oddity Nashville",
        "place": "Nashville",
        "address": "4113C Lone Oak Road Nashville-Davidson TN",
        "url": "https://www.odditynashville.com/",
        "osm": "https://www.openstreetmap.org/node/8623312270"
      },
      {
        "name": "Osborne's Bi-Rite & Deli",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/way/684196313",
        "osm": "https://www.openstreetmap.org/way/684196313"
      },
      {
        "name": "Osbourne Bi-Rite",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/7108355006",
        "osm": "https://www.openstreetmap.org/node/7108355006"
      },
      {
        "name": "Patel Brothers",
        "place": "Nashville",
        "address": "4043 Nolensville Pike Nashville",
        "url": "https://www.patelbros.com/",
        "osm": "https://www.openstreetmap.org/node/2041167368"
      },
      {
        "name": "Patel Brothers",
        "place": "Nashville",
        "address": "4043 Nolensville Pike Nashville TN",
        "url": "https://www.patelbros.com/specials/4043-nolensville-pike-nashville",
        "osm": "https://www.openstreetmap.org/way/775141006"
      },
      {
        "name": "Piggly Wiggly",
        "place": "Nashville",
        "address": "2317 Dickerson Nashville TN",
        "url": "https://www.openstreetmap.org/way/654580966",
        "osm": "https://www.openstreetmap.org/way/654580966"
      },
      {
        "name": "Produce Place",
        "place": "Nashville",
        "address": "4000 Murphy Road Nashville TN",
        "url": "https://www.openstreetmap.org/way/784022572",
        "osm": "https://www.openstreetmap.org/way/784022572"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "2324 Lebanon Pike Nashville TN",
        "url": "https://www.publix.com/locations/1426",
        "osm": "https://www.openstreetmap.org/node/5311163314"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "2223 8th Avenue South Nashville TN",
        "url": "https://www.publix.com/locations/1665",
        "osm": "https://www.openstreetmap.org/node/8401262658"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "101 Creekside Crossing Brentwood TN",
        "url": "https://www.publix.com/locations/1021",
        "osm": "https://www.openstreetmap.org/node/11651005426"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "15544 Old Hickory Boulevard Nashville TN",
        "url": "https://www.publix.com/locations/1116",
        "osm": "https://www.openstreetmap.org/way/48210862"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "6614 Charlotte Pike Nashville TN",
        "url": "https://www.publix.com/locations/1298-hill-center-at-nashville-west",
        "osm": "https://www.openstreetmap.org/way/423682822"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "1010 Dr. Martin Luther King Jr. Boulevard Nashville TN",
        "url": "https://www.publix.com/locations/1680",
        "osm": "https://www.openstreetmap.org/way/730841192"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "4324 Harding Pike Nashville TN",
        "url": "https://www.publix.com/locations/1211",
        "osm": "https://www.openstreetmap.org/way/731679140"
      },
      {
        "name": "Publix",
        "place": "Nashville",
        "address": "1111 Gallatin Avenue Nashville TN",
        "url": "https://www.publix.com/locations/1732",
        "osm": "https://www.openstreetmap.org/way/917883152"
      },
      {
        "name": "Riverside Market - Shell Gas Station",
        "place": "Nashville",
        "address": "2301 Riverside Drive Nashville TN",
        "url": "https://www.openstreetmap.org/node/12902899533",
        "osm": "https://www.openstreetmap.org/node/12902899533"
      },
      {
        "name": "Save-A-Lot",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/node/4796284004",
        "osm": "https://www.openstreetmap.org/node/4796284004"
      },
      {
        "name": "Silo Market",
        "place": "Nashville",
        "address": "5500 Centennial Boulevard Nashville",
        "url": "https://thesilomarket.com/",
        "osm": "https://www.openstreetmap.org/node/12253841402"
      },
      {
        "name": "Supermercado Latina",
        "place": "Nashville",
        "address": "Nashville",
        "url": "https://www.openstreetmap.org/way/634572022",
        "osm": "https://www.openstreetmap.org/way/634572022"
      },
      {
        "name": "Tara International Market",
        "place": "Nashville",
        "address": "3721 Nolensville Pike Nashville",
        "url": "https://www.openstreetmap.org/node/2060743860",
        "osm": "https://www.openstreetmap.org/node/2060743860"
      },
      {
        "name": "Trader Joe's",
        "place": "Nashville",
        "address": "3909 Hillsboro Pike Nashville TN",
        "url": "https://www.traderjoes.com/",
        "osm": "https://www.openstreetmap.org/way/260115284"
      },
      {
        "name": "Trader Joe's",
        "place": "Nashville",
        "address": "90 White Bridge Road Nashville TN",
        "url": "https://locations.traderjoes.com/tn/nashville/739/",
        "osm": "https://www.openstreetmap.org/way/704071692"
      },
      {
        "name": "Turnip Truck Natural Market",
        "place": "Nashville",
        "address": "701 Woodland Street Nashville",
        "url": "http://theturniptruck.com",
        "osm": "https://www.openstreetmap.org/node/13772918801"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Nashville",
        "address": "5531 Edmondson Pike Nashville TN",
        "url": "https://www.walmart.com/store/5119-nashville-tn",
        "osm": "https://www.openstreetmap.org/node/761667271"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Nashville",
        "address": "109 Gallatin Pike North Madison TN",
        "url": "https://www.walmart.com/store/5107-madison-tn",
        "osm": "https://www.openstreetmap.org/way/1242508635"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Nashville",
        "address": "4040 Nolensville Pike Nashville TN",
        "url": "https://www.walmart.com/store/3717-nashville-tn",
        "osm": "https://www.openstreetmap.org/way/247382835"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Nashville",
        "address": "2421 Powell Avenue Nashville TN",
        "url": "https://www.walmart.com/store/5616-nashville-tn",
        "osm": "https://www.openstreetmap.org/way/465939731"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Nashville",
        "address": "7044 Charlotte Pike Nashville TN",
        "url": "https://www.walmart.com/store/659-nashville-tn",
        "osm": "https://www.openstreetmap.org/way/674679592"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Nashville",
        "address": "3458 Dickerson Pike Nashville TN",
        "url": "https://www.walmart.com/store/4435-nashville-tn",
        "osm": "https://www.openstreetmap.org/way/745982185"
      },
      {
        "name": "Whole Foods Market",
        "place": "Nashville",
        "address": "4021 Hillsboro Pike Nashville TN",
        "url": "https://www.wholefoodsmarket.com/stores/greenhills",
        "osm": "https://www.openstreetmap.org/node/2337345568"
      },
      {
        "name": "Whole Foods Market",
        "place": "Nashville",
        "address": "1202 Broadway Nashville TN",
        "url": "https://www.wholefoodsmarket.com/stores/nashvilledowntown",
        "osm": "https://www.openstreetmap.org/way/733672614"
      }
    ],
    "transit": [
      {
        "name": "WeGo Public Transit",
        "fare": "QuickTicket 2 giờ $2 · trần ngày $4 · trần tháng $65 · tiền mặt một chuyến $2.",
        "url": "https://www.wegotransit.com/buy/fare-information/"
      }
    ],
    "cars": [
      {
        "title": "2012 CHEVY SILVERADO  - FLEX FUEL",
        "price": 13975.0,
        "priceLabel": "$13,975",
        "location": "Chapel Hill",
        "url": "https://www.craigslist.org/view/d/chapel-hill-2012-chevy-silverado-flex/msDYCtuyWwGiPwpjgbD13w",
        "thumbnail": "https://images.craigslist.org/00t0t_91P3I7HEJpo_0t20CI_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2012 nissan sentra",
        "price": 4000.0,
        "priceLabel": "$4,000",
        "location": "Mount Pleasant",
        "url": "https://www.craigslist.org/view/d/mount-pleasant-2012-nissan-sentra/7EBZPAx8JTvVSzvDKYqF12",
        "thumbnail": "https://images.craigslist.org/00V0V_cAZQxHvhcMB_0t20CI_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "Low Miles 2022 Toyota Tacoma 4 Doors Access Cab Has Only 52,000 Miles",
        "price": 19900.0,
        "priceLabel": "$19,900",
        "location": "Mount Juliet",
        "url": "https://www.craigslist.org/view/d/mount-juliet-low-miles-2022-toyota/5ijJ24WmVnURgKc3tWm3M5",
        "thumbnail": "https://images.craigslist.org/00B0B_lICaHv4PiIK_0t20CI_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2021 Ram 1500 BigHorn/LoneStar 4x4",
        "price": 21250.0,
        "priceLabel": "$21,250",
        "location": "Nashville",
        "url": "https://www.craigslist.org/view/d/nashville-2021-ram-1500-bighorn/tGCLyx2aPftwgoBQenFVTu",
        "thumbnail": "https://images.craigslist.org/00P0P_jPLnTzUlVzN_0t20CI_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan Altima 2.5 S",
        "price": 5200.0,
        "priceLabel": "$5,200",
        "location": "Murfreesboro",
        "url": "https://www.craigslist.org/view/d/murfreesboro-2018-nissan-altima-25/9biJTibDjSvH6qNJ1WuhmZ",
        "thumbnail": "https://images.craigslist.org/00V0V_eTJJattfNRy_0f70ah_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2020 Ford Escape SE – Only 38K Miles – Private Seller",
        "price": 16000.0,
        "priceLabel": "$16,000",
        "location": "Nashville",
        "url": "https://www.craigslist.org/view/d/nashville-2020-ford-escape-se-only-38k/dhdSqS5qBtQZMBZKsFxnMJ",
        "thumbnail": "https://images.craigslist.org/01414_eJeeo0Zkj4n_0t20CI_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2021 Range Rover Sport HSE Silver Edition",
        "price": 28900.0,
        "priceLabel": "$28,900",
        "location": "Centerville",
        "url": "https://www.craigslist.org/view/d/centerville-2021-range-rover-sport-hse/v2V3thGGVFmzEWHFoqzNRQ",
        "thumbnail": "https://images.craigslist.org/00R0R_9abu1Lk2ZHx_0ke0ke_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "1988 GMC Reg Cab Shortbed",
        "price": 12000.0,
        "priceLabel": "$12,000",
        "location": "Murfreesboro",
        "url": "https://www.craigslist.org/view/d/murfreesboro-1988-gmc-reg-cab-shortbed/x1qBz3R1j5A9gP5iDHdkFR",
        "thumbnail": "https://images.craigslist.org/00V0V_aOpeZNw3PPC_0CI0t2_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2022 NISSAN ALTIMA SV",
        "price": 12500.0,
        "priceLabel": "$12,500",
        "location": "Hendersonville",
        "url": "https://www.craigslist.org/view/d/hendersonville-2022-nissan-altima-sv/vwTEt9wWE7hcgmeen2HzKm",
        "thumbnail": "https://images.craigslist.org/00j0j_2hoNAOCXMzL_0CI0t2_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2012 Chevy Impala LS FWD - 3.6L V6 - Garage Kept - Well Maintained!",
        "price": 6000.0,
        "priceLabel": "$6,000",
        "location": "Gallatin",
        "url": "https://www.craigslist.org/view/d/gallatin-2012-chevy-impala-ls-fwd-36l/75SaHE81K4j68eXeWWZJoY",
        "thumbnail": "https://images.craigslist.org/00505_bjNxLPPfAZ9_0CI0gc_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "2006 Hyundai Elantra",
        "price": 1650.0,
        "priceLabel": "$1,650",
        "location": "Antioch",
        "url": "https://www.craigslist.org/view/d/antioch-2006-hyundai-elantra/6Si4u4nkxbYkqFfknDZDNh",
        "thumbnail": "https://images.craigslist.org/00K0K_4JZe7XvsgVu_0CI0t1_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      },
      {
        "title": "1971 Pontiac Grandville 2dr Hardtop Survivor INCREDIBLE CAR",
        "price": 22000.0,
        "priceLabel": "$22,000",
        "location": "Franklin",
        "url": "https://www.craigslist.org/view/d/franklin-1971-pontiac-grandville-2dr/fSfRzHmXeUvVEAdn7g6u9A",
        "thumbnail": "https://images.craigslist.org/00Q0Q_fxjI4RuGeTz_0CI0lM_600x450.jpg",
        "site": "nashville",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://nashville.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "nashville"
  },
  "TN:Chattanooga": {
    "weather": {
      "station": "USW00013882",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013882&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 61.6,
      "summerF": 79.4,
      "autumnF": 62.6,
      "winterF": 43.9,
      "currentF": 28.4,
      "currentText": "Clear",
      "currentStation": "KCHA",
      "currentStationName": "Chattanooga, Lovell Field",
      "currentUrl": "https://api.weather.gov/stations/KCHA/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "ALDI",
        "place": "Chattanooga",
        "address": "5706 Lee Highway Chattanooga TN",
        "url": "https://stores.aldi.us/tn/chattanooga/5706-lee-hwy",
        "osm": "https://www.openstreetmap.org/way/689566771"
      },
      {
        "name": "ALDI",
        "place": "Chattanooga",
        "address": "637 Mundy Street Chattanooga TN",
        "url": "https://stores.aldi.us/tn/chattanooga/637-mundy-street",
        "osm": "https://www.openstreetmap.org/way/862120146"
      },
      {
        "name": "Asian Food & Gifts of Chattanooga",
        "place": "Chattanooga",
        "address": "3639 Hixson Pike Chattanooga",
        "url": "https://www.openstreetmap.org/way/246854009",
        "osm": "https://www.openstreetmap.org/way/246854009"
      },
      {
        "name": "Asian Market",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/node/10981790322",
        "osm": "https://www.openstreetmap.org/node/10981790322"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/node/938559065",
        "osm": "https://www.openstreetmap.org/node/938559065"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "Signal Mountain Boulevard Chattanooga TN",
        "url": "https://www.openstreetmap.org/node/1889154279",
        "osm": "https://www.openstreetmap.org/node/1889154279"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "3715 Ringgold Road East Ridge TN",
        "url": "https://www.openstreetmap.org/node/2195958419",
        "osm": "https://www.openstreetmap.org/node/2195958419"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/node/10242555327",
        "osm": "https://www.openstreetmap.org/node/10242555327"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "Dayton Boulevard Chattanooga",
        "url": "https://www.openstreetmap.org/way/53271634",
        "osm": "https://www.openstreetmap.org/way/53271634"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "4510 Highway 58 Chattanooga",
        "url": "https://www.foodcity.com/stores/store-details/706/",
        "osm": "https://www.openstreetmap.org/way/81251075"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/way/174569466",
        "osm": "https://www.openstreetmap.org/way/174569466"
      },
      {
        "name": "Food City",
        "place": "Chattanooga",
        "address": "1307 Broad Street Chattanooga TN",
        "url": "https://www.foodcity.com/stores/store-details/711/",
        "osm": "https://www.openstreetmap.org/way/1293306023"
      },
      {
        "name": "Food Lion",
        "place": "Chattanooga",
        "address": "4340 Ringgold Road Chattanooga",
        "url": "https://www.openstreetmap.org/way/209373345",
        "osm": "https://www.openstreetmap.org/way/209373345"
      },
      {
        "name": "Guatemalteca LLC",
        "place": "Chattanooga",
        "address": "2109 East Main Street Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/1081582171",
        "osm": "https://www.openstreetmap.org/way/1081582171"
      },
      {
        "name": "La Guatemalteca",
        "place": "Chattanooga",
        "address": "3416 Chattanooga TN",
        "url": "https://www.openstreetmap.org/node/11786174289",
        "osm": "https://www.openstreetmap.org/node/11786174289"
      },
      {
        "name": "Little Manila Oriental Store",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/node/12657337143",
        "osm": "https://www.openstreetmap.org/node/12657337143"
      },
      {
        "name": "Manantial Tienda y Tortilleria",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/way/1075613813",
        "osm": "https://www.openstreetmap.org/way/1075613813"
      },
      {
        "name": "Pruett's Market",
        "place": "Chattanooga",
        "address": "1210 Taft Highway Chattanooga",
        "url": "https://pruettsmarket.com/",
        "osm": "https://www.openstreetmap.org/way/178312477"
      },
      {
        "name": "Publix",
        "place": "Chattanooga",
        "address": "3535 Broad Street Chattanooga TN",
        "url": "https://www.publix.com/locations/1731",
        "osm": "https://www.openstreetmap.org/node/10242565124"
      },
      {
        "name": "Publix",
        "place": "Chattanooga",
        "address": "400 North Market Street Chattanooga TN",
        "url": "https://www.publix.com/locations/1460",
        "osm": "https://www.openstreetmap.org/way/510325297"
      },
      {
        "name": "Super Carneceria LOA #7",
        "place": "Chattanooga",
        "address": "1500 Broad Street Chattanooga TN",
        "url": "https://www.carniceriasloa.com/",
        "osm": "https://www.openstreetmap.org/node/1365583493"
      },
      {
        "name": "Super Carniceria Loa #6",
        "place": "Chattanooga",
        "address": "400 Chickamauga Road Chattanooga TN",
        "url": "https://www.carniceriasloa.com/",
        "osm": "https://www.openstreetmap.org/way/689567234"
      },
      {
        "name": "Super Mercado el Paraiso",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/way/764622787",
        "osm": "https://www.openstreetmap.org/way/764622787"
      },
      {
        "name": "Supermercado",
        "place": "Chattanooga",
        "address": "3515 Rossville Boulevard Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/1277765703",
        "osm": "https://www.openstreetmap.org/way/1277765703"
      },
      {
        "name": "Tienda Enmanuel",
        "place": "Chattanooga",
        "address": "3903 Ringgold Road Chattanooga TN",
        "url": "https://tiendaemmanuelgrocerystore.com/",
        "osm": "https://www.openstreetmap.org/node/10969244188"
      },
      {
        "name": "Tienda GuateMex",
        "place": "Chattanooga",
        "address": "2434 Rossville Boulevard Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/1017815007",
        "osm": "https://www.openstreetmap.org/way/1017815007"
      },
      {
        "name": "Tienda Hispano",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/way/841578249",
        "osm": "https://www.openstreetmap.org/way/841578249"
      },
      {
        "name": "Tienda Ixcoyense",
        "place": "Chattanooga",
        "address": "2437 Rossville Boulevard Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/1273989818",
        "osm": "https://www.openstreetmap.org/way/1273989818"
      },
      {
        "name": "Tienda Maya #5",
        "place": "Chattanooga",
        "address": "3511 Rossville Boulevard Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/1277765702",
        "osm": "https://www.openstreetmap.org/way/1277765702"
      },
      {
        "name": "Tienda Super Latin",
        "place": "Chattanooga",
        "address": "1811 Dodds Avenue Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/761367620",
        "osm": "https://www.openstreetmap.org/way/761367620"
      },
      {
        "name": "Tienda y Fruteria Buenabaj",
        "place": "Chattanooga",
        "address": "3511 Clio Avenue Chattanooga TN",
        "url": "https://www.openstreetmap.org/way/81251030",
        "osm": "https://www.openstreetmap.org/way/81251030"
      },
      {
        "name": "Tienda y Taqueria Rafáleño",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/way/1280476448",
        "osm": "https://www.openstreetmap.org/way/1280476448"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Chattanooga",
        "address": "3901 Hixson Pike Chattanooga TN",
        "url": "https://www.walmart.com/store/3619/chattanooga-tn",
        "osm": "https://www.openstreetmap.org/node/5315598237"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Chattanooga",
        "address": "4150 Ringgold Road East Ridge TN",
        "url": "https://www.walmart.com/store/4692/east-ridge-tn",
        "osm": "https://www.openstreetmap.org/way/645460229"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Chattanooga",
        "address": "490 Greenway View Drive Chattanooga TN",
        "url": "https://www.walmart.com/store/5251-chattanooga-tn",
        "osm": "https://www.openstreetmap.org/way/51790885"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Chattanooga",
        "address": "501 Signal Mountain Road Chattanooga TN",
        "url": "https://www.walmart.com/store/3659-chattanooga-tn",
        "osm": "https://www.openstreetmap.org/way/52003040"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Chattanooga",
        "address": "3550 Cummings Highway Chattanooga TN",
        "url": "https://www.walmart.com/store/3660-chattanooga-tn",
        "osm": "https://www.openstreetmap.org/way/80438138"
      },
      {
        "name": "Whole Foods Market",
        "place": "Chattanooga",
        "address": "301 Manufacturers Road Chattanooga TN",
        "url": "https://www.wholefoodsmarket.com/stores/chattanooga",
        "osm": "https://www.openstreetmap.org/node/2926799404"
      },
      {
        "name": "World Tour Market",
        "place": "Chattanooga",
        "address": "Chattanooga",
        "url": "https://www.openstreetmap.org/node/11935585035",
        "osm": "https://www.openstreetmap.org/node/11935585035"
      }
    ],
    "transit": [
      {
        "name": "CARTA",
        "fare": "Người lớn $1,50 · người cao tuổi / khuyết tật $0,75 · vé 31 ngày $50 · CARTA GO $2.",
        "url": "https://www.gocarta.org/fares/"
      }
    ],
    "cars": [
      {
        "title": "Jeep for sale",
        "price": 26000.0,
        "priceLabel": "$26,000",
        "location": "Soddy Daisy",
        "url": "https://www.craigslist.org/view/d/soddy-daisy-jeep-for-sale/5QWgmgvLQcLkS2n1REiE8X",
        "thumbnail": "https://images.craigslist.org/00C0C_f8R793OGeIW_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2008 JEEP WRANGLER RUBICON WITH RIPP SUPERCHARGER",
        "price": 13000.0,
        "priceLabel": "$13,000",
        "location": "Dunlap",
        "url": "https://www.craigslist.org/view/d/dunlap-2008-jeep-wrangler-rubicon-with/pqa3GHBua2yYR1Y7JfyTqV",
        "thumbnail": "https://images.craigslist.org/00f0f_9O1doJ4Xt22_0x20oM_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2016 fiat 500x only 106k $7500 obo!!!",
        "price": 7500.0,
        "priceLabel": "$7,500",
        "location": "Cleveland",
        "url": "https://www.craigslist.org/view/d/cleveland-2016-fiat-500x-only-106k-7500/iQE613vkdBuJa4Pkdm79J5",
        "thumbnail": "https://images.craigslist.org/00Q0Q_f5bCZrH99Gh_0Wk0Mo_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2018 jeep grand cherokee Laredo 4x4 $12,900 obo!!!",
        "price": 12900.0,
        "priceLabel": "$12,900",
        "location": "Cleveland",
        "url": "https://www.craigslist.org/view/d/cleveland-2018-jeep-grand-cherokee/jTp3x6LP4xS6H6XQmmw9DF",
        "thumbnail": "https://images.craigslist.org/00c0c_aRVS8e5KMm2_0T40LS_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "🔥 2023 Jeep Wrangler Unlimited Rubicon 4x4 – Fully Loaded | 35” Tires",
        "price": 30900.0,
        "priceLabel": "$30,900",
        "location": "Dalton",
        "url": "https://www.craigslist.org/view/d/dalton-jeep-wrangler-unlimited-rubicon/cSZ83cMpHoVKjs6NNk59A9",
        "thumbnail": "https://images.craigslist.org/00101_8eWzVyXBp4O_0t20CI_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2008 Volvo S60 2.5T",
        "price": 2950.0,
        "priceLabel": "$2,950",
        "location": "Chattanooga",
        "url": "https://www.craigslist.org/view/d/chattanooga-2008-volvo-s60-25t/5HUaQ11gmLHkd7NVGj3PCW",
        "thumbnail": "https://images.craigslist.org/00m0m_kwFQ6bi5yrT_0CI0Cy_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2010 Mini Cooper Clubman Low Miles",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Chickamauga",
        "url": "https://www.craigslist.org/view/d/chickamauga-2010-mini-cooper-clubman/pt8nf5LgmHLVmoHSYPTbhc",
        "thumbnail": "https://images.craigslist.org/01313_8jM23QrVuse_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2016 Chevy Equinix LTZ",
        "price": 4500.0,
        "priceLabel": "$4,500",
        "location": "Chickamauga",
        "url": "https://www.craigslist.org/view/d/chickamauga-2016-chevy-equinix-ltz/nuVXrWLDAfH5QuKFdsMv5W",
        "thumbnail": "https://images.craigslist.org/00C0C_cKodWP7RaDl_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2014 Hyundai Sonata",
        "price": 3800.0,
        "priceLabel": "$3,800",
        "location": "Chickamauga",
        "url": "https://www.craigslist.org/view/d/chickamauga-2014-hyundai-sonata/3aPoD7ChqDkaygpFxDgmAw",
        "thumbnail": "https://images.craigslist.org/00g0g_dvFZwaEmIRU_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2014 f150 4x4",
        "price": 9000.0,
        "priceLabel": "$9,000",
        "location": "Chickamauga",
        "url": "https://www.craigslist.org/view/d/chickamauga-2014-f150-4x4/ozpbG8dn8N7uDc2DXtwJx3",
        "thumbnail": "https://images.craigslist.org/00K0K_9ItOKpvElO3_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2020 Buick",
        "price": 3800.0,
        "priceLabel": "$3,800",
        "location": "Chickamauga",
        "url": "https://www.craigslist.org/view/d/chickamauga-2020-buick/rvSkpwcjuY2PcguxE2BQxL",
        "thumbnail": "https://images.craigslist.org/00N0N_7Y29xJZDZKX_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevy Tahoe",
        "price": 15500.0,
        "priceLabel": "$15,500",
        "location": "Chickamauga",
        "url": "https://www.craigslist.org/view/d/chickamauga-2015-chevy-tahoe/oz8c1QXsFTzTmFeABgobpY",
        "thumbnail": "https://images.craigslist.org/00t0t_26o5ZC0pEYY_0CI0t2_600x450.jpg",
        "site": "chattanooga",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://chattanooga.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "chattanooga"
  },
  "TN:Memphis": {
    "weather": {
      "station": "USW00013893",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013893&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 63.2,
      "summerF": 81.6,
      "autumnF": 64.4,
      "winterF": 44.3,
      "currentF": 37.4,
      "currentText": "Clear",
      "currentStation": "KMEM",
      "currentStationName": "Memphis International Airport",
      "currentUrl": "https://api.weather.gov/stations/KMEM/observations/latest",
      "currentTime": "2026-12-26T07:35:00+00:00"
    },
    "groceries": [
      {
        "name": "Aldi",
        "place": "Memphis",
        "address": "4056 Elvis Presley Boulevard Memphis TN",
        "url": "https://stores.aldi.us/tn/memphis/4056-elvis-presley-blvd",
        "osm": "https://www.openstreetmap.org/way/290216988"
      },
      {
        "name": "Aldi",
        "place": "Memphis",
        "address": "3176 Austin Peay Highway Memphis TN",
        "url": "https://stores.aldi.us/tn/memphis/3176-austin-peay-hwy",
        "osm": "https://www.openstreetmap.org/way/815576906"
      },
      {
        "name": "ALDI",
        "place": "Memphis",
        "address": "4720 Summer Avenue Memphis TN",
        "url": "https://stores.aldi.us/tn/memphis/4720-summer-ave",
        "osm": "https://www.openstreetmap.org/way/941621518"
      },
      {
        "name": "Breedlove Grocery",
        "place": "Memphis",
        "address": "Breedlove Street Memphis TN",
        "url": "https://www.openstreetmap.org/way/789357075",
        "osm": "https://www.openstreetmap.org/way/789357075"
      },
      {
        "name": "Cash Saver",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/node/14497371394",
        "osm": "https://www.openstreetmap.org/node/14497371394"
      },
      {
        "name": "Cash Saver",
        "place": "Memphis",
        "address": "1620 Madison Avenue Memphis TN",
        "url": "https://www.memphiscashsaver.com/",
        "osm": "https://www.openstreetmap.org/way/391736398"
      },
      {
        "name": "Gene Stimson's Big Star #14",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/way/1201537714",
        "osm": "https://www.openstreetmap.org/way/1201537714"
      },
      {
        "name": "Gene Stimson's Big Star #3",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/way/1201537712",
        "osm": "https://www.openstreetmap.org/way/1201537712"
      },
      {
        "name": "Gene's Stop & Shop Grocery",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/node/14092824660",
        "osm": "https://www.openstreetmap.org/node/14092824660"
      },
      {
        "name": "Gordin's Foods and Butcher Shoppe",
        "place": "Memphis",
        "address": "3226 Thomas Street Memphis",
        "url": "https://gordinsbutchershoppe.com/",
        "osm": "https://www.openstreetmap.org/node/13948871501"
      },
      {
        "name": "High Point Grocery",
        "place": "Memphis",
        "address": "469 High Point Terrace Memphis",
        "url": "https://www.highpointgrocery.com/",
        "osm": "https://www.openstreetmap.org/node/2326594332"
      },
      {
        "name": "Kroger",
        "place": "Memphis",
        "address": "1366 Poplar Avenue Memphis TN",
        "url": "https://www.kroger.com/stores/grocery/tn/memphis/poplar-cleveland/025/00415",
        "osm": "https://www.openstreetmap.org/node/2796596190"
      },
      {
        "name": "Kroger",
        "place": "Memphis",
        "address": "300 West Service Road West Memphis AR",
        "url": "https://www.kroger.com/stores/grocery/ar/west-memphis/w-memphis/025/00469",
        "osm": "https://www.openstreetmap.org/node/8389289058"
      },
      {
        "name": "Kroger",
        "place": "Memphis",
        "address": "4264 Summer Avenue Memphis TN",
        "url": "https://www.kroger.com/stores/grocery/tn/memphis/summer-avenue/025/00439",
        "osm": "https://www.openstreetmap.org/node/11802569669"
      },
      {
        "name": "Kroger",
        "place": "Memphis",
        "address": "2632 Frayser Boulevard Memphis TN",
        "url": "https://www.kroger.com/stores/grocery/tn/memphis/frayser/025/00425",
        "osm": "https://www.openstreetmap.org/node/11802569670"
      },
      {
        "name": "Kroger",
        "place": "Memphis",
        "address": "3444 Plaza Avenue Memphis TN",
        "url": "https://www.kroger.com/stores/grocery/tn/memphis/poplar-plaza/025/00488",
        "osm": "https://www.openstreetmap.org/way/283272768"
      },
      {
        "name": "Kroger",
        "place": "Memphis",
        "address": "1761 Union Avenue Memphis TN",
        "url": "https://www.kroger.com/stores/grocery/tn/memphis/union-ave/025/00402",
        "osm": "https://www.openstreetmap.org/way/602715700"
      },
      {
        "name": "New Chicago Grocery",
        "place": "Memphis",
        "address": "1292 North Bellevue Boulevard Memphis TN",
        "url": "https://www.openstreetmap.org/way/791515881",
        "osm": "https://www.openstreetmap.org/way/791515881"
      },
      {
        "name": "Save-A-Lot",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/node/14497391047",
        "osm": "https://www.openstreetmap.org/node/14497391047"
      },
      {
        "name": "South Point Grocery",
        "place": "Memphis",
        "address": "136 Webster Avenue Memphis TN",
        "url": "https://www.openstreetmap.org/way/403269841",
        "osm": "https://www.openstreetmap.org/way/403269841"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Memphis",
        "address": "576 South Perkins Memphis TN",
        "url": "https://www.sprouts.com/store/tn/memphis/east-memphis/",
        "osm": "https://www.openstreetmap.org/node/11802566368"
      },
      {
        "name": "Stepherson's",
        "place": "Memphis",
        "address": "3942 Macon Road Memphis TN",
        "url": "https://www.openstreetmap.org/node/9143702230",
        "osm": "https://www.openstreetmap.org/node/9143702230"
      },
      {
        "name": "Sunshine Grocery",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/way/758793509",
        "osm": "https://www.openstreetmap.org/way/758793509"
      },
      {
        "name": "Superlo Foods",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/node/2605170032",
        "osm": "https://www.openstreetmap.org/node/2605170032"
      },
      {
        "name": "Superlo Foods",
        "place": "Memphis",
        "address": "2269 Lamar Avenue Memphis",
        "url": "https://www.openstreetmap.org/node/2796632932",
        "osm": "https://www.openstreetmap.org/node/2796632932"
      },
      {
        "name": "Superlo Foods",
        "place": "Memphis",
        "address": "3327 North Watkins Street Memphis TN",
        "url": "https://www.openstreetmap.org/way/807337180",
        "osm": "https://www.openstreetmap.org/way/807337180"
      },
      {
        "name": "The Fresh Market",
        "place": "Memphis",
        "address": "Memphis",
        "url": "https://www.openstreetmap.org/way/280420612",
        "osm": "https://www.openstreetmap.org/way/280420612"
      },
      {
        "name": "Viet Hoa Food Market",
        "place": "Memphis",
        "address": "40 North Cleveland Street Memphis TN",
        "url": "https://www.viethoafood.com/",
        "osm": "https://www.openstreetmap.org/node/8816103393"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Memphis",
        "address": "2100 Highway 77 Marion AR",
        "url": "https://www.walmart.com/store/4654-marion-ar",
        "osm": "https://www.openstreetmap.org/way/499747003"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Memphis",
        "address": "798 West Service Road West Memphis AR",
        "url": "https://www.walmart.com/store/70-west-memphis-ar",
        "osm": "https://www.openstreetmap.org/way/903252941"
      }
    ],
    "transit": [
      {
        "name": "Memphis Area Transit Authority (MATA)",
        "fare": "Chương trình Zero Fare đang áp dụng: các chuyến hiện không thu phí. Giá niêm yết: người lớn $1,00 · người cao tuổi / khuyết tật $0,50 · vé ngày $2.",
        "url": "https://www.matatransit.com/fares/"
      }
    ],
    "cars": [
      {
        "title": "JEEP WRANGLER LIMITED 2017",
        "price": 16500.0,
        "priceLabel": "$16,500",
        "location": "Byhalia",
        "url": "https://www.craigslist.org/view/d/byhalia-jeep-wrangler-limited-2017/63xvre7KEvWp6tL2fqg7xx",
        "thumbnail": "https://images.craigslist.org/00101_Sx3Htn5ZxA_0t20CI_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2009 Honda Accord LX Sedan — Extremely Clean!",
        "price": 6900.0,
        "priceLabel": "$6,900",
        "location": "Memphis",
        "url": "https://www.craigslist.org/view/d/memphis-2009-honda-accord-lx-sedan/nJDSHj1ztAij6F3SN9Wj4f",
        "thumbnail": "https://images.craigslist.org/00B0B_lRyuzErV4H6_0CI0t2_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2016 Nissan Rogue SV AWD",
        "price": 6800.0,
        "priceLabel": "$6,800",
        "location": "Cordova",
        "url": "https://www.craigslist.org/view/d/cordova-2016-nissan-rogue-sv-awd/mumUo71eaEVJC7a68x1gTz",
        "thumbnail": "https://images.craigslist.org/00K0K_6QXdnM56j4q_0CI0t2_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2014 CHRYSLER 200 LX",
        "price": 3800.0,
        "priceLabel": "$3,800",
        "location": "Greenwood",
        "url": "https://www.craigslist.org/view/d/greenwood-2014-chrysler-200-lx/7d1TwY9r4M1Sc6g4iqrAL6",
        "thumbnail": "https://images.craigslist.org/01717_jd6SsSkVdTR_07x05E_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "Chrysler-HEMI-300 SRT Design Edition 2008-Excellent Car for Parts",
        "price": 4000.0,
        "priceLabel": "$4,000",
        "location": "Memphis",
        "url": "https://www.craigslist.org/view/d/memphis-chrysler-hemi-300-srt-design/tucdr233XKf3crydqNNXqi",
        "thumbnail": "https://images.craigslist.org/00H0H_2H8vNOmE3Oo_0ak07K_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2016 chrysler town and country",
        "price": 4250.0,
        "priceLabel": "$4,250",
        "location": "Atoka",
        "url": "https://www.craigslist.org/view/d/atoka-2016-chrysler-town-and-country/3T9FxFqu2PGv4jZt6phboV",
        "thumbnail": "https://images.craigslist.org/00a0a_fo3c0lfzjMT_0x20oM_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "1998 Ford f-150",
        "price": 6500.0,
        "priceLabel": "$6,500",
        "location": "Olive Branch",
        "url": "https://www.craigslist.org/view/d/olive-branch-1998-ford-150/nQDWwTD2WGvZWgte91sMB4",
        "thumbnail": "https://images.craigslist.org/00t0t_3Yx7ftu5cNe_0CI0t2_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevrolet Tahoe LT",
        "price": 13900.0,
        "priceLabel": "$13,900",
        "location": "Southaven",
        "url": "https://www.craigslist.org/view/d/southaven-2015-chevrolet-tahoe-lt/v23ErhpdoK3YjFYFPeanFL",
        "thumbnail": "https://images.craigslist.org/00b0b_4Nkgk1htLiU_0t20CI_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2014 Nissan Maxima for sale",
        "price": 5500.0,
        "priceLabel": "$5,500",
        "location": "Brunswick",
        "url": "https://www.craigslist.org/view/d/brunswick-2014-nissan-maxima-for-sale/5RVhQBXzecgwmgLCnZsHQd",
        "thumbnail": "https://images.craigslist.org/00y0y_1UdOYo9ZZgR_0CI0t2_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2017 NISSAN PATHFINDER SL",
        "price": 4900.0,
        "priceLabel": "$4,900",
        "location": "Greenwood",
        "url": "https://www.craigslist.org/view/d/greenwood-2017-nissan-pathfinder-sl/47NVmccLzsze3qAfue9hD8",
        "thumbnail": "https://images.craigslist.org/00n0n_fXl88qTAHLs_0CI0t2_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2017 Nissan Sentra",
        "price": 4999.0,
        "priceLabel": "$4,999",
        "location": "Collierville",
        "url": "https://www.craigslist.org/view/d/collierville-2017-nissan-sentra/jkjnAEKQQAJYNVVNWoAwjH",
        "thumbnail": "https://images.craigslist.org/01313_4xj4pgDL3ab_0CI0t2_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      },
      {
        "title": "2012 Ford Expedition Limited Fully Loaded",
        "price": 4900.0,
        "priceLabel": "$4,900",
        "location": "Memphis",
        "url": "https://www.craigslist.org/view/d/memphis-2012-ford-expedition-limited/imka3NWzbhGpTYQuYZpzaU",
        "thumbnail": "https://images.craigslist.org/00606_fgX6JAdDvC8_0t20CI_600x450.jpg",
        "site": "memphis",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://memphis.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "memphis"
  },
  "FL:Tampa": {
    "weather": {
      "station": "USW00012842",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00012842&dataTypes=MLY-TAVG-NORMAL,MLY-PRCP-NORMAL&format=json",
      "springF": 74,
      "summerF": 83.6,
      "autumnF": 76.6,
      "winterF": 63.9,
      "currentF": 46.4,
      "currentText": "Clear",
      "currentStation": "KTPA",
      "currentStationName": "Tampa, Tampa International Airport",
      "currentUrl": "https://api.weather.gov/stations/KTPA/observations/latest",
      "currentTime": "2026-12-30T06:55:00+00:00"
    },
    "groceries": [
      {
        "name": "Winn-Dixie",
        "place": "Tampa",
        "address": "805 East Drive M.L.K. Jr Boulevard Tampa FL",
        "url": "https://www.openstreetmap.org/node/308282672",
        "osm": "https://www.openstreetmap.org/node/308282672"
      },
      {
        "name": "Oceanic Oriental Market",
        "place": "Tampa",
        "address": "1609 North Tampa Street Tampa FL",
        "url": "https://www.openstreetmap.org/node/321454180",
        "osm": "https://www.openstreetmap.org/node/321454180"
      },
      {
        "name": "B&D Supermarket",
        "place": "Tampa",
        "address": "North 40th Street Tampa FL",
        "url": "https://www.openstreetmap.org/node/487844321",
        "osm": "https://www.openstreetmap.org/node/487844321"
      },
      {
        "name": "Save-A-Lot",
        "place": "Tampa",
        "address": "East Broadway Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/488001890",
        "osm": "https://www.openstreetmap.org/node/488001890"
      },
      {
        "name": "Publix",
        "place": "Tampa",
        "address": "6001 North Nebraska Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/493885542",
        "osm": "https://www.openstreetmap.org/node/493885542"
      },
      {
        "name": "Aldi",
        "place": "Tampa",
        "address": "2100 West Swann Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/1768191489",
        "osm": "https://www.openstreetmap.org/node/1768191489"
      },
      {
        "name": "Publix",
        "place": "Tampa",
        "address": "2724 West Hillsborough Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/1953458528",
        "osm": "https://www.openstreetmap.org/node/1953458528"
      },
      {
        "name": "Rollin' Oats",
        "place": "Tampa",
        "address": "North Mac Dill Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/2615819472",
        "osm": "https://www.openstreetmap.org/node/2615819472"
      },
      {
        "name": "Sanwa Farmer's Market",
        "place": "Tampa",
        "address": "Tampa FL",
        "url": "https://www.openstreetmap.org/node/2903719953",
        "osm": "https://www.openstreetmap.org/node/2903719953"
      },
      {
        "name": "Tampa Olive Oil Company",
        "place": "Tampa",
        "address": "Tampa FL",
        "url": "https://www.openstreetmap.org/node/3353159871",
        "osm": "https://www.openstreetmap.org/node/3353159871"
      },
      {
        "name": "Caciatore & Sons",
        "place": "Tampa",
        "address": "3614 North Armenia Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/5105451782",
        "osm": "https://www.openstreetmap.org/node/5105451782"
      },
      {
        "name": "Winn-Dixie",
        "place": "Tampa",
        "address": "4056 North Armenia Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/5105464264",
        "osm": "https://www.openstreetmap.org/node/5105464264"
      },
      {
        "name": "Publix",
        "place": "Tampa",
        "address": "3838 Britton Plaza Tampa FL",
        "url": "https://www.openstreetmap.org/node/5914120485",
        "osm": "https://www.openstreetmap.org/node/5914120485"
      },
      {
        "name": "Whole Foods Market",
        "place": "Tampa",
        "address": "3740 West Cypress Street Tampa FL",
        "url": "https://www.openstreetmap.org/node/9102211033",
        "osm": "https://www.openstreetmap.org/node/9102211033"
      },
      {
        "name": "Publix",
        "place": "Tampa",
        "address": "1313 South Dale Mabry Highway Tampa FL",
        "url": "https://www.openstreetmap.org/node/11581706153",
        "osm": "https://www.openstreetmap.org/node/11581706153"
      },
      {
        "name": "Publix",
        "place": "Tampa",
        "address": "4900 West Kennedy Boulevard Tampa FL",
        "url": "https://www.openstreetmap.org/node/11581706154",
        "osm": "https://www.openstreetmap.org/node/11581706154"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Tampa",
        "address": "1523 South Dale Mabry Highway Tampa FL",
        "url": "https://www.openstreetmap.org/node/11879279012",
        "osm": "https://www.openstreetmap.org/node/11879279012"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Tampa",
        "address": "101 West 7th Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/node/11879279013",
        "osm": "https://www.openstreetmap.org/node/11879279013"
      },
      {
        "name": "H Mart Tampa - Coming Soon",
        "place": "Tampa",
        "address": "3948 W Hillsborough Ave Tampa FL",
        "url": "https://www.openstreetmap.org/node/13975716738",
        "osm": "https://www.openstreetmap.org/node/13975716738"
      },
      {
        "name": "The Fresh Market",
        "place": "Tampa",
        "address": "3722 Henderson Boulevard Tampa FL",
        "url": "https://www.openstreetmap.org/node/14053152340",
        "osm": "https://www.openstreetmap.org/node/14053152340"
      },
      {
        "name": "Duckweed Urban Grocery",
        "place": "Tampa",
        "address": "117 North 12th Street Tampa FL",
        "url": "https://www.openstreetmap.org/node/14062476522",
        "osm": "https://www.openstreetmap.org/node/14062476522"
      },
      {
        "name": "Publix",
        "place": "Tampa",
        "address": "243 Bayshore Boulevard Tampa FL",
        "url": "https://www.openstreetmap.org/way/111699370",
        "osm": "https://www.openstreetmap.org/way/111699370"
      },
      {
        "name": "Winn-Dixie",
        "place": "Tampa",
        "address": "Tampa FL",
        "url": "https://www.openstreetmap.org/way/308030539",
        "osm": "https://www.openstreetmap.org/way/308030539"
      },
      {
        "name": "Huracan Supermarket",
        "place": "Tampa",
        "address": "402 East Sligh Avenue Tampa FL",
        "url": "https://www.openstreetmap.org/way/523648360",
        "osm": "https://www.openstreetmap.org/way/523648360"
      }
    ],
    "transit": [
      {
        "name": "HART",
        "fare": "Vé 1 chiều $2,00 · ngày $4,00 · 31 ngày $65.",
        "url": "https://www.gohart.org/fares"
      }
    ],
    "cars": [
      {
        "title": "2011 Subaru outback",
        "price": 4000,
        "priceLabel": "$4,000",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/porter-2011-subaru-outback/cjvJpt5Hc63GhYEEjam75b",
        "thumbnail": "https://images.craigslist.org/00Y0Y_4HgyN3BRALd_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2015 Nissan Murano",
        "price": 6500,
        "priceLabel": "$6,500",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/houston-2015-nissan-murano/ugfux62DMa9Tz1QQpKFczH",
        "thumbnail": "https://images.craigslist.org/00A0A_cFX20GDfNHA_0lM0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "1998 Toyota Tacoma SR5",
        "price": 9995,
        "priceLabel": "$9,995",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/galveston-1998-toyota-tacoma-sr5/dL5SShjVFsz6EHwWQCjpdk",
        "thumbnail": "https://images.craigslist.org/00w0w_9LZamP7Vz8_0x20oM_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2000 Mercedes S500",
        "price": 1500,
        "priceLabel": "$1,500",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/glen-flora-2000-mercedes-s500/crWLVubqR1mkWo51Ka6sD3",
        "thumbnail": "https://images.craigslist.org/00808_1Lh5EBSsTAs_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2017 honda hrv 8900 o cambio",
        "price": 8900,
        "priceLabel": "$8,900",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/houston-2017-honda-hrv-8900-cambio/3NSSLfXob7fKwNufSvucbZ",
        "thumbnail": "https://images.craigslist.org/00F0F_LICwolTYeZ_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2015 Honda Civic EX-L",
        "price": 2000,
        "priceLabel": "$2,000",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/houston-2015-honda-civic-ex/r3BDnwAJQj1RqY9UoYFNEN",
        "thumbnail": "https://images.craigslist.org/00000_lF3isu2xr8C_08X06I_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2014 Honda Odyssey EX-L",
        "price": 6500,
        "priceLabel": "$6,500",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/tomball-2014-honda-odyssey-ex/1amC1oNhaJLpNu6sJgHU7i",
        "thumbnail": "https://images.craigslist.org/00V0V_lsb7Rel6XgK_0wl0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "1955 Chevy truck",
        "price": 35500,
        "priceLabel": "$35,500",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/houston-1955-chevy-truck/83Fmnr3HcjuNK7znodRSEA",
        "thumbnail": "https://images.craigslist.org/00l0l_bW6Ft668fvv_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2018 kia forte S sedan",
        "price": 5300,
        "priceLabel": "$5,300",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/houston-2018-kia-forte-sedan/26q25z2z54dNENyV3h7Pgu",
        "thumbnail": "https://images.craigslist.org/00n0n_jbLhVZB54QO_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "Chrysler Apen",
        "price": 1000,
        "priceLabel": "$1,000",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/houston-chrysler-apen/ewhKQDvcmtpUtMYGQuxgnk",
        "thumbnail": "https://images.craigslist.org/01616_3t1vPbKztu3_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "GMC Yukon runs great",
        "price": 3500,
        "priceLabel": "$3,500",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/sugar-land-gmc-yukon-runs-great/wWrCU1xjM35JqbR6WLBsxu",
        "thumbnail": "https://images.craigslist.org/00505_hBddQfNyQ9F_0jm0ew_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2011 Infiniti G25",
        "price": 4500,
        "priceLabel": "$4,500",
        "location": "Tampa",
        "url": "https://www.craigslist.org/view/d/pasadena-2011-infiniti-g25/x7Y7jDdwPYoE8ruqhAwhVC",
        "thumbnail": "https://images.craigslist.org/00s0s_8PWPvgHuROZ_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://tampa.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "tampa"
  },
  "FL:Orlando": {
    "weather": {
      "station": "USW00012815",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00012815&dataTypes=MLY-TAVG-NORMAL,MLY-PRCP-NORMAL&format=json",
      "springF": 72.3,
      "summerF": 82.1,
      "autumnF": 74.9,
      "winterF": 62.5,
      "currentF": 46.4,
      "currentText": "",
      "currentStation": "KMCO",
      "currentStationName": "Orlando, Orlando International Airport",
      "currentUrl": "https://api.weather.gov/stations/KMCO/observations/latest",
      "currentTime": "2026-12-30T04:53:00+00:00"
    },
    "groceries": [
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "4402 Curry Ford Road Orlando FL",
        "url": "https://www.openstreetmap.org/node/943127931",
        "osm": "https://www.openstreetmap.org/node/943127931"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "1501 Meeting Place Orlando FL",
        "url": "https://www.openstreetmap.org/node/943127957",
        "osm": "https://www.openstreetmap.org/node/943127957"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "741 South Orlando Avenue Orlando FL",
        "url": "https://www.openstreetmap.org/node/943127981",
        "osm": "https://www.openstreetmap.org/node/943127981"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "400 Central Boulevard Orlando FL",
        "url": "https://www.openstreetmap.org/node/2985580060",
        "osm": "https://www.openstreetmap.org/node/2985580060"
      },
      {
        "name": "Trader Joe's",
        "place": "Orlando",
        "address": "131 Orlando Avenue Orlando FL",
        "url": "https://www.openstreetmap.org/node/3195118369",
        "osm": "https://www.openstreetmap.org/node/3195118369"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Orlando",
        "address": "1101 South Goldwyn Orlando FL",
        "url": "https://www.openstreetmap.org/node/5315598115",
        "osm": "https://www.openstreetmap.org/node/5315598115"
      },
      {
        "name": "Troical Supermarket",
        "place": "Orlando",
        "address": "Orlando FL",
        "url": "https://www.openstreetmap.org/node/6653488349",
        "osm": "https://www.openstreetmap.org/node/6653488349"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "440 North Orlando Avenue Orlando FL",
        "url": "https://www.openstreetmap.org/node/6680742129",
        "osm": "https://www.openstreetmap.org/node/6680742129"
      },
      {
        "name": "Indoor Farmer Market",
        "place": "Orlando",
        "address": "Orlando FL",
        "url": "https://www.openstreetmap.org/node/6939730987",
        "osm": "https://www.openstreetmap.org/node/6939730987"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "1500 East Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/node/8555577550",
        "osm": "https://www.openstreetmap.org/node/8555577550"
      },
      {
        "name": "Lotte Plaza Market",
        "place": "Orlando",
        "address": "3191 West Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/node/9367892474",
        "osm": "https://www.openstreetmap.org/node/9367892474"
      },
      {
        "name": "Winn-Dixie",
        "place": "Orlando",
        "address": "2960 Curry Ford Road Orlando FL",
        "url": "https://www.openstreetmap.org/node/9675906262",
        "osm": "https://www.openstreetmap.org/node/9675906262"
      },
      {
        "name": "ALDI",
        "place": "Orlando",
        "address": "3230 East Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/node/10702329905",
        "osm": "https://www.openstreetmap.org/node/10702329905"
      },
      {
        "name": "iFresh Market",
        "place": "Orlando",
        "address": "2415 East Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/node/10796676443",
        "osm": "https://www.openstreetmap.org/node/10796676443"
      },
      {
        "name": "Dong-A Supermarket",
        "place": "Orlando",
        "address": "816 North Mills Avenue Orlando FL",
        "url": "https://www.openstreetmap.org/node/11007078279",
        "osm": "https://www.openstreetmap.org/node/11007078279"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Orlando",
        "address": "2530 East Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/node/11455494562",
        "osm": "https://www.openstreetmap.org/node/11455494562"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "2335 North Orange Blossom Trail Orlando FL",
        "url": "https://www.openstreetmap.org/node/11873838525",
        "osm": "https://www.openstreetmap.org/node/11873838525"
      },
      {
        "name": "Super Oriental Market",
        "place": "Orlando",
        "address": "2100 East Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/node/13160531198",
        "osm": "https://www.openstreetmap.org/node/13160531198"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "1500 East Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/way/80905854",
        "osm": "https://www.openstreetmap.org/way/80905854"
      },
      {
        "name": "The Fresh Market",
        "place": "Orlando",
        "address": "Orlando FL",
        "url": "https://www.openstreetmap.org/way/308291905",
        "osm": "https://www.openstreetmap.org/way/308291905"
      },
      {
        "name": "Family Food Supermarket",
        "place": "Orlando",
        "address": "Orlando FL",
        "url": "https://www.openstreetmap.org/way/313780395",
        "osm": "https://www.openstreetmap.org/way/313780395"
      },
      {
        "name": "Publix",
        "place": "Orlando",
        "address": "2873 South Orange Avenue Orlando FL",
        "url": "https://www.openstreetmap.org/way/406324421",
        "osm": "https://www.openstreetmap.org/way/406324421"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Orlando",
        "address": "2715 South Orange Avenue Orlando FL",
        "url": "https://www.openstreetmap.org/way/406324427",
        "osm": "https://www.openstreetmap.org/way/406324427"
      },
      {
        "name": "1st Oriental Market",
        "place": "Orlando",
        "address": "5132 West Colonial Drive Orlando FL",
        "url": "https://www.openstreetmap.org/way/465253079",
        "osm": "https://www.openstreetmap.org/way/465253079"
      }
    ],
    "transit": [
      {
        "name": "LYNX",
        "fare": "Vé 1 chiều $2,00 · ngày $4,50 · 30 ngày $50.",
        "url": "https://www.golynx.com/fares-passes.stml"
      }
    ],
    "cars": [
      {
        "title": "2007 Dodge Ram 1500",
        "price": 6750,
        "priceLabel": "$6,750",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-2007-dodge-ram-1500/42v9hBK8Gwrv9ZbJhBP4in",
        "thumbnail": "https://images.craigslist.org/00909_lA5iSKHDyoT_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2023 Ford Transit bucket van with Versalift aerial boom",
        "price": 75000,
        "priceLabel": "$75,000",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/manor-2023-ford-transit-bucket-van-with/oUz7EyZKMpAuAknAmjd1Ac",
        "thumbnail": "https://images.craigslist.org/01414_3o4eb8XJvpn_0fu0d7_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2016 Toyota Prius TWO ECO",
        "price": 8900,
        "priceLabel": "$8,900",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-2016-toyota-prius-two-eco/nTKDqr9fc7V6X1GfVZ3t6F",
        "thumbnail": "https://images.craigslist.org/00S0S_aR9m6IyeJ5a_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2019 Subaru Ascent Premium 8-Passenger",
        "price": 9400,
        "priceLabel": "$9,400",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-2019-subaru-ascent-premium/dDnvUTrJeBwieaHq4PJtsG",
        "thumbnail": "https://images.craigslist.org/00g0g_jvPvihBPWiT_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2019 Kia Sportage",
        "price": 5500,
        "priceLabel": "$5,500",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-2019-kia-sportage/x3ovCDeNoqayP3Nk65e2FH",
        "thumbnail": "https://images.craigslist.org/00O0O_z8GtH6ajrM_0t20CI_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "1996 CHEROKEE 4X4",
        "price": 1800,
        "priceLabel": "$1,800",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-1996-cherokee-4x4/p5H6WSneke171aYkx8rumj",
        "thumbnail": "https://images.craigslist.org/00L0L_YUIC5JVvss_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "RAM 3500 Crew cab and Chassis",
        "price": 11500,
        "priceLabel": "$11,500",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-ram-3500-crew-cab-and-chassis/mwD1UL4emGGXDSrwNhmi3Q",
        "thumbnail": "https://images.craigslist.org/00101_aJhEWFsNFK7_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "1997 Tahoe 2 door Sport Z71",
        "price": 9950,
        "priceLabel": "$9,950",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-1997-tahoe-door-sport-z71/pZn1421UFD68WQPoay52cY",
        "thumbnail": "https://images.craigslist.org/01010_auomUMWGgCR_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2007 HONDA ACCORD EXL  ONE OWNER",
        "price": 3950,
        "priceLabel": "$3,950",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-2007-honda-accord-exl-one-owner/4kw8kRRnFM7g28uiEqnCpD",
        "thumbnail": "https://images.craigslist.org/00505_hPkNxDJguiI_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford Escape EcoBoost Sport Utility",
        "price": 5500,
        "priceLabel": "$5,500",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/san-antonio-2014-ford-escape-ecoboost/7YGDUVzrwaJAcSzsrMNdtm",
        "thumbnail": "https://images.craigslist.org/00707_2tmwvyW3W6O_0x20oM_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "Ford E-350 SD Motor Home",
        "price": 19900,
        "priceLabel": "$19,900",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/leander-ford-350-sd-motor-home/5ettfUBjFE8g7wPgWENiSt",
        "thumbnail": "https://images.craigslist.org/00E0E_6SwaQ1v9DuU_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "TWO OWNERS 2016 Dodge Charger SXT 88K MILE",
        "price": 13000,
        "priceLabel": "$13,000",
        "location": "Orlando",
        "url": "https://www.craigslist.org/view/d/austin-two-owners-2016-dodge-charger/h6cmVmyD6VqHvE3Cn2KTQy",
        "thumbnail": "https://images.craigslist.org/00Z0Z_bwinxP7N5AC_0cU09G_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://orlando.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "orlando"
  },
  "VA:Falls Church": {
    "weather": {
      "station": "USW00013743",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013743&dataTypes=MLY-TAVG-NORMAL,MLY-PRCP-NORMAL&format=json",
      "springF": 57.7,
      "summerF": 78.9,
      "autumnF": 61,
      "winterF": 39.7,
      "currentF": 39,
      "currentText": "Cloudy",
      "currentStation": "KDCA",
      "currentStationName": "Washington, Reagan National Airport",
      "currentUrl": "https://api.weather.gov/stations/KDCA/observations/latest",
      "currentTime": "2026-12-30T06:52:00+00:00"
    },
    "groceries": [
      {
        "name": "Giant",
        "place": "Falls Church",
        "address": "1230 West Broad Street Falls Church VA",
        "url": "https://www.openstreetmap.org/node/764847573",
        "osm": "https://www.openstreetmap.org/node/764847573"
      },
      {
        "name": "Safeway",
        "place": "Falls Church",
        "address": "1688 Anderson Road Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1057602419",
        "osm": "https://www.openstreetmap.org/node/1057602419"
      },
      {
        "name": "Giant",
        "place": "Falls Church",
        "address": "1454 Chain Bridge Road Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1059130574",
        "osm": "https://www.openstreetmap.org/node/1059130574"
      },
      {
        "name": "Balducci's",
        "place": "Falls Church",
        "address": "6655 Old Dominion Drive Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1059130576",
        "osm": "https://www.openstreetmap.org/node/1059130576"
      },
      {
        "name": "Trader Joe's",
        "place": "Falls Church",
        "address": "1109 North Highland Street Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1534343994",
        "osm": "https://www.openstreetmap.org/node/1534343994"
      },
      {
        "name": "Giant",
        "place": "Falls Church",
        "address": "7137 Columbia Pike Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1652573042",
        "osm": "https://www.openstreetmap.org/node/1652573042"
      },
      {
        "name": "Great Wall",
        "place": "Falls Church",
        "address": "2982 Gallows Road Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1668112461",
        "osm": "https://www.openstreetmap.org/node/1668112461"
      },
      {
        "name": "Lidl",
        "place": "Falls Church",
        "address": "7511 Leesburg Pike Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1728088460",
        "osm": "https://www.openstreetmap.org/node/1728088460"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Falls Church",
        "address": "3115 Langston Boulevard Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1795642933",
        "osm": "https://www.openstreetmap.org/node/1795642933"
      },
      {
        "name": "Trader Joe's",
        "place": "Falls Church",
        "address": "7514 Leesburg Pike Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1808899347",
        "osm": "https://www.openstreetmap.org/node/1808899347"
      },
      {
        "name": "Aldi",
        "place": "Falls Church",
        "address": "8100 Arlington Boulevard Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1909817622",
        "osm": "https://www.openstreetmap.org/node/1909817622"
      },
      {
        "name": "MOM's Organic Market",
        "place": "Falls Church",
        "address": "8298 Glass Alley Falls Church VA",
        "url": "https://www.openstreetmap.org/node/1967372890",
        "osm": "https://www.openstreetmap.org/node/1967372890"
      },
      {
        "name": "Aldi",
        "place": "Falls Church",
        "address": "155 Hillwood Avenue Falls Church VA",
        "url": "https://www.openstreetmap.org/node/3839562400",
        "osm": "https://www.openstreetmap.org/node/3839562400"
      },
      {
        "name": "Al-Amal Super Market",
        "place": "Falls Church",
        "address": "3817 South George Mason Drive Falls Church VA",
        "url": "https://www.openstreetmap.org/node/4577758854",
        "osm": "https://www.openstreetmap.org/node/4577758854"
      },
      {
        "name": "Leyu Market",
        "place": "Falls Church",
        "address": "5820 Suite E Seminary Road Falls Church VA",
        "url": "https://www.openstreetmap.org/node/4577765497",
        "osm": "https://www.openstreetmap.org/node/4577765497"
      },
      {
        "name": "Vietnam Supermarket",
        "place": "Falls Church",
        "address": "Wilson Boulevard Falls Church VA",
        "url": "https://www.openstreetmap.org/node/4828428336",
        "osm": "https://www.openstreetmap.org/node/4828428336"
      },
      {
        "name": "India A-1 Grocery",
        "place": "Falls Church",
        "address": "4815 Langston Boulevard Falls Church VA",
        "url": "https://www.openstreetmap.org/node/5243213446",
        "osm": "https://www.openstreetmap.org/node/5243213446"
      },
      {
        "name": "Megamart Express",
        "place": "Falls Church",
        "address": "Falls Church VA",
        "url": "https://www.openstreetmap.org/node/6010861856",
        "osm": "https://www.openstreetmap.org/node/6010861856"
      },
      {
        "name": "Classic Cigars - British Goodies",
        "place": "Falls Church",
        "address": "2907 Wilson Boulevard Falls Church VA",
        "url": "https://www.openstreetmap.org/node/6045392446",
        "osm": "https://www.openstreetmap.org/node/6045392446"
      },
      {
        "name": "Harris Teeter",
        "place": "Falls Church",
        "address": "301 West Broad Street Falls Church VA",
        "url": "https://www.openstreetmap.org/node/6488323373",
        "osm": "https://www.openstreetmap.org/node/6488323373"
      },
      {
        "name": "Global Food",
        "place": "Falls Church",
        "address": "Falls Church VA",
        "url": "https://www.openstreetmap.org/node/6785728948",
        "osm": "https://www.openstreetmap.org/node/6785728948"
      },
      {
        "name": "Harris Teeter",
        "place": "Falls Church",
        "address": "2671 Avenir Place Falls Church VA",
        "url": "https://www.openstreetmap.org/node/6861299379",
        "osm": "https://www.openstreetmap.org/node/6861299379"
      },
      {
        "name": "La Bodega Supermarket",
        "place": "Falls Church",
        "address": "6170 Arlington Boulevard Falls Church VA",
        "url": "https://www.openstreetmap.org/node/7546757953",
        "osm": "https://www.openstreetmap.org/node/7546757953"
      },
      {
        "name": "Safeway",
        "place": "Falls Church",
        "address": "7397 Route 29 Falls Church VA",
        "url": "https://www.openstreetmap.org/node/7978979664",
        "osm": "https://www.openstreetmap.org/node/7978979664"
      }
    ],
    "transit": [
      {
        "name": "WMATA Metrorail và Metrobus",
        "fare": "Tàu theo khoảng cách, tối thiểu khoảng $2,25 · xe buýt $2,25.",
        "url": "https://www.wmata.com/fares/"
      },
      {
        "name": "Fairfax Connector",
        "fare": "Vé 1 chiều $2,00 · ngày $4,50.",
        "url": "https://www.fairfaxcounty.gov/connector/fares"
      }
    ],
    "cars": [
      {
        "title": "2021 F-350 Lariat 4x4 6.7 Power Stroke Diesel, 95k mi, rebuilt title",
        "price": 39500,
        "priceLabel": "$39,500",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/matthews-2021-350-lariat-4x4-67-power/x1VixeufLVBexZkStwBB93",
        "thumbnail": "https://images.craigslist.org/00w0w_cFbPIGeKsM6_0hw0nm_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2011 Toyota Tundra SR5 CrewMax 4x4",
        "price": 12500,
        "priceLabel": "$12,500",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/matthews-2011-toyota-tundra-sr5-crewmax/saZ9F8khWyuDeB3ivgYwWN",
        "thumbnail": "https://images.craigslist.org/00303_byXx8tsvVgO_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2006 Toyota Camry",
        "price": 1000,
        "priceLabel": "$1,000",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/charlotte-2006-toyota-camry/uJH8chP9F2M7Z9ZUjtJg4U",
        "thumbnail": "https://images.craigslist.org/00r0r_4A025lj6sbC_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2012 Honda pilot 2 wd",
        "price": 5500,
        "priceLabel": "$5,500",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/bessemer-city-2012-honda-pilot-wd/6GRJgStVw7eE2uohFKRdTj",
        "thumbnail": "https://images.craigslist.org/00F0F_eQ7s9CIHI1x_0t20CI_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2006 Dodge Ram 1500 SLT Quad Cab | 5.7L HEMI | 149k Miles",
        "price": 6200,
        "priceLabel": "$6,200",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/kannapolis-2006-dodge-ram-1500-slt-quad/9odYySQYZe3pBeNEGgRHRp",
        "thumbnail": "https://images.craigslist.org/00D0D_7lqrA75XVlG_0t20CI_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2022 Hummer MEV HXT Resort Vehicle",
        "price": 29900,
        "priceLabel": "$29,900",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/mooresville-2022-hummer-mev-hxt-resort/wdPcggwixZAWRvgDjxZL4s",
        "thumbnail": "https://images.craigslist.org/00e0e_aeTA3bStmRt_0i90dh_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2001ford taurus lx 3.0l 44xxxkm",
        "price": 5900,
        "priceLabel": "$5,900",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/charlotte-2001ford-taurus-lx-30l-44xxxkm/nQNbUsENwZdZzFegR11rbD",
        "thumbnail": "https://images.craigslist.org/00000_hDntc2VcJ2W_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford focus52km",
        "price": 7950,
        "priceLabel": "$7,950",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/charlotte-2014-ford-focus52km/imfmkiZjuSNntte1bzuoaF",
        "thumbnail": "https://images.craigslist.org/00P0P_2oXgx7GvThW_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2008 Ford Shelby GT 500",
        "price": 39900,
        "priceLabel": "$39,900",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/winston-salem-2008-ford-shelby-gt-500/83rrBdQFTtTFHnmg4VQkxK",
        "thumbnail": "https://images.craigslist.org/00i0i_2QN54Vlh2zB_0CI0hD_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "06 Toyota 4Runner Limited Full time 4wd v8 w/Navi",
        "price": 14900,
        "priceLabel": "$14,900",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/charlotte-06-toyota-4runner-limited/hDCiBRruRGJv5zLr2kXCSt",
        "thumbnail": "https://images.craigslist.org/00909_548PbwEyRSk_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2004 Toyota Tundra Double Cab SR5 4WD No rust No issues Clean Title",
        "price": 15300,
        "priceLabel": "$15,300",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/charlotte-2004-toyota-tundra-double-cab/bcj17D6pHsFcV3u1h7sS5C",
        "thumbnail": "https://images.craigslist.org/00S0S_gCtpLolTVWD_0CI0t2_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      },
      {
        "title": "2007 Toyota Tacoma",
        "price": 9800,
        "priceLabel": "$9,800",
        "location": "Falls Church",
        "url": "https://www.craigslist.org/view/d/waxhaw-2007-toyota-tacoma/ifzk2A9LH1QZcsc9ZUSi5A",
        "thumbnail": "https://images.craigslist.org/00e0e_eebEoBHXdF4_0hS0aY_600x450.jpg",
        "site": "charlotte",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://washingtondc.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "washingtondc"
  },
  "VA:Annandale": {
    "weather": {
      "station": "USW00013743",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013743&dataTypes=MLY-TAVG-NORMAL,MLY-PRCP-NORMAL&format=json",
      "springF": 57.7,
      "summerF": 78.9,
      "autumnF": 61,
      "winterF": 39.7,
      "currentF": 39,
      "currentText": "Cloudy",
      "currentStation": "KDCA",
      "currentStationName": "Washington, Reagan National Airport",
      "currentUrl": "https://api.weather.gov/stations/KDCA/observations/latest",
      "currentTime": "2026-12-30T06:52:00+00:00"
    },
    "groceries": [
      {
        "name": "Whole Foods Market",
        "place": "Annandale",
        "address": "6426 Springfield Plaza Annandale VA",
        "url": "https://www.openstreetmap.org/node/621048212",
        "osm": "https://www.openstreetmap.org/node/621048212"
      },
      {
        "name": "Trader Joe's",
        "place": "Annandale",
        "address": "6394 Springfield Plaza Annandale VA",
        "url": "https://www.openstreetmap.org/node/621048214",
        "osm": "https://www.openstreetmap.org/node/621048214"
      },
      {
        "name": "Safeway",
        "place": "Annandale",
        "address": "9622 Main Street Annandale VA",
        "url": "https://www.openstreetmap.org/node/626289378",
        "osm": "https://www.openstreetmap.org/node/626289378"
      },
      {
        "name": "Trader Joe's",
        "place": "Annandale",
        "address": "9464 Main Street Annandale VA",
        "url": "https://www.openstreetmap.org/node/906158821",
        "osm": "https://www.openstreetmap.org/node/906158821"
      },
      {
        "name": "Giant",
        "place": "Annandale",
        "address": "8320 Old Keene Mill Road Annandale VA",
        "url": "https://www.openstreetmap.org/node/929767650",
        "osm": "https://www.openstreetmap.org/node/929767650"
      },
      {
        "name": "Giant",
        "place": "Annandale",
        "address": "7137 Columbia Pike Annandale VA",
        "url": "https://www.openstreetmap.org/node/1652573042",
        "osm": "https://www.openstreetmap.org/node/1652573042"
      },
      {
        "name": "Great Wall",
        "place": "Annandale",
        "address": "2982 Gallows Road Annandale VA",
        "url": "https://www.openstreetmap.org/node/1668112461",
        "osm": "https://www.openstreetmap.org/node/1668112461"
      },
      {
        "name": "Giant",
        "place": "Annandale",
        "address": "6200 Little River Turnpike Annandale VA",
        "url": "https://www.openstreetmap.org/node/1837917921",
        "osm": "https://www.openstreetmap.org/node/1837917921"
      },
      {
        "name": "Aldi",
        "place": "Annandale",
        "address": "8100 Arlington Boulevard Annandale VA",
        "url": "https://www.openstreetmap.org/node/1909817622",
        "osm": "https://www.openstreetmap.org/node/1909817622"
      },
      {
        "name": "MOM's Organic Market",
        "place": "Annandale",
        "address": "8298 Glass Alley Annandale VA",
        "url": "https://www.openstreetmap.org/node/1967372890",
        "osm": "https://www.openstreetmap.org/node/1967372890"
      },
      {
        "name": "Giant",
        "place": "Annandale",
        "address": "6426 Springfield Plaza Annandale VA",
        "url": "https://www.openstreetmap.org/node/2340954797",
        "osm": "https://www.openstreetmap.org/node/2340954797"
      },
      {
        "name": "Smart Markets",
        "place": "Annandale",
        "address": "6417 Loisdale Road Annandale VA",
        "url": "https://www.openstreetmap.org/node/3200104117",
        "osm": "https://www.openstreetmap.org/node/3200104117"
      },
      {
        "name": "New Grand Mart",
        "place": "Annandale",
        "address": "Annandale VA",
        "url": "https://www.openstreetmap.org/node/3295724068",
        "osm": "https://www.openstreetmap.org/node/3295724068"
      },
      {
        "name": "Trader Joe's",
        "place": "Annandale",
        "address": "8402 Old Keene Mill Road Annandale VA",
        "url": "https://www.openstreetmap.org/node/3359956637",
        "osm": "https://www.openstreetmap.org/node/3359956637"
      },
      {
        "name": "Aldi",
        "place": "Annandale",
        "address": "155 Hillwood Avenue Annandale VA",
        "url": "https://www.openstreetmap.org/node/3839562400",
        "osm": "https://www.openstreetmap.org/node/3839562400"
      },
      {
        "name": "Leyu Market",
        "place": "Annandale",
        "address": "5820 Suite E Seminary Road Annandale VA",
        "url": "https://www.openstreetmap.org/node/4577765497",
        "osm": "https://www.openstreetmap.org/node/4577765497"
      },
      {
        "name": "Nazret Market",
        "place": "Annandale",
        "address": "Annandale VA",
        "url": "https://www.openstreetmap.org/node/4679411750",
        "osm": "https://www.openstreetmap.org/node/4679411750"
      },
      {
        "name": "Vietnam Supermarket",
        "place": "Annandale",
        "address": "Wilson Boulevard Annandale VA",
        "url": "https://www.openstreetmap.org/node/4828428336",
        "osm": "https://www.openstreetmap.org/node/4828428336"
      },
      {
        "name": "Harris Teeter",
        "place": "Annandale",
        "address": "301 West Broad Street Annandale VA",
        "url": "https://www.openstreetmap.org/node/6488323373",
        "osm": "https://www.openstreetmap.org/node/6488323373"
      },
      {
        "name": "Global Food",
        "place": "Annandale",
        "address": "Annandale VA",
        "url": "https://www.openstreetmap.org/node/6785728948",
        "osm": "https://www.openstreetmap.org/node/6785728948"
      },
      {
        "name": "Harris Teeter",
        "place": "Annandale",
        "address": "2671 Avenir Place Annandale VA",
        "url": "https://www.openstreetmap.org/node/6861299379",
        "osm": "https://www.openstreetmap.org/node/6861299379"
      },
      {
        "name": "La Bodega Supermarket",
        "place": "Annandale",
        "address": "6170 Arlington Boulevard Annandale VA",
        "url": "https://www.openstreetmap.org/node/7546757953",
        "osm": "https://www.openstreetmap.org/node/7546757953"
      },
      {
        "name": "La Latina Market",
        "place": "Annandale",
        "address": "Annandale VA",
        "url": "https://www.openstreetmap.org/node/7737725370",
        "osm": "https://www.openstreetmap.org/node/7737725370"
      },
      {
        "name": "Lidl",
        "place": "Annandale",
        "address": "6801 Commerce Street Annandale VA",
        "url": "https://www.openstreetmap.org/node/7737725371",
        "osm": "https://www.openstreetmap.org/node/7737725371"
      }
    ],
    "transit": [
      {
        "name": "Fairfax Connector",
        "fare": "Vé 1 chiều $2,00 · ngày $4,50.",
        "url": "https://www.fairfaxcounty.gov/connector/fares"
      },
      {
        "name": "WMATA Metrobus",
        "fare": "Vé xe buýt $2,25; tàu Metro gần tại West Falls Church hoặc Dunn Loring.",
        "url": "https://www.wmata.com/fares/"
      }
    ],
    "cars": [
      {
        "title": "1998 Chevrolet Corvette Convertible - Family-Owned for 20 Years",
        "price": 10000,
        "priceLabel": "$10,000",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/duluth-1998-chevrolet-corvette/66FPjfLawCwihRHV1CSHYZ",
        "thumbnail": "https://images.craigslist.org/00i0i_gttCeZnRFdu_0j10eg_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Porsche Macan S AWD, 100K Miles, No Accidents",
        "price": 15000,
        "priceLabel": "$15,000",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/alpharetta-2016-porsche-macan-awd-100k/qPdH3Y8q5hexPPDGc9pFay",
        "thumbnail": "https://images.craigslist.org/00Z0Z_hmFczFbHOdw_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevy Impala LTZ**Super Clean**Drives Excellent**",
        "price": 8500,
        "priceLabel": "$8,500",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/atlanta-2015-chevy-impala-ltzsuper/85aC8PvNQMszGjL8Qtip3U",
        "thumbnail": "https://images.craigslist.org/00r0r_I9eNFx2M0u_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 GLC 300",
        "price": 17000,
        "priceLabel": "$17,000",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/canton-2016-glc-300/hoskLs47ecH3KvcCT4bbtr",
        "thumbnail": "https://images.craigslist.org/01212_f9tCrEwJ7V5_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Chevy Tahoe LS",
        "price": 16000,
        "priceLabel": "$16,000",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/covington-2016-chevy-tahoe-ls/rz91rdEkbqxp75n2DUMUzF",
        "thumbnail": "https://images.craigslist.org/00Q0Q_ihzlLcXCgnk_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford Fusion SE Hybrid - 86K Miles | 2 Keys | Clean GA Title",
        "price": 8750,
        "priceLabel": "$8,750",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/atlanta-2013-ford-fusion-se-hybrid-86k/7EJVUKYwziQWf978RLD3CK",
        "thumbnail": "https://images.craigslist.org/00X0X_lL2bFwcnwsi_0lV0fC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 super reliable Nissan Ultima",
        "price": 3400,
        "priceLabel": "$3,400",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/atlanta-2016-super-reliable-nissan/uSpVXgPqcZr3NmxttkW58X",
        "thumbnail": "https://images.craigslist.org/00L0L_5eUvbsVAUBH_0CI0lC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "HONDA RIDGELINE 2009 4x4",
        "price": 3600,
        "priceLabel": "$3,600",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/norcross-honda-ridgeline-x4/4gsjPFHWhzW7pmx3J96qMs",
        "thumbnail": "https://images.craigslist.org/00Z0Z_9zEPNLtHRsi_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan NV 2500",
        "price": 11900,
        "priceLabel": "$11,900",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/douglasville-2018-nissan-nv-2500/ozY46TZrq2noZyDBKpqruk",
        "thumbnail": "https://images.craigslist.org/00h0h_lzsoY0YMxfj_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 Chevrolet Corvette",
        "price": 17500,
        "priceLabel": "$17,500",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/atlanta-2007-chevrolet-corvette/1R9FBqr2vnVXEGSLQKCEc5",
        "thumbnail": "https://images.craigslist.org/00d0d_hbKqV92Bih7_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015  CHRYSLER 200 WITH 131K MILES AND NEW EMISSIONS",
        "price": 5800,
        "priceLabel": "$5,800",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/lawrenceville-2015-chrysler-200-with/3vw6v5Rrb75W2xmqf97H1g",
        "thumbnail": "https://images.craigslist.org/00y0y_c0jEhZ1kWMR_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 LINCOLN TOWN CAR.",
        "price": 4300,
        "priceLabel": "$4,300",
        "location": "Annandale",
        "url": "https://www.craigslist.org/view/d/orchard-hill-2007-lincoln-town-car/hQWPidWG8esUXFreVWMfGB",
        "thumbnail": "https://images.craigslist.org/00m0m_1StLkzJzxSy_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://washingtondc.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "washingtondc"
  },
  "GA:Duluth": {
    "weather": {
      "station": "USW00013874",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013874&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 63.3,
      "summerF": 79.7,
      "autumnF": 64.6,
      "winterF": 46.9,
      "currentF": 26.6,
      "currentText": "",
      "currentStation": "KPDK",
      "currentStationName": "Atlanta, De Kalb-Peachtree Airport",
      "currentUrl": "https://api.weather.gov/stations/KPDK/observations/latest",
      "currentTime": "2026-12-26T07:30:00+00:00"
    },
    "groceries": [
      {
        "name": "Aldi",
        "place": "Duluth",
        "address": "2618 Pleasant Hill Road Duluth GA",
        "url": "https://stores.aldi.us/ga/duluth/2618-pleasant-hill-road",
        "osm": "https://www.openstreetmap.org/way/273054747"
      },
      {
        "name": "ALDI",
        "place": "Duluth",
        "address": "1165 Peachtree Industrial Boulevard Suwanee GA",
        "url": "https://stores.aldi.us/ga/suwanee/1165-peachtree-industrial-b",
        "osm": "https://www.openstreetmap.org/way/940885919"
      },
      {
        "name": "ASSI",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/461254807",
        "osm": "https://www.openstreetmap.org/way/461254807"
      },
      {
        "name": "City Farmers Market",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/97225672",
        "osm": "https://www.openstreetmap.org/way/97225672"
      },
      {
        "name": "Great Wall Supermarket",
        "place": "Duluth",
        "address": "2300 Pleasant Hill Road Duluth GA",
        "url": "https://www.openstreetmap.org/node/10203200026",
        "osm": "https://www.openstreetmap.org/node/10203200026"
      },
      {
        "name": "Ingles",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/264654305",
        "osm": "https://www.openstreetmap.org/way/264654305"
      },
      {
        "name": "Kroger",
        "place": "Duluth",
        "address": "3455 Peachtree Industrial Boulevard Duluth GA",
        "url": "https://www.kroger.com/stores/grocery/ga/duluth/peachtree-hill/011/00381",
        "osm": "https://www.openstreetmap.org/node/4527398296"
      },
      {
        "name": "Kroger",
        "place": "Duluth",
        "address": "3093 Steve Reynolds Boulevard Duluth GA",
        "url": "https://www.kroger.com/stores/grocery/ga/duluth/reynolds-crossing/011/00636",
        "osm": "https://www.openstreetmap.org/node/11617197105"
      },
      {
        "name": "Kroger",
        "place": "Duluth",
        "address": "6555 Sugarloaf Parkway Duluth GA",
        "url": "https://www.kroger.com/stores/grocery/ga/duluth/sugarloaf-parkway/011/00476",
        "osm": "https://www.openstreetmap.org/way/392361541"
      },
      {
        "name": "Lidl",
        "place": "Duluth",
        "address": "5270 Peachtree Parkway Northwest Peachtree Corners GA",
        "url": "https://www.openstreetmap.org/node/11651005466",
        "osm": "https://www.openstreetmap.org/node/11651005466"
      },
      {
        "name": "Lidl",
        "place": "Duluth",
        "address": "2985 Peachtree Industrial Boulevard Duluth GA",
        "url": "https://www.lidl.com/stores/US01428",
        "osm": "https://www.openstreetmap.org/way/1044181583"
      },
      {
        "name": "Mega Mart",
        "place": "Duluth",
        "address": "2106 Pleasant Hill Road Duluth GA",
        "url": "https://www.megamartatl.com/",
        "osm": "https://www.openstreetmap.org/node/7117819922"
      },
      {
        "name": "Nam Dae Mun Farmers Market",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/way/97225688",
        "osm": "https://www.openstreetmap.org/way/97225688"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "1000 Peachtree Industrial Boulevard Suwanee GA",
        "url": "https://www.publix.com/locations/615",
        "osm": "https://www.openstreetmap.org/node/544238878"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "7780 McGinnis Ferry Road Suwanee GA",
        "url": "https://www.publix.com/locations/1091",
        "osm": "https://www.openstreetmap.org/node/707521853"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "3870 Peachtree Industrial Boulevard Duluth GA",
        "url": "https://www.publix.com/locations/726",
        "osm": "https://www.openstreetmap.org/node/4119712990"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "5805 State Bridge Road Johns Creek GA",
        "url": "https://www.publix.com/locations/226",
        "osm": "https://www.openstreetmap.org/node/4507476378"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "2750 Buford Highway Duluth GA",
        "url": "https://www.publix.com/locations/585",
        "osm": "https://www.openstreetmap.org/node/9608637751"
      },
      {
        "name": "Publix",
        "place": "Duluth",
        "address": "1625 Pleasant Hill Road Duluth GA",
        "url": "https://www.publix.com/locations/505",
        "osm": "https://www.openstreetmap.org/node/11617197104"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Duluth",
        "address": "5130 Peachtree Parkway Peachtree Corners GA",
        "url": "https://www.sprouts.com/store/ga/peachtree-corners/peachtree-corners/",
        "osm": "https://www.openstreetmap.org/way/388242580"
      },
      {
        "name": "Super H Mart",
        "place": "Duluth",
        "address": "10820 Abbotts Bridge Road Johns Creek",
        "url": "https://www.hmart.com/",
        "osm": "https://www.openstreetmap.org/node/2773021948"
      },
      {
        "name": "Super H Mart",
        "place": "Duluth",
        "address": "2550 Pleasant Hill Road Duluth GA",
        "url": "https://www.openstreetmap.org/way/97225657",
        "osm": "https://www.openstreetmap.org/way/97225657"
      },
      {
        "name": "The Fresh Market",
        "place": "Duluth",
        "address": "1500 Peachtree Industrial Boulevard Suwanee GA",
        "url": "https://www.openstreetmap.org/way/392482692",
        "osm": "https://www.openstreetmap.org/way/392482692"
      },
      {
        "name": "Trader Joe's",
        "place": "Duluth",
        "address": "5185 Peachtree Parkway Norcross GA",
        "url": "https://locations.traderjoes.com/ga/norcross/734/",
        "osm": "https://www.openstreetmap.org/node/3398186521"
      },
      {
        "name": "Trader Joe's",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/node/14060321749",
        "osm": "https://www.openstreetmap.org/node/14060321749"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Duluth",
        "address": "2635 Pleasant Hill Road Duluth GA",
        "url": "https://www.walmart.com/store/2154-duluth-ga",
        "osm": "https://www.openstreetmap.org/way/272203249"
      },
      {
        "name": "Whole Foods Market",
        "place": "Duluth",
        "address": "5945 State Bridge Road Duluth GA",
        "url": "https://www.wholefoodsmarket.com/stores/duluth",
        "osm": "https://www.openstreetmap.org/node/627616759"
      },
      {
        "name": "Zion Market",
        "place": "Duluth",
        "address": "Duluth",
        "url": "https://www.openstreetmap.org/node/10846802999",
        "osm": "https://www.openstreetmap.org/node/10846802999"
      }
    ],
    "transit": [
      {
        "name": "Ride Gwinnett",
        "fare": "Một chiều địa phương $2,50 · nửa giá $1,25 · vé tháng $80.",
        "url": "https://www.gwinnettcounty.gov/government/departments/transportation/gwinnett-county-transit/passes-tickets"
      },
      {
        "name": "MARTA",
        "fare": "Vé chuẩn $2,50 · giảm giá $1,00 · vé 30 ngày $95. Kết nối từ Gwinnett vào Atlanta.",
        "url": "https://itsmarta.com/ride/how-to-pay/fares-and-transfers"
      }
    ],
    "cars": [
      {
        "title": "1998 Chevrolet Corvette Convertible - Family-Owned for 20 Years",
        "price": 10000,
        "priceLabel": "$10,000",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/duluth-1998-chevrolet-corvette/66FPjfLawCwihRHV1CSHYZ",
        "thumbnail": "https://images.craigslist.org/00i0i_gttCeZnRFdu_0j10eg_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Porsche Macan S AWD, 100K Miles, No Accidents",
        "price": 15000,
        "priceLabel": "$15,000",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/alpharetta-2016-porsche-macan-awd-100k/qPdH3Y8q5hexPPDGc9pFay",
        "thumbnail": "https://images.craigslist.org/00Z0Z_hmFczFbHOdw_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevy Impala LTZ**Super Clean**Drives Excellent**",
        "price": 8500,
        "priceLabel": "$8,500",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/atlanta-2015-chevy-impala-ltzsuper/85aC8PvNQMszGjL8Qtip3U",
        "thumbnail": "https://images.craigslist.org/00r0r_I9eNFx2M0u_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 GLC 300",
        "price": 17000,
        "priceLabel": "$17,000",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/canton-2016-glc-300/hoskLs47ecH3KvcCT4bbtr",
        "thumbnail": "https://images.craigslist.org/01212_f9tCrEwJ7V5_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Chevy Tahoe LS",
        "price": 16000,
        "priceLabel": "$16,000",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/covington-2016-chevy-tahoe-ls/rz91rdEkbqxp75n2DUMUzF",
        "thumbnail": "https://images.craigslist.org/00Q0Q_ihzlLcXCgnk_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford Fusion SE Hybrid - 86K Miles | 2 Keys | Clean GA Title",
        "price": 8750,
        "priceLabel": "$8,750",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/atlanta-2013-ford-fusion-se-hybrid-86k/7EJVUKYwziQWf978RLD3CK",
        "thumbnail": "https://images.craigslist.org/00X0X_lL2bFwcnwsi_0lV0fC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 super reliable Nissan Ultima",
        "price": 3400,
        "priceLabel": "$3,400",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/atlanta-2016-super-reliable-nissan/uSpVXgPqcZr3NmxttkW58X",
        "thumbnail": "https://images.craigslist.org/00L0L_5eUvbsVAUBH_0CI0lC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "HONDA RIDGELINE 2009 4x4",
        "price": 3600,
        "priceLabel": "$3,600",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/norcross-honda-ridgeline-x4/4gsjPFHWhzW7pmx3J96qMs",
        "thumbnail": "https://images.craigslist.org/00Z0Z_9zEPNLtHRsi_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan NV 2500",
        "price": 11900,
        "priceLabel": "$11,900",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/douglasville-2018-nissan-nv-2500/ozY46TZrq2noZyDBKpqruk",
        "thumbnail": "https://images.craigslist.org/00h0h_lzsoY0YMxfj_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 Chevrolet Corvette",
        "price": 17500,
        "priceLabel": "$17,500",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/atlanta-2007-chevrolet-corvette/1R9FBqr2vnVXEGSLQKCEc5",
        "thumbnail": "https://images.craigslist.org/00d0d_hbKqV92Bih7_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015  CHRYSLER 200 WITH 131K MILES AND NEW EMISSIONS",
        "price": 5800,
        "priceLabel": "$5,800",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/lawrenceville-2015-chrysler-200-with/3vw6v5Rrb75W2xmqf97H1g",
        "thumbnail": "https://images.craigslist.org/00y0y_c0jEhZ1kWMR_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 LINCOLN TOWN CAR.",
        "price": 4300,
        "priceLabel": "$4,300",
        "location": "Duluth",
        "url": "https://www.craigslist.org/view/d/orchard-hill-2007-lincoln-town-car/hQWPidWG8esUXFreVWMfGB",
        "thumbnail": "https://images.craigslist.org/00m0m_1StLkzJzxSy_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://atlanta.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "atlanta"
  },
  "GA:Norcross": {
    "weather": {
      "station": "USW00013874",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00013874&dataTypes=MLY-TAVG-NORMAL&format=json",
      "springF": 63.3,
      "summerF": 79.7,
      "autumnF": 64.6,
      "winterF": 46.9,
      "currentF": 26.6,
      "currentText": "",
      "currentStation": "KPDK",
      "currentStationName": "Atlanta, De Kalb-Peachtree Airport",
      "currentUrl": "https://api.weather.gov/stations/KPDK/observations/latest",
      "currentTime": "2026-12-26T07:30:00+00:00"
    },
    "groceries": [
      {
        "name": "Al Madina Halal Market and Restaurant",
        "place": "Norcross",
        "address": "5345 Jimmy Carter Boulevard Norcross",
        "url": "http://almadinaatl.com",
        "osm": "https://www.openstreetmap.org/node/13964144701"
      },
      {
        "name": "ALDI",
        "place": "Norcross",
        "address": "6135 Peachtree Parkway Peachtree Corners GA",
        "url": "https://stores.aldi.us/ga/peachtree-corners/6135-peachtree-pkwyste-302",
        "osm": "https://www.openstreetmap.org/node/4643857694"
      },
      {
        "name": "Buford Highway Farmers Market",
        "place": "Norcross",
        "address": "5600 Buford Highway Doraville GA",
        "url": "https://www.aofwc.com/",
        "osm": "https://www.openstreetmap.org/node/2769357278"
      },
      {
        "name": "Carniceria Y Taqueria La Fe",
        "place": "Norcross",
        "address": "6071 Buford Highway NE Atlanta GA",
        "url": "https://www.openstreetmap.org/node/11067794272",
        "osm": "https://www.openstreetmap.org/node/11067794272"
      },
      {
        "name": "Food Depot",
        "place": "Norcross",
        "address": "Norcross",
        "url": "https://www.openstreetmap.org/node/1444105932",
        "osm": "https://www.openstreetmap.org/node/1444105932"
      },
      {
        "name": "Food Depot",
        "place": "Norcross",
        "address": "Norcross",
        "url": "https://www.openstreetmap.org/node/3386479038",
        "osm": "https://www.openstreetmap.org/node/3386479038"
      },
      {
        "name": "Hong Kong Supermarket",
        "place": "Norcross",
        "address": "5495 Jimmy Carter Boulevard Norcross GA",
        "url": "https://www.openstreetmap.org/node/4027055738",
        "osm": "https://www.openstreetmap.org/node/4027055738"
      },
      {
        "name": "Kroger",
        "place": "Norcross",
        "address": "6050 Singleton Road Norcross GA",
        "url": "https://www.kroger.com/stores/grocery/ga/norcross/singleton-square/011/00389",
        "osm": "https://www.openstreetmap.org/node/11617197106"
      },
      {
        "name": "Publix",
        "place": "Norcross",
        "address": "3200 Holcomb Bridge Road Peachtree Corners GA",
        "url": "https://www.publix.com/locations/560",
        "osm": "https://www.openstreetmap.org/node/829655664"
      },
      {
        "name": "Publix",
        "place": "Norcross",
        "address": "7736 Spalding Drive Norcross GA",
        "url": "https://www.publix.com/locations/722",
        "osm": "https://www.openstreetmap.org/way/238916630"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Norcross",
        "address": "5025 Winters Chapel Road Dunwoody GA",
        "url": "https://www.walmart.com/store/3070-dunwoody-ga",
        "osm": "https://www.openstreetmap.org/node/5315598929"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Norcross",
        "address": "3201 Tucker Norcross Road Tucker GA",
        "url": "https://www.walmart.com/store/3071-tucker-ga",
        "osm": "https://www.openstreetmap.org/way/236148333"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Norcross",
        "address": "4975 Jimmy Carter Boulevard Norcross GA",
        "url": "https://www.walmart.com/store/3067-norcross-ga",
        "osm": "https://www.openstreetmap.org/node/5315598930"
      }
    ],
    "transit": [
      {
        "name": "Ride Gwinnett",
        "fare": "Một chiều địa phương $2,50 · nửa giá $1,25 · vé tháng $80.",
        "url": "https://www.gwinnettcounty.gov/government/departments/transportation/gwinnett-county-transit/passes-tickets"
      },
      {
        "name": "MARTA",
        "fare": "Vé chuẩn $2,50 · giảm giá $1,00 · vé 30 ngày $95.",
        "url": "https://itsmarta.com/ride/how-to-pay/fares-and-transfers"
      }
    ],
    "cars": [
      {
        "title": "1998 Chevrolet Corvette Convertible - Family-Owned for 20 Years",
        "price": 10000,
        "priceLabel": "$10,000",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/duluth-1998-chevrolet-corvette/66FPjfLawCwihRHV1CSHYZ",
        "thumbnail": "https://images.craigslist.org/00i0i_gttCeZnRFdu_0j10eg_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Porsche Macan S AWD, 100K Miles, No Accidents",
        "price": 15000,
        "priceLabel": "$15,000",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/alpharetta-2016-porsche-macan-awd-100k/qPdH3Y8q5hexPPDGc9pFay",
        "thumbnail": "https://images.craigslist.org/00Z0Z_hmFczFbHOdw_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015 Chevy Impala LTZ**Super Clean**Drives Excellent**",
        "price": 8500,
        "priceLabel": "$8,500",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/atlanta-2015-chevy-impala-ltzsuper/85aC8PvNQMszGjL8Qtip3U",
        "thumbnail": "https://images.craigslist.org/00r0r_I9eNFx2M0u_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 GLC 300",
        "price": 17000,
        "priceLabel": "$17,000",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/canton-2016-glc-300/hoskLs47ecH3KvcCT4bbtr",
        "thumbnail": "https://images.craigslist.org/01212_f9tCrEwJ7V5_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 Chevy Tahoe LS",
        "price": 16000,
        "priceLabel": "$16,000",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/covington-2016-chevy-tahoe-ls/rz91rdEkbqxp75n2DUMUzF",
        "thumbnail": "https://images.craigslist.org/00Q0Q_ihzlLcXCgnk_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2013 Ford Fusion SE Hybrid - 86K Miles | 2 Keys | Clean GA Title",
        "price": 8750,
        "priceLabel": "$8,750",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/atlanta-2013-ford-fusion-se-hybrid-86k/7EJVUKYwziQWf978RLD3CK",
        "thumbnail": "https://images.craigslist.org/00X0X_lL2bFwcnwsi_0lV0fC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2016 super reliable Nissan Ultima",
        "price": 3400,
        "priceLabel": "$3,400",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/atlanta-2016-super-reliable-nissan/uSpVXgPqcZr3NmxttkW58X",
        "thumbnail": "https://images.craigslist.org/00L0L_5eUvbsVAUBH_0CI0lC_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "HONDA RIDGELINE 2009 4x4",
        "price": 3600,
        "priceLabel": "$3,600",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/norcross-honda-ridgeline-x4/4gsjPFHWhzW7pmx3J96qMs",
        "thumbnail": "https://images.craigslist.org/00Z0Z_9zEPNLtHRsi_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2018 Nissan NV 2500",
        "price": 11900,
        "priceLabel": "$11,900",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/douglasville-2018-nissan-nv-2500/ozY46TZrq2noZyDBKpqruk",
        "thumbnail": "https://images.craigslist.org/00h0h_lzsoY0YMxfj_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 Chevrolet Corvette",
        "price": 17500,
        "priceLabel": "$17,500",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/atlanta-2007-chevrolet-corvette/1R9FBqr2vnVXEGSLQKCEc5",
        "thumbnail": "https://images.craigslist.org/00d0d_hbKqV92Bih7_0t20CI_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2015  CHRYSLER 200 WITH 131K MILES AND NEW EMISSIONS",
        "price": 5800,
        "priceLabel": "$5,800",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/lawrenceville-2015-chrysler-200-with/3vw6v5Rrb75W2xmqf97H1g",
        "thumbnail": "https://images.craigslist.org/00y0y_c0jEhZ1kWMR_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      },
      {
        "title": "2007 LINCOLN TOWN CAR.",
        "price": 4300,
        "priceLabel": "$4,300",
        "location": "Norcross",
        "url": "https://www.craigslist.org/view/d/orchard-hill-2007-lincoln-town-car/hQWPidWG8esUXFreVWMfGB",
        "thumbnail": "https://images.craigslist.org/00m0m_1StLkzJzxSy_0CI0t2_600x450.jpg",
        "site": "atlanta",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://atlanta.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "atlanta"
  },
  "AZ:Phoenix": {
    "weather": {
      "station": "USW00023183",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00023183&dataTypes=MLY-TAVG-NORMAL,MLY-PRCP-NORMAL&format=json",
      "springF": 73.8,
      "summerF": 93.8,
      "autumnF": 77.2,
      "winterF": 57.5,
      "currentF": 52,
      "currentText": "Mostly Clear",
      "currentStation": "KPHX",
      "currentStationName": "Phoenix, Phoenix Sky Harbor International Airport",
      "currentUrl": "https://api.weather.gov/stations/KPHX/observations/latest",
      "currentTime": "2026-12-30T06:51:00+00:00"
    },
    "groceries": [
      {
        "name": "Safeway",
        "place": "Phoenix",
        "address": "520 West Osborn Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/158170307",
        "osm": "https://www.openstreetmap.org/node/158170307"
      },
      {
        "name": "Food City",
        "place": "Phoenix",
        "address": "2709 West Van Buren Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/1659740781",
        "osm": "https://www.openstreetmap.org/node/1659740781"
      },
      {
        "name": "AJ's Fine Foods",
        "place": "Phoenix",
        "address": "5017 North Central Avenue Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/4015696484",
        "osm": "https://www.openstreetmap.org/node/4015696484"
      },
      {
        "name": "EL Super",
        "place": "Phoenix",
        "address": "3130 East Thomas Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/4452509037",
        "osm": "https://www.openstreetmap.org/node/4452509037"
      },
      {
        "name": "Fry's Food and Drug",
        "place": "Phoenix",
        "address": "4724 North 20th Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/4581672289",
        "osm": "https://www.openstreetmap.org/node/4581672289"
      },
      {
        "name": "Whole Foods Market",
        "place": "Phoenix",
        "address": "4701 North 20th Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/6169469090",
        "osm": "https://www.openstreetmap.org/node/6169469090"
      },
      {
        "name": "Fry's Food and Drug",
        "place": "Phoenix",
        "address": "100 East Jefferson Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/7188831200",
        "osm": "https://www.openstreetmap.org/node/7188831200"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Phoenix",
        "address": "3320 North 7th Avenue Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/8200517547",
        "osm": "https://www.openstreetmap.org/node/8200517547"
      },
      {
        "name": "Mi Tienda Latina",
        "place": "Phoenix",
        "address": "1811 North 24th Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/11739664400",
        "osm": "https://www.openstreetmap.org/node/11739664400"
      },
      {
        "name": "Los Altos Ranch Market",
        "place": "Phoenix",
        "address": "1602 East Roosevelt Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/node/13578365500",
        "osm": "https://www.openstreetmap.org/node/13578365500"
      },
      {
        "name": "Yenat Enjera Ethiopian Market & Grocery",
        "place": "Phoenix",
        "address": "1530 East McDowell Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/125118982",
        "osm": "https://www.openstreetmap.org/way/125118982"
      },
      {
        "name": "Safeway",
        "place": "Phoenix",
        "address": "340 East McDowell Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/128149943",
        "osm": "https://www.openstreetmap.org/way/128149943"
      },
      {
        "name": "Fry's Food and Drug",
        "place": "Phoenix",
        "address": "3036 East Thomas Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/128414393",
        "osm": "https://www.openstreetmap.org/way/128414393"
      },
      {
        "name": "Food City",
        "place": "Phoenix",
        "address": "2124 East McDowell Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/128575032",
        "osm": "https://www.openstreetmap.org/way/128575032"
      },
      {
        "name": "Natural Grocers",
        "place": "Phoenix",
        "address": "655 West Indian School Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/153061652",
        "osm": "https://www.openstreetmap.org/way/153061652"
      },
      {
        "name": "Fry's Food and Drug",
        "place": "Phoenix",
        "address": "744 West Camelback Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/204035093",
        "osm": "https://www.openstreetmap.org/way/204035093"
      },
      {
        "name": "Safeway",
        "place": "Phoenix",
        "address": "6202 South 16th Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/232206217",
        "osm": "https://www.openstreetmap.org/way/232206217"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Phoenix",
        "address": "2824 East Indian School Road Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/618289608",
        "osm": "https://www.openstreetmap.org/way/618289608"
      },
      {
        "name": "Inter Produce",
        "place": "Phoenix",
        "address": "1341 North 29th Drive Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/945244932",
        "osm": "https://www.openstreetmap.org/way/945244932"
      },
      {
        "name": "South Central Mercado",
        "place": "Phoenix",
        "address": "410 East Southern Avenue Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/988702784",
        "osm": "https://www.openstreetmap.org/way/988702784"
      },
      {
        "name": "Los Altos Ranch Market",
        "place": "Phoenix",
        "address": "5833 South Central Avenue Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/988702804",
        "osm": "https://www.openstreetmap.org/way/988702804"
      },
      {
        "name": "America's Produce",
        "place": "Phoenix",
        "address": "550 North 35th Avenue Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/1005018128",
        "osm": "https://www.openstreetmap.org/way/1005018128"
      },
      {
        "name": "Food City",
        "place": "Phoenix",
        "address": "845 West Southern Avenue Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/1088016545",
        "osm": "https://www.openstreetmap.org/way/1088016545"
      },
      {
        "name": "Food City",
        "place": "Phoenix",
        "address": "3442 West Van Buren Street Phoenix AZ",
        "url": "https://www.openstreetmap.org/way/1227032046",
        "osm": "https://www.openstreetmap.org/way/1227032046"
      }
    ],
    "transit": [
      {
        "name": "Valley Metro",
        "fare": "Vé 1 chiều $2,00 · ngày $4,00 · 31 ngày $64.",
        "url": "https://www.valleymetro.org/fares"
      }
    ],
    "cars": [
      {
        "title": "2011 Subaru outback",
        "price": 4000,
        "priceLabel": "$4,000",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/porter-2011-subaru-outback/cjvJpt5Hc63GhYEEjam75b",
        "thumbnail": "https://images.craigslist.org/00Y0Y_4HgyN3BRALd_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2015 Nissan Murano",
        "price": 6500,
        "priceLabel": "$6,500",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/houston-2015-nissan-murano/ugfux62DMa9Tz1QQpKFczH",
        "thumbnail": "https://images.craigslist.org/00A0A_cFX20GDfNHA_0lM0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "1998 Toyota Tacoma SR5",
        "price": 9995,
        "priceLabel": "$9,995",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/galveston-1998-toyota-tacoma-sr5/dL5SShjVFsz6EHwWQCjpdk",
        "thumbnail": "https://images.craigslist.org/00w0w_9LZamP7Vz8_0x20oM_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2000 Mercedes S500",
        "price": 1500,
        "priceLabel": "$1,500",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/glen-flora-2000-mercedes-s500/crWLVubqR1mkWo51Ka6sD3",
        "thumbnail": "https://images.craigslist.org/00808_1Lh5EBSsTAs_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2017 honda hrv 8900 o cambio",
        "price": 8900,
        "priceLabel": "$8,900",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/houston-2017-honda-hrv-8900-cambio/3NSSLfXob7fKwNufSvucbZ",
        "thumbnail": "https://images.craigslist.org/00F0F_LICwolTYeZ_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2015 Honda Civic EX-L",
        "price": 2000,
        "priceLabel": "$2,000",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/houston-2015-honda-civic-ex/r3BDnwAJQj1RqY9UoYFNEN",
        "thumbnail": "https://images.craigslist.org/00000_lF3isu2xr8C_08X06I_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2014 Honda Odyssey EX-L",
        "price": 6500,
        "priceLabel": "$6,500",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/tomball-2014-honda-odyssey-ex/1amC1oNhaJLpNu6sJgHU7i",
        "thumbnail": "https://images.craigslist.org/00V0V_lsb7Rel6XgK_0wl0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "1955 Chevy truck",
        "price": 35500,
        "priceLabel": "$35,500",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/houston-1955-chevy-truck/83Fmnr3HcjuNK7znodRSEA",
        "thumbnail": "https://images.craigslist.org/00l0l_bW6Ft668fvv_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2018 kia forte S sedan",
        "price": 5300,
        "priceLabel": "$5,300",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/houston-2018-kia-forte-sedan/26q25z2z54dNENyV3h7Pgu",
        "thumbnail": "https://images.craigslist.org/00n0n_jbLhVZB54QO_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "Chrysler Apen",
        "price": 1000,
        "priceLabel": "$1,000",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/houston-chrysler-apen/ewhKQDvcmtpUtMYGQuxgnk",
        "thumbnail": "https://images.craigslist.org/01616_3t1vPbKztu3_0CI0t2_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "GMC Yukon runs great",
        "price": 3500,
        "priceLabel": "$3,500",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/sugar-land-gmc-yukon-runs-great/wWrCU1xjM35JqbR6WLBsxu",
        "thumbnail": "https://images.craigslist.org/00505_hBddQfNyQ9F_0jm0ew_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      },
      {
        "title": "2011 Infiniti G25",
        "price": 4500,
        "priceLabel": "$4,500",
        "location": "Phoenix",
        "url": "https://www.craigslist.org/view/d/pasadena-2011-infiniti-g25/x7Y7jDdwPYoE8ruqhAwhVC",
        "thumbnail": "https://images.craigslist.org/00s0s_8PWPvgHuROZ_0t20CI_600x450.jpg",
        "site": "houston",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://phoenix.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "phoenix"
  },
  "AZ:Chandler": {
    "weather": {
      "station": "USW00023183",
      "normalsUrl": "https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00023183&dataTypes=MLY-TAVG-NORMAL,MLY-PRCP-NORMAL&format=json",
      "springF": 73.8,
      "summerF": 93.8,
      "autumnF": 77.2,
      "winterF": 57.5,
      "currentF": 52,
      "currentText": "Mostly Clear",
      "currentStation": "KPHX",
      "currentStationName": "Phoenix, Phoenix Sky Harbor International Airport",
      "currentUrl": "https://api.weather.gov/stations/KPHX/observations/latest",
      "currentTime": "2026-12-30T06:51:00+00:00"
    },
    "groceries": [
      {
        "name": "Fry's Food and Drug",
        "place": "Chandler",
        "address": "1950 West Ray Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/1934233955",
        "osm": "https://www.openstreetmap.org/node/1934233955"
      },
      {
        "name": "I-Mart",
        "place": "Chandler",
        "address": "1250 North Alma School Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/5050157881",
        "osm": "https://www.openstreetmap.org/node/5050157881"
      },
      {
        "name": "4 Buona Vita",
        "place": "Chandler",
        "address": "3480 North San Marcos Place Chandler AZ",
        "url": "https://www.openstreetmap.org/node/7729119032",
        "osm": "https://www.openstreetmap.org/node/7729119032"
      },
      {
        "name": "El Rancho Market",
        "place": "Chandler",
        "address": "1076 North Arizona Avenue Chandler AZ",
        "url": "https://www.openstreetmap.org/node/7733003312",
        "osm": "https://www.openstreetmap.org/node/7733003312"
      },
      {
        "name": "Amigos Mercado",
        "place": "Chandler",
        "address": "777 North Arizona Avenue Chandler AZ",
        "url": "https://www.openstreetmap.org/node/7734757285",
        "osm": "https://www.openstreetmap.org/node/7734757285"
      },
      {
        "name": "Zam Zam World Foods",
        "place": "Chandler",
        "address": "30 West Galveston Street Chandler AZ",
        "url": "https://www.openstreetmap.org/node/7735116285",
        "osm": "https://www.openstreetmap.org/node/7735116285"
      },
      {
        "name": "Del Sol Mercado y Carniceria",
        "place": "Chandler",
        "address": "101 West Frye Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/7738970632",
        "osm": "https://www.openstreetmap.org/node/7738970632"
      },
      {
        "name": "Payless Market",
        "place": "Chandler",
        "address": "405 North Arizona Avenue Chandler AZ",
        "url": "https://www.openstreetmap.org/node/7742199510",
        "osm": "https://www.openstreetmap.org/node/7742199510"
      },
      {
        "name": "Walmart Neighborhood Market",
        "place": "Chandler",
        "address": "1900 East Chandler Boulevard Chandler AZ",
        "url": "https://www.openstreetmap.org/node/9407559821",
        "osm": "https://www.openstreetmap.org/node/9407559821"
      },
      {
        "name": "Fry's Food and Drug",
        "place": "Chandler",
        "address": "855 West Warner Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/10819606217",
        "osm": "https://www.openstreetmap.org/node/10819606217"
      },
      {
        "name": "Whole Foods Market",
        "place": "Chandler",
        "address": "2955 West Ray Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/11336333312",
        "osm": "https://www.openstreetmap.org/node/11336333312"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Chandler",
        "address": "2750 East Germann Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/12714206362",
        "osm": "https://www.openstreetmap.org/node/12714206362"
      },
      {
        "name": "Fry's Food and Drug",
        "place": "Chandler",
        "address": "87 East Williams Field Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/13013811812",
        "osm": "https://www.openstreetmap.org/node/13013811812"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Chandler",
        "address": "800 West Warner Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/13125197649",
        "osm": "https://www.openstreetmap.org/node/13125197649"
      },
      {
        "name": "Albertsons",
        "place": "Chandler",
        "address": "3145 South Alma School Road Chandler AZ",
        "url": "https://www.openstreetmap.org/node/13515485466",
        "osm": "https://www.openstreetmap.org/node/13515485466"
      },
      {
        "name": "Aldi",
        "place": "Chandler",
        "address": "1221 North Arizona Avenue Chandler AZ",
        "url": "https://www.openstreetmap.org/node/14385643401",
        "osm": "https://www.openstreetmap.org/node/14385643401"
      },
      {
        "name": "Albertsons",
        "place": "Chandler",
        "address": "4060 West Ray Road Chandler AZ",
        "url": "https://www.openstreetmap.org/way/28715516",
        "osm": "https://www.openstreetmap.org/way/28715516"
      },
      {
        "name": "Schwan Food Co",
        "place": "Chandler",
        "address": "1316 West San Pedro Street Chandler AZ",
        "url": "https://www.openstreetmap.org/way/306448562",
        "osm": "https://www.openstreetmap.org/way/306448562"
      },
      {
        "name": "Safeway",
        "place": "Chandler",
        "address": "1225 West Guadalupe Road Chandler AZ",
        "url": "https://www.openstreetmap.org/way/438899721",
        "osm": "https://www.openstreetmap.org/way/438899721"
      },
      {
        "name": "Lee Lee Oriental Supermarket",
        "place": "Chandler",
        "address": "2025 North Dobson Road Chandler AZ",
        "url": "https://www.openstreetmap.org/way/492675028",
        "osm": "https://www.openstreetmap.org/way/492675028"
      },
      {
        "name": "Chinese Gourmet",
        "place": "Chandler",
        "address": "2386 North Alma School Road Chandler AZ",
        "url": "https://www.openstreetmap.org/way/517242362",
        "osm": "https://www.openstreetmap.org/way/517242362"
      },
      {
        "name": "99 Ranch Market",
        "place": "Chandler",
        "address": "1920 West Chandler Boulevard Chandler AZ",
        "url": "https://www.openstreetmap.org/way/519006852",
        "osm": "https://www.openstreetmap.org/way/519006852"
      },
      {
        "name": "Sprouts Farmers Market",
        "place": "Chandler",
        "address": "2855 South Alma School Road Chandler AZ",
        "url": "https://www.openstreetmap.org/way/519274665",
        "osm": "https://www.openstreetmap.org/way/519274665"
      },
      {
        "name": "Walmart Supercenter",
        "place": "Chandler",
        "address": "1175 South Arizona Avenue Chandler AZ",
        "url": "https://www.openstreetmap.org/way/544011168",
        "osm": "https://www.openstreetmap.org/way/544011168"
      }
    ],
    "transit": [
      {
        "name": "Valley Metro",
        "fare": "Vé 1 chiều $2,00 · ngày $4,00 · 31 ngày $64. Chandler có bus và streetcar khu vực.",
        "url": "https://www.valleymetro.org/fares"
      }
    ],
    "cars": [
      {
        "title": "2007 Dodge Ram 1500",
        "price": 6750,
        "priceLabel": "$6,750",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-2007-dodge-ram-1500/42v9hBK8Gwrv9ZbJhBP4in",
        "thumbnail": "https://images.craigslist.org/00909_lA5iSKHDyoT_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2023 Ford Transit bucket van with Versalift aerial boom",
        "price": 75000,
        "priceLabel": "$75,000",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/manor-2023-ford-transit-bucket-van-with/oUz7EyZKMpAuAknAmjd1Ac",
        "thumbnail": "https://images.craigslist.org/01414_3o4eb8XJvpn_0fu0d7_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2016 Toyota Prius TWO ECO",
        "price": 8900,
        "priceLabel": "$8,900",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-2016-toyota-prius-two-eco/nTKDqr9fc7V6X1GfVZ3t6F",
        "thumbnail": "https://images.craigslist.org/00S0S_aR9m6IyeJ5a_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2019 Subaru Ascent Premium 8-Passenger",
        "price": 9400,
        "priceLabel": "$9,400",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-2019-subaru-ascent-premium/dDnvUTrJeBwieaHq4PJtsG",
        "thumbnail": "https://images.craigslist.org/00g0g_jvPvihBPWiT_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2019 Kia Sportage",
        "price": 5500,
        "priceLabel": "$5,500",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-2019-kia-sportage/x3ovCDeNoqayP3Nk65e2FH",
        "thumbnail": "https://images.craigslist.org/00O0O_z8GtH6ajrM_0t20CI_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "1996 CHEROKEE 4X4",
        "price": 1800,
        "priceLabel": "$1,800",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-1996-cherokee-4x4/p5H6WSneke171aYkx8rumj",
        "thumbnail": "https://images.craigslist.org/00L0L_YUIC5JVvss_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "RAM 3500 Crew cab and Chassis",
        "price": 11500,
        "priceLabel": "$11,500",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-ram-3500-crew-cab-and-chassis/mwD1UL4emGGXDSrwNhmi3Q",
        "thumbnail": "https://images.craigslist.org/00101_aJhEWFsNFK7_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "1997 Tahoe 2 door Sport Z71",
        "price": 9950,
        "priceLabel": "$9,950",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-1997-tahoe-door-sport-z71/pZn1421UFD68WQPoay52cY",
        "thumbnail": "https://images.craigslist.org/01010_auomUMWGgCR_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2007 HONDA ACCORD EXL  ONE OWNER",
        "price": 3950,
        "priceLabel": "$3,950",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-2007-honda-accord-exl-one-owner/4kw8kRRnFM7g28uiEqnCpD",
        "thumbnail": "https://images.craigslist.org/00505_hPkNxDJguiI_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "2014 Ford Escape EcoBoost Sport Utility",
        "price": 5500,
        "priceLabel": "$5,500",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/san-antonio-2014-ford-escape-ecoboost/7YGDUVzrwaJAcSzsrMNdtm",
        "thumbnail": "https://images.craigslist.org/00707_2tmwvyW3W6O_0x20oM_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "Ford E-350 SD Motor Home",
        "price": 19900,
        "priceLabel": "$19,900",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/leander-ford-350-sd-motor-home/5ettfUBjFE8g7wPgWENiSt",
        "thumbnail": "https://images.craigslist.org/00E0E_6SwaQ1v9DuU_0CI0t2_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      },
      {
        "title": "TWO OWNERS 2016 Dodge Charger SXT 88K MILE",
        "price": 13000,
        "priceLabel": "$13,000",
        "location": "Chandler",
        "url": "https://www.craigslist.org/view/d/austin-two-owners-2016-dodge-charger/h6cmVmyD6VqHvE3Cn2KTQy",
        "thumbnail": "https://images.craigslist.org/00Z0Z_bwinxP7N5AC_0cU09G_600x450.jpg",
        "site": "austin",
        "source": "Craigslist"
      }
    ],
    "craigslistUrl": "https://phoenix.craigslist.org/search/cta?purveyor=owner",
    "craigslistSite": "phoenix"
  }

};
export function lifeFor(state,city){return cityLife[state+':'+city]||null}
export function electricFor(state){return electricBills[state]||null}
export const lifeSources=[
  {label:'Cơ quan thời tiết Mỹ',url:'https://www.weather.gov/'},
  {label:'Số liệu khí hậu 1991–2020',url:'https://www.ncei.noaa.gov/access/us-climate-normals/'},
  {label:'Cửa hàng trên bản đồ mở',url:'https://www.openstreetmap.org/'},
  {label:'Kế hoạch ăn uống tháng 11/2026',url:'https://www.fns.usda.gov/cnpp/usda-food-plans-cost-food-monthly-reports'},
  {label:'Giá thực phẩm trung bình',url:'https://www.bls.gov/cpi/factsheets/average-prices.htm'},
  {label:'Giá thực phẩm tháng 11/2026',url:'https://www.bls.gov/regions/mid-atlantic/data/averageretailfoodandenergyprices_usandmidwest_table.htm'},
  {label:'Chi phí lái xe trung bình 2026',url:'https://newsroom.aaa.com/2026/09/aaa-new-vehicle-ownership-costs-hit-12863-annually/'},
  {label:'Công cụ chi phí lái xe',url:'https://www.aaa.com/autorepair/drivingcosts'},
  {label:'Chi phí xăng 2026',url:'https://www.ace.aaa.com/automotive/advocacy/cost-of-driving.html'},
  {label:'Số liệu vay mua xe quý 3/2026',url:'https://us-preview.experian.com/content/dam/noindex/na/us/automotive/finance-trends/2026/experian-safm-q3-2026.pdf'},
  {label:'Bảo hiểm xe đã qua sử dụng 2026',url:'https://www.insure.com/car-insurance/used-car-insurance/'},
  {label:'Chi tiêu hộ 4 người 2025',url:'https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-size-2025.xlsx'},
  {label:'Tin bán xe Craigslist',url:'https://www.craigslist.org/'},
  {label:'Bảo hiểm y tế cho người nhập cư',url:'https://www.healthcare.gov/immigrants/lawfully-present-immigrants/'},
  {label:'Bảo hiểm y tế trẻ em',url:'https://www.insurekidsnow.gov/'},
  {label:'Trang Medicare',url:'https://www.medicare.gov/basics/get-started-with-medicare'},
  {label:'Tìm trung tâm y tế cộng đồng',url:'https://findahealthcenter.hrsa.gov/'},
  {label:'Trợ cấp thực phẩm',url:'https://www.fns.usda.gov/snap/recipient/eligibility'},
  {label:'Hỗ trợ dinh dưỡng bà mẹ và trẻ nhỏ',url:'https://www.fns.usda.gov/wic/apply'},
  {label:'Hỗ trợ tiền điện',url:'https://www.acf.hhs.gov/ocs/programs/liheap'},
  {label:'Thống kê điện năng Mỹ',url:'https://www.eia.gov/electricity/annual/'}
];
