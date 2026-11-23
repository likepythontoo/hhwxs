export interface ArchiveMember { id: string; name: string; term: string; city: string|null; bio: string|null; memoir: string|null; avatar_url: string|null; literary_tags: string[]|null; is_claimed: boolean; }
const regions: Record<string,string[]> = {
 北京:["北京"],天津:["天津"],上海:["上海"],重庆:["重庆"],河北:["石家庄","唐山","保定","邯郸","秦皇岛"],山西:["太原","大同","运城"],内蒙古:["呼和浩特","包头"],辽宁:["沈阳","大连","鞍山"],吉林:["长春","吉林"],黑龙江:["哈尔滨","齐齐哈尔"],江苏:["南京","苏州","无锡","常州","扬州","南通","徐州"],浙江:["杭州","宁波","温州","嘉兴","绍兴","金华"],安徽:["合肥","芜湖","蚌埠","阜阳"],福建:["福州","厦门","泉州","漳州"],江西:["南昌","九江","赣州"],山东:["济南","青岛","烟台","潍坊","临沂"],河南:["郑州","洛阳","开封","南阳"],湖北:["武汉","宜昌","襄阳","荆州"],湖南:["长沙","株洲","湘潭","衡阳","岳阳"],广东:["广州","深圳","佛山","东莞","珠海","汕头"],广西:["南宁","桂林","柳州"],海南:["海口","三亚"],四川:["成都","绵阳","德阳","乐山"],贵州:["贵阳","遵义"],云南:["昆明","大理","丽江"],西藏:["拉萨"],陕西:["西安","咸阳","宝鸡"],甘肃:["兰州","天水"],青海:["西宁"],宁夏:["银川"],新疆:["乌鲁木齐","喀什"],香港:["香港"],澳门:["澳门"],台湾:["台北","高雄","台中","台湾"]
};
export function provinceFor(city: string|null) {
 if (!city?.trim()) return "未填写";
 const c=city.trim();
 for(const [province,cities] of Object.entries(regions)) if(c.startsWith(province)||cities.some(name=>c.startsWith(name)))return province;
 return "其他 / 未标注省份";
}
export function completeness(m:ArchiveMember) { return Math.round([m.city,m.bio,m.memoir,m.avatar_url,m.literary_tags?.length].filter(Boolean).length / 5 * 100); }
export function compareTerms(members: ArchiveMember[], works:Record<string,number>) {
 const result:Record<string,{term:string;members:number;works:number;claimed:number}>={};
 members.forEach(m=>{const row=result[m.term]??{term:m.term,members:0,works:0,claimed:0};row.members++;row.works+=works[m.id]||0;if(m.is_claimed)row.claimed++;result[m.term]=row;});
 return Object.values(result).sort((a,b)=>b.term.localeCompare(a.term));
}
