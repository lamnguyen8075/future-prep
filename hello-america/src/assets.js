import {slug} from './catalog.js';
import {cityPhoto,statePhoto} from './place-photos.js';
// Asset manifest is generated from the exported production file tree. Images are local.
export const A='/assets/';
export const path=(category,file)=>A+category+'/'+file;
export const sourceImage=(category,file)=>path(category,file+'-reference.png');
const sourceIcons={compass:'explore-map',home:'home',map:'map',hardhat:'hardhat',books:'books',grocery:'living',chat:'chat',backpack:'backpack',seedling:'seedling',bus:'map',bank:'mentor-book',passport:'passport',trail:'explore-map',garden:'garden',sunrise:'sunrise',moon:'moon',signpost:'signpost',undecided:'undecided',flag:'mentor-flag',coins:'mentor-flag',gears:'gears',calendar:'calendar',id:'id-badge',discussion:'mentor-discussion'};
export const iconRef=key=>sourceImage('icons',sourceIcons[key]||'home');
export const iconArt=key=>path('icons',key+'.png');
export const stateArt=code=>statePhoto(code)?.src||path('states',code.toLowerCase()+'.png');
export const cityArt=(name,code)=>cityPhoto(name,code)?.src||(code==='TX'?path('cities',slug(name)+'.png'):path('states',code.toLowerCase()+'.png'));
export const cityArtNote=(name,code)=>cityPhoto(name,code)?.landmark||statePhoto(code)?.landmark||'Ảnh địa điểm';
export const artwork={
  logo:path('brand','wordmark-dark.png'),
  avatar:path('characters','may-avatar.png'),
  wave:path('characters','may-wave.png'),
  map:path('characters','may-map.png'),
  reading:path('characters','may-reading.png'),
  thinking:path('characters','may-thinking.png'),
  celebrating:path('characters','may-celebrate.png'),
  town:path('scenes','adventure-town.png'),
  explorer:path('scenes','explorer-hero.png'),
  reader:path('scenes','reading-room.png'),
  manufacturing:path('scenes','manufacturing.png'),
  sidebar:sourceImage('decorations','sidebar-explorer'),
  bridge:path('scenes','river-town.png'),
  texas:sourceImage('scenes','texas-banner'),
  mapReference:sourceImage('scenes','us-map'),
  mentorLandscape:sourceImage('decorations','sidebar-mentor')
};
