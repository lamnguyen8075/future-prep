// Starter research shortlist from Hello America's prior location catalog.
// Longitude/latitude are approximate representative city centers, not specific addresses.
export const locations = [
  {code:'TX',name:'Texas',color:'#f4b58e',art:'tx',cities:[
    {id:'houston',name:'Houston',lat:29.76,lon:-95.37,art:'houston'},
    {id:'dallas-fort-worth',name:'Dallas–Fort Worth',lat:32.87,lon:-97.04,art:'dallas-fort-worth'},
    {id:'austin',name:'Austin',lat:30.27,lon:-97.74,art:'austin'},
    {id:'san-antonio',name:'San Antonio',lat:29.42,lon:-98.49,art:'san-antonio'}]},
  {code:'NC',name:'North Carolina',color:'#aed6e6',art:'nc',cities:[
    {id:'charlotte',name:'Charlotte',lat:35.23,lon:-80.84},
    {id:'greensboro-high-point',name:'Greensboro–High Point',lat:36.03,lon:-79.93},
    {id:'raleigh-durham',name:'Raleigh–Durham',lat:35.90,lon:-78.79},
    {id:'winston-salem',name:'Winston-Salem',lat:36.10,lon:-80.24}]},
  {code:'SC',name:'South Carolina',color:'#f3c6ab',art:'sc',cities:[
    {id:'greenville-spartanburg',name:'Greenville–Spartanburg',lat:34.91,lon:-82.17},
    {id:'rock-hill',name:'Rock Hill',lat:34.92,lon:-81.03},
    {id:'columbia',name:'Columbia',lat:34.00,lon:-81.03},
    {id:'charleston',name:'Charleston',lat:32.78,lon:-79.93}]},
  {code:'GA',name:'Georgia',color:'#b9d29a',art:'ga',cities:[
    {id:'atlanta-gwinnett-county',name:'Atlanta–Gwinnett County',lat:33.91,lon:-84.12},
    {id:'gainesville',name:'Gainesville',lat:34.30,lon:-83.82},
    {id:'savannah',name:'Savannah',lat:32.08,lon:-81.09},
    {id:'duluth',name:'Duluth',lat:34.00,lon:-84.14},
    {id:'norcross',name:'Norcross',lat:33.94,lon:-84.21}]},
  {code:'FL',name:'Florida',color:'#f4c27a',art:'fl',cities:[
    {id:'tampa',name:'Tampa',lat:27.95,lon:-82.46},
    {id:'orlando',name:'Orlando',lat:28.54,lon:-81.38}]},
  {code:'VA',name:'Virginia',color:'#9bb8d4',art:'va',cities:[
    {id:'falls-church',name:'Falls Church',lat:38.88,lon:-77.17},
    {id:'annandale',name:'Annandale',lat:38.83,lon:-77.20}]},
  {code:'CA',name:'California',color:'#f6d36c',art:'ca',cities:[
    {id:'westminster-garden-grove',name:'Westminster–Garden Grove',lat:33.76,lon:-117.95},
    {id:'san-jose',name:'San Jose',lat:37.34,lon:-121.89},
    {id:'sacramento',name:'Sacramento',lat:38.58,lon:-121.49},
    {id:'fresno',name:'Fresno',lat:36.74,lon:-119.79}]},
  {code:'TN',name:'Tennessee',color:'#dac4e4',art:'tn',cities:[
    {id:'nashville',name:'Nashville',lat:36.16,lon:-86.78},
    {id:'chattanooga',name:'Chattanooga',lat:35.05,lon:-85.31},
    {id:'memphis',name:'Memphis',lat:35.15,lon:-90.05}]},
  {code:'AZ',name:'Arizona',color:'#e8b48a',art:'az',cities:[
    {id:'phoenix',name:'Phoenix',lat:33.45,lon:-112.07},
    {id:'chandler',name:'Chandler',lat:33.31,lon:-111.84}]}
];
export const locationsByCode = new Map(locations.map(s=>[s.code,s]));
export const allCities = locations.flatMap(s=>s.cities.map(c=>({...c,state:s.code,stateName:s.name})));
export function matches(query,text){return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(query.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim());}
