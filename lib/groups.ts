export interface Group {
  id: string; name: string; kind: "General" | "Area" | "Car"; desc: string;
  members: string; last: string; tie?: "washroom" | "area" | "thika";
}

export const GROUPS: Group[] = [
 {id:'general',name:'Voita General',kind:'General',desc:'Everyone. Road news, questions, small wins.',members:'12.4k',last:'2 min ago'},
 {id:'women',name:'Women Who Drive',kind:'General',desc:'Women-friendly stops, night driving, solo trips.',members:'2.2k',last:'40 min ago',tie:'washroom'},
 {id:'kilimani',name:'Kilimani & Kileleshwa',kind:'Area',desc:'Garages, potholes, parking and security nearby.',members:'890',last:'1 hr ago',tie:'area'},
 {id:'thika',name:'Thika Highway Community',kind:'Area',desc:'Roysambu to Juja and back. Jams, floods, cameras and the best stops along the way.',members:'4.6k',last:'4 min ago',tie:'thika'},
 {id:'westlands',name:'Westlands Drivers',kind:'Area',desc:'Traffic, tow trucks, and who to avoid.',members:'1.9k',last:'25 min ago'},
 {id:'subaru',name:'Subaru Owners KE',kind:'Car',desc:'Foresters, Imprezas, and boxer engine quirks.',members:'3.1k',last:'18 min ago'},
 {id:'toyota',name:'Toyota & Probox Crew',kind:'Car',desc:'The workhorses. Parts, fair prices, honest mods.',members:'8.7k',last:'6 min ago'},
 {id:'bmw',name:'BMW Kenya',kind:'Car',desc:'Diagnostics, specialists, electrical gremlins.',members:'1.4k',last:'3 hrs ago'},
 {id:'newly',name:'Newly Licensed',kind:'General',desc:'First car, first highway, first garage visit. No silly questions.',members:'1.1k',last:'12 min ago'}
];
