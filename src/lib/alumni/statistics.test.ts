import { it, expect } from "vitest";
import { compareTerms, provinceFor, completeness } from "./statistics";
const member={ id:"a",name:"校友",term:"2024",city:"广州",bio:null,memoir:null,avatar_url:null,literary_tags:null,is_claimed:true };
it("按省份聚合城市",()=>{expect(provinceFor("广州")).toBe("广东");expect(provinceFor("深圳市")).toBe("广东");expect(provinceFor(null)).toBe("未填写");});
it("届别对比统计人数、作品和认领率",()=>expect(compareTerms([member,{...member,id:"b",is_claimed:false}],{a:3,b:1})).toEqual([{term:"2024",members:2,works:4,claimed:1}]));
it("完整度按五个字段计算",()=>{expect(completeness(member)).toBe(20);expect(completeness({...member,bio:"简介",memoir:"回忆",avatar_url:"photo",literary_tags:["诗歌"]})).toBe(100);});
