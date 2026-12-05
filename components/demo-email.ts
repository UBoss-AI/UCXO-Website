export function buildDemoEmail(details:Record<string,string>,t:(source:string)=>string=source=>source){
 const name=[details.first_name,details.last_name].filter(Boolean).join(' ');
 const subject=t('UCXO demo request — {company}').replace('{company}',details.company);
 const field=(label:string,value:string)=>t(label).replace('{value}',value);
 const interests:Record<string,string>={demo:'A demo',pilot:'A 30-day pilot',partner:'A partnership'};
 const interest=Object.hasOwn(interests,details.interest)?interests[details.interest]:undefined;
 const erp=['SAP','Oracle','Other ERP','No ERP'].find(option=>option===details.erp);
 const preferences=[...(interest?[field('Interest: {value}',t(interest))]:[]),...(erp?[field('Current ERP: {value}',t(erp))]:[])];
 const scheduling=details.preferred_date?[
  field('Preferred date: {value}',details.preferred_date),
  ...(details.preferred_time?[field('Preferred time: {value}',details.preferred_time)]:[]),
  ...(details.time_zone?[field('Time zone: {value}',details.time_zone)]:[]),
 ]:[];
 const body=[t('Hello UCXO team,'),'',t('I would like to arrange a demo of UCXO.'),'',field('Name: {value}',name),field('Work email: {value}',details.email),field('Company: {value}',details.company),field('Job title: {value}',details.job_title),field('Company size: {value}',details.company_size),field('Country: {value}',details.country),...preferences,...scheduling,'',t('What I would like to achieve:'),details.goals?.trim()||t('I would like to discuss this during the demo.'),'',t('Thank you,'),name].join('\r\n');
 return {subject,body,href:'mailto:sales@ubossai.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)};
}
