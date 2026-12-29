/** Grocery store marks: local chain or site logo, otherwise the cart icon. */
const cartIcon='/assets/icons/cart.svg';
const skipHosts=new Set([
  'openstreetmap.org','facebook.com','m.facebook.com','sites.google.com','restaurantji.com',
  'vblawgroup.com','tintingatlantaga.com','nextexitlogistics.com','rhdistressed.com'
]);
const chainDomains=[
  'walmart.com','kroger.com','publix.com','foodlion.com','harristeeter.com','aldi.us','wholefoodsmarket.com',
  'heb.com','sprouts.com','traderjoes.com','safeway.com','groceryoutlet.com','fiestamart.com','lidl.com',
  'thefreshmarket.com','tomthumb.com','target.com','albertsons.com','ingles-markets.com','foodcity.com',
  'foodmaxx.com','luckysupermarkets.com','smartandfinal.com','99ranch.com','pigglywiggly.com','raleys.com',
  'savemart.com','lowesfoods.com','patelbros.com','randalls.com','centralmarket.com','hmart.com',
  'staterbros.com','wincofoods.com','vons.com','dollargeneral.com','savealot.com','ralphs.com','wegmans.com',
  'joevsmartshop.com','foodsco.net','food4less.com','naturalgrocers.com','cardenasmarkets.com',
  'elsupermarkets.com','seafoodcity.com','mitsuwa.com','nijiya.com','northgatemarket.com',
  'vallartasupermarkets.com','brookshires.com','iga.com','earthfare.com','nuggetmarket.com',
  'mothersmarket.com','wildforkfoods.com','gfs.com','pavilions.com','elranchoinc.com',
  'lamichoacanameatmarket.com','harveyssupermarkets.com'
];
const nameChains=[
  [/walmart/i,'walmart.com'],
  [/kroger/i,'kroger.com'],
  [/publix/i,'publix.com'],
  [/food lion/i,'foodlion.com'],
  [/harris teeter/i,'harristeeter.com'],
  [/\baldi\b/i,'aldi.us'],
  [/whole foods/i,'wholefoodsmarket.com'],
  [/h-?e-?b/i,'heb.com'],
  [/sprouts/i,'sprouts.com'],
  [/trader joe/i,'traderjoes.com'],
  [/safeway/i,'safeway.com'],
  [/grocery outlet/i,'groceryoutlet.com'],
  [/fiesta/i,'fiestamart.com'],
  [/\blidl\b/i,'lidl.com'],
  [/fresh market/i,'thefreshmarket.com'],
  [/tom thumb/i,'tomthumb.com'],
  [/\btarget\b/i,'target.com'],
  [/albertsons/i,'albertsons.com'],
  [/ingles/i,'ingles-markets.com'],
  [/food city/i,'foodcity.com'],
  [/foodmaxx/i,'foodmaxx.com'],
  [/^lucky(?!\s*7)/i,'luckysupermarkets.com'],
  [/smart\s*&\s*final/i,'smartandfinal.com'],
  [/99 ranch/i,'99ranch.com'],
  [/piggly wiggly/i,'pigglywiggly.com'],
  [/raley/i,'raleys.com'],
  [/save\s*mart/i,'savemart.com'],
  [/lowes foods/i,'lowesfoods.com'],
  [/patel brothers/i,'patelbros.com'],
  [/randalls/i,'randalls.com'],
  [/central market/i,'centralmarket.com'],
  [/\bh\s*mart\b/i,'hmart.com'],
  [/stater bros/i,'staterbros.com'],
  [/winco/i,'wincofoods.com'],
  [/\bvons\b/i,'vons.com'],
  [/dollar general/i,'dollargeneral.com'],
  [/save-?a-?lot/i,'savealot.com'],
  [/ralphs/i,'ralphs.com'],
  [/wegmans/i,'wegmans.com'],
  [/joe v/i,'joevsmartshop.com'],
  [/foods?\s*co\b/i,'foodsco.net'],
  [/food 4 less/i,'food4less.com'],
  [/natural grocers/i,'naturalgrocers.com'],
  [/cardenas/i,'cardenasmarkets.com'],
  [/el super/i,'elsupermarkets.com'],
  [/seafood city/i,'seafoodcity.com'],
  [/mitsuwa/i,'mitsuwa.com'],
  [/nijiya/i,'nijiya.com'],
  [/northgate/i,'northgatemarket.com'],
  [/vallarta/i,'vallartasupermarkets.com'],
  [/brookshire/i,'brookshires.com'],
  [/\biga\b/i,'iga.com'],
  [/earth\s*fare/i,'earthfare.com'],
  [/nugget market/i,'nuggetmarket.com'],
  [/mother'?s market/i,'mothersmarket.com'],
  [/wild fork/i,'wildforkfoods.com'],
  [/gordon food service/i,'gfs.com'],
  [/pavilions/i,'pavilions.com'],
  [/el rancho/i,'elranchoinc.com'],
  [/la michoacana/i,'lamichoacanameatmarket.com'],
  [/harveys/i,'harveyssupermarkets.com']
];
function hostOf(url=''){
  try{return new URL(url).hostname.replace(/^www\./,'').toLowerCase()}catch{return ''}
}
function canonicalHost(host){
  for(const domain of chainDomains){
    if(host===domain||host.endsWith('.'+domain))return domain;
  }
  return host;
}
function logoPath(host){
  const file=host.replaceAll('.','_');
  return host==='wincofoods.com'?'/assets/logos/'+file+'.svg':'/assets/logos/'+file+'.png';
}
export function storeLogo(store){
  const host=canonicalHost(hostOf(store.url));
  if(host&&!skipHosts.has(host)&&!/^\d+\.\d+\.\d+\.\d+$/.test(host))return logoPath(host);
  const name=store.name||'';
  for(const [pattern,domain] of nameChains){
    if(pattern.test(name))return logoPath(domain);
  }
  return cartIcon;
}
export {cartIcon};
