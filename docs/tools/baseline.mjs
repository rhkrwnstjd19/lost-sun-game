// 현재 게임(v2)의 순수 수식을 그대로 옮겨 "맵 4개 올클리어까지" 시간을 추정
const stats={brightness:{l:0,base:2.2,inc:.38,cost:40,g:1.33},size:{l:0,base:1,inc:.14,cost:35,g:1.33},height:{l:0,base:4.5,inc:1,cost:55,g:1.35},duration:{l:0,base:5,inc:.55,cost:45,g:1.36},speed:{l:0,base:7,inc:1.9,cost:40,g:1.33}};
const eff=k=>stats[k].base+stats[k].l*stats[k].inc;
const cost=k=>Math.round(stats[k].cost*Math.pow(stats[k].g,stats[k].l));
const R=()=>(2.6+eff('size')*2.4)*(1+eff('height')/11)*Math.sqrt(eff('brightness')/2.2);
const maps=[42,80,120,150];
function sim(effic, overhead){
  let money=0,t=0,rounds=0,out=[];
  for(const mr of maps){
    let guard=0;
    while(guard++<5000){
      const dur=eff('duration'), r=R(), sp=eff('speed');
      const rise=1.5+eff('height')/22;
      // 스윕 면적 = 2r × 이동거리, 효율 effic (겹침·경계 손실). 버프 평균 효과는 +15% 가정
      const area=Math.min(Math.PI*mr*mr, 2*r*sp*dur*effic*1.15);
      const cov=area/(Math.PI*mr*mr);
      const gain=area*0.038+4*Math.sqrt(eff('brightness'))*(0.25+cov)*dur*0.3;
      money+=gain; rounds++; t+=rise+dur+1.6+overhead;
      // 가장 싼 스탯부터 사며 소진
      for(;;){const k=Object.keys(stats).sort((a,b)=>cost(a)-cost(b))[0]; if(money>=cost(k)){money-=cost(k);stats[k].l++;}else break;}
      if(cov>=0.8)break;
    }
    out.push({map:mr,rounds,min:+(t/60).toFixed(1)});
  }
  return out;
}
for(const e of [0.45,0.6,0.75]) {Object.values(stats).forEach(s=>s.l=0); console.log('효율',e,JSON.stringify(sim(e,18)));}
