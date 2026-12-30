/** Family-of-4 tax, sales-tax, and move-in deposit figures. Retrieved 2026-12-27. */
export const retrieved='2026-12-27';

export const federalTax={
  year:2026,
  standardDeductionJoint:32200,
  brackets:[
    [24800,0.10,0],
    [100800,0.12,2480],
    [211400,0.22,11600],
    [403550,0.24,35932],
    [512450,0.32,82048],
    [768700,0.35,116896],
    [Infinity,0.37,206583.50]
  ],
  url:'https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers'
};
export const ficaTax={
  year:2026,
  socialSecurityRate:0.062,
  socialSecurityWageBase:184500,
  medicareRate:0.0145,
  url:'https://www.ssa.gov/news/en/cola/factsheets/2026.html'
};
export const stateIncomeTax={
  TX:{kind:'none',url:'https://statutes.capitol.texas.gov/Docs/CN/htm/CN.8.htm'},
  TN:{kind:'none',url:'https://www.tn.gov/revenue/taxes/hall-income-tax.html'},
  NC:{kind:'flat',rate:0.0399,standardDeductionJoint:25500,url:'https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules'},
  GA:{kind:'flat',rate:0.0499,standardDeductionJoint:30000,url:'https://dor.georgia.gov/taxes/important-tax-updates'},
  SC:{kind:'sc2026',url:'https://dor.sc.gov/sites/dor/files/policies/IL26-20.pdf'},
  FL:{kind:'none',url:'https://floridarevenue.com/taxes/taxesfees/Pages/individual.aspx'},
  AZ:{kind:'flat',rate:0.025,standardDeductionJoint:29200,url:'https://azdor.gov/individuals/income-tax'},
  VA:{
    kind:'brackets',
    standardDeductionJoint:17000,
    brackets:[[3000,0.02,0],[5000,0.03,60],[17000,0.05,120],[Infinity,0.0575,720]],
    url:'https://www.tax.virginia.gov/tax-rates'
  },
  CA:{
    kind:'ca2026',
    standardDeductionJoint:11800,
    sdiRate:0.013,
    brackets:[
      [22912,0.01,0],
      [54314,0.02,229.12],
      [85722,0.04,857.16],
      [118996,0.06,2113.48],
      [150394,0.08,4109.92],
      [768218,0.093,6621.76],
      [921854,0.103,64079.39],
      [1536426,0.113,79903.90],
      [Infinity,0.123,149350.54]
    ],
    url:'https://www.ftb.ca.gov/forms/2026/2026-540-tax-rate-schedules.pdf',
    sdiUrl:'https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de3395.pdf'
  }
};
export const depositRules={
  TX:{months:null,label:'Theo hợp đồng',note:'Texas Property Code chương 92 không đặt mức cọc tối đa.',url:'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm'},
  NC:{months:2,label:'Tối đa 2 tháng thuê',note:'N.C.G.S. §42-51: hợp đồng dài hơn tháng được cọc tối đa 2 tháng tiền thuê.',url:'https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_42/GS_42-51.html'},
  SC:{months:null,label:'Theo hợp đồng',note:'S.C. Code §27-40-410 không đặt mức cọc tối đa.',url:'https://www.scstatehouse.gov/code/t27c040'},
  GA:{months:2,label:'Tối đa 2 tháng thuê',note:'O.C.G.A. §44-7-30.1: tiền cọc không quá 2 tháng tiền thuê.',url:'https://www.legis.ga.gov/api/legislation/document/20232024/229083'},
  CA:{months:1,label:'Tối đa 1 tháng thuê',note:'California Civil Code §1950.5: hầu hết chủ nhà chỉ được thu cọc tối đa 1 tháng tiền thuê.',url:'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.'},
  TN:{months:null,label:'Theo hợp đồng',note:'Tenn. Code §66-28-301 không đặt mức cọc tối đa.',url:'https://law.justia.com/codes/tennessee/title-66/chapter-28/part-3/section-66-28-301/'},
  FL:{months:null,label:'Theo hợp đồng',note:'Florida không đặt mức cọc thuê nhà tối đa toàn bang.',url:'https://www.flsenate.gov/Laws/Statutes/2024/83.49'},
  VA:{months:null,label:'Theo hợp đồng',note:'Virginia không đặt mức cọc tối đa toàn bang; một số địa phương có quy định riêng.',url:'https://law.lis.virginia.gov/vacode/title55.1/chapter12/'},
  AZ:{months:null,label:'Theo hợp đồng',note:'Arizona không đặt mức cọc thuê nhà tối đa toàn bang.',url:'https://www.azleg.gov/ars/33/01321.htm'}
};
export const citySalesTax={
  Houston:{rate:0.0825,foodRate:0,url:'https://comptroller.texas.gov/taxes/sales/city.php'},
  Dallas:{rate:0.0825,foodRate:0,url:'https://comptroller.texas.gov/taxes/sales/city.php'},
  'Fort Worth':{rate:0.0825,foodRate:0,url:'https://comptroller.texas.gov/taxes/sales/city.php'},
  Austin:{rate:0.0825,foodRate:0,url:'https://comptroller.texas.gov/taxes/sales/city.php'},
  'San Antonio':{rate:0.0825,foodRate:0,url:'https://comptroller.texas.gov/taxes/sales/city.php'},
  Charlotte:{rate:0.0825,foodRate:0.02,url:'https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates'},
  Greensboro:{rate:0.0675,foodRate:0.02,url:'https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates'},
  'High Point':{rate:0.0675,foodRate:0.02,url:'https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates'},
  Raleigh:{rate:0.0725,foodRate:0.02,url:'https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates'},
  Durham:{rate:0.075,foodRate:0.02,url:'https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates'},
  'Winston-Salem':{rate:0.07,foodRate:0.02,url:'https://www.ncdor.gov/taxes-forms/sales-and-use-tax/sales-and-use-tax-rates/current-sales-and-use-tax-rates'},
  Greenville:{rate:0.06,foodRate:0,url:'https://www.dor.sc.gov/sales-use-tax-index'},
  Spartanburg:{rate:0.07,foodRate:0.01,url:'https://www.dor.sc.gov/sales-use-tax-index'},
  'Rock Hill':{rate:0.07,foodRate:0.01,url:'https://www.dor.sc.gov/sales-use-tax-index'},
  Columbia:{rate:0.08,foodRate:0.02,url:'https://www.dor.sc.gov/sales-use-tax-index'},
  Charleston:{rate:0.09,foodRate:0.03,url:'https://www.dor.sc.gov/sales-use-tax-index'},
  Atlanta:{rate:0.089,foodRate:0.049,url:'https://dor.georgia.gov/sales-tax-rates-general'},
  Lawrenceville:{rate:0.06,foodRate:0.02,url:'https://dor.georgia.gov/sales-tax-rates-general'},
  Duluth:{rate:0.06,foodRate:0.02,url:'https://dor.georgia.gov/sales-tax-rates-general'},
  Norcross:{rate:0.06,foodRate:0.02,url:'https://dor.georgia.gov/sales-tax-rates-general'},
  Gainesville:{rate:0.07,foodRate:0.03,url:'https://dor.georgia.gov/sales-tax-rates-general'},
  Savannah:{rate:0.07,foodRate:0.03,url:'https://dor.georgia.gov/sales-tax-rates-general'},
  Westminster:{rate:0.0925,foodRate:0,url:'https://cdtfa.ca.gov/taxes-and-fees/rates.aspx'},
  'Garden Grove':{rate:0.0875,foodRate:0,url:'https://cdtfa.ca.gov/taxes-and-fees/rates.aspx'},
  'San Jose':{rate:0.10,foodRate:0,url:'https://cdtfa.ca.gov/taxes-and-fees/rates.aspx'},
  Sacramento:{rate:0.0875,foodRate:0,url:'https://cdtfa.ca.gov/taxes-and-fees/rates.aspx'},
  Fresno:{rate:0.0835,foodRate:0,url:'https://cdtfa.ca.gov/taxes-and-fees/rates.aspx'},
  Nashville:{rate:0.0975,foodRate:0.0625,url:'https://www.tn.gov/revenue/taxes/sales-and-use-tax/local-sales-tax/local-sales-tax-rates-map.html'},
  Chattanooga:{rate:0.0925,foodRate:0.0625,url:'https://www.tn.gov/revenue/taxes/sales-and-use-tax/due-dates-and-tax-rates.html'},
  Memphis:{rate:0.0975,foodRate:0.0675,url:'https://www.tn.gov/content/dam/tn/revenue/documents/notices/sales/sales19-21.pdf'},
  Tampa:{rate:0.085,foodRate:0,url:'https://floridarevenue.com/taxes/taxesfees/Pages/sales_tax.aspx'},
  Orlando:{rate:0.065,foodRate:0,url:'https://floridarevenue.com/taxes/taxesfees/Pages/sales_tax.aspx'},
  'Falls Church':{rate:0.06,foodRate:0,url:'https://www.tax.virginia.gov/sales-and-use-tax'},
  Annandale:{rate:0.06,foodRate:0,url:'https://www.tax.virginia.gov/sales-and-use-tax'},
  Phoenix:{rate:0.086,foodRate:0,url:'https://azdor.gov/transaction-privilege-tax/tax-rate-table'},
  Chandler:{rate:0.078,foodRate:0,url:'https://azdor.gov/transaction-privilege-tax/tax-rate-table'}
};

