type Compiled={targets:Set<string>;templates:{pattern:RegExp;slots:string[];target:string}[];results:Map<string,string>};
const compiled=new WeakMap<Record<string,string>,Compiled>();
function resolveMessage(messages:Record<string,string>,text:string,strict=false):string{
 const clean=text.replace(/\s+/g,' ').trim();let catalogue=compiled.get(messages);
 if(!catalogue){const templates:Compiled['templates']=[];for(const[source,target]of Object.entries(messages)){if(!/\{\d+\}/.test(source))continue;const slots:string[]=[];const pattern=source.split(/(\{\d+\})/).map(part=>{if(/^\{\d+\}$/.test(part)){slots.push(part);return '(.+?)';}return part.split('').map(c=>'[](){}.*+?^$|\\'.includes(c)?'\\'+c:c).join('');}).join('');templates.push({pattern:new RegExp('^'+pattern+'$'),slots,target});}catalogue={targets:new Set(Object.values(messages)),templates,results:new Map(Object.entries(messages))};compiled.set(messages,catalogue);}
 const known=catalogue.results.get(clean);if(known!==undefined)return text.replace(clean,()=>known);
 for(const template of catalogue.templates){const match=clean.match(template.pattern);if(!match)continue;let result=template.target;template.slots.forEach((slot,i)=>{result=result.replace(slot,()=>resolveMessage(messages,match[i+1],strict));});catalogue.results.set(clean,result);catalogue.targets.add(result);return text.replace(clean,()=>result);}
 const invariant=['UCXO.AI','UCXO.ai','UBOSS AI','UObjective','UDashView','UPingMe','UDo','Pranav Singh','SAP','Oracle','Engine Planner','UDashview','UPingme','UApprove','URecords','UTraining','USpace','UWork','UMasters','UMaster','UForms','U-Engine','UEngine','U&Me','UCXO','UDO','AM','UX'].reduce((s,brand)=>s.split(brand).join(''),clean);if(strict&&/[A-Za-z]{2}/.test(invariant)&&!/^([A-Z]{1,6}-?\d+|v\d+)$/.test(clean)&&!catalogue.targets.has(clean)&&!/^([\w.+-]+@[\w.-]+\.[A-Za-z]+|(?:https?:|mailto:).*)$/.test(clean))throw new Error('Uncatalogued public message: '+clean);return text;
}
const moduleNames:Record<string,string>={udashview:'UDashView',udo:'UDo','u-engine':'UEngine',upingme:'UPingMe'};
export function normalizeModuleNames(text:string){
 return text.replace(/\b(?:UDashview|UDO|U-Engine|UPingme)\b(?!-\d)/gi,name=>moduleNames[name.toLowerCase()]);
}
export function translateMessage(messages:Record<string,string>,text:string,strict=false):string{
 const translated=resolveMessage(messages,text,strict);
 const display=normalizeModuleNames(translated);
 if(display!==translated)compiled.get(messages)?.targets.add(display.replace(/\s+/g,' ').trim());
 return display;
}