function bracketTax(taxable,brackets){
  if(taxable<=0)return 0;
  let floor=0;
  for(const [cap,rate,base] of brackets){
    if(taxable<=cap)return base+(taxable-floor)*rate;
    floor=cap;
  }
  return 0;
}
export function federalIncomeTax(gross){
  return bracketTax(Math.max(0,gross-federalTax.standardDeductionJoint),federalTax.brackets);
}
export function ficaOnWages(gross){
  return Math.min(gross,ficaTax.socialSecurityWageBase)*ficaTax.socialSecurityRate+gross*ficaTax.medicareRate;
}
function sciadJoint(agi){
  if(agi<=80000)return 30000;
  if(agi>=190000)return 0;
  return Math.floor((30000*(1-(agi-80000)/110000))/10)*10;
}
export function stateIncomeTaxOn(state,gross){
  const rule=stateIncomeTax[state];
  if(!rule||rule.kind==='none')return 0;
  if(rule.kind==='flat')return Math.max(0,gross-rule.standardDeductionJoint)*rule.rate;
  if(rule.kind==='sc2026'){
    const taxable=Math.max(0,gross-sciadJoint(gross));
    return taxable<30000?taxable*0.0199:taxable*0.0521-966;
  }
  if(rule.kind==='brackets'){
    return bracketTax(Math.max(0,gross-rule.standardDeductionJoint),rule.brackets);
  }
  if(rule.kind==='ca2026'){
    return bracketTax(Math.max(0,gross-rule.standardDeductionJoint),rule.brackets)+gross*rule.sdiRate;
  }
  return 0;
}
export function taxOnGross(state,gross){
  return federalIncomeTax(gross)+ficaOnWages(gross)+stateIncomeTaxOn(state,gross);
}
export function grossNeeded(state,netAnnual){
  let lo=Math.max(0,netAnnual),hi=Math.max(netAnnual*2,netAnnual+40000);
  while(hi-taxOnGross(state,hi)<netAnnual)hi*=1.25;
  for(let i=0;i<48;i++){
    const mid=(lo+hi)/2;
    if(mid-taxOnGross(state,mid)<netAnnual)lo=mid;else hi=mid;
  }
  return hi;
}
export function salesTaxFor(city){return citySalesTax[city]||null}
export function depositFor(state){return depositRules[state]||null}
export function pct(rate){return (rate*100).toLocaleString('vi-VN',{maximumFractionDigits:2})+'%'}
