// 조각 1·2 이후(v3) 수식으로 "맵 4개 올클리어까지" 시간을 거칠게 추정한다.
// baseline.mjs(v2)와 같은 틀에 다음을 더했다. 모두 가정이므로 사람 플레이로 다시 맞춰야 한다.
//  - 지속시간 기본 14초, 레벨당 +1.2초
//  - 그림자에 닿아 잃는 시간: 판당 평균 2초(가정)
//  - 판 안 카드(심지 확장·바람결 등)로 훑는 넓이 평균 +15%(가정)
//  - 그림자 처치 수입: 초당 생성 (0.7 + t/25)(1 + 0.3m) 중 60%를 없앤다고 가정, 한 마리 1.5(1 + 0.5m)
//  - 마을: 10판마다 우물 +1초·시장 +10%를 하나씩(최대 3), 시장은 수입에 곱함
// 강화 비용은 조각 1 이후 판이 길어진 만큼 첫 비용 ×2, 배율 +0.08 로 올렸다(index.html 과 같은 값)
const stats={brightness:{l:0,base:2.2,inc:.38,cost:80,g:1.41},size:{l:0,base:1,inc:.14,cost:70,g:1.41},height:{l:0,base:4.5,inc:1,cost:110,g:1.43},duration:{l:0,base:14,inc:1.2,cost:90,g:1.44},speed:{l:0,base:7,inc:1.9,cost:80,g:1.41}};
const eff=k=>stats[k].base+stats[k].l*stats[k].inc;
const cost=k=>Math.round(stats[k].cost*Math.pow(stats[k].g,stats[k].l));
const R=()=>(2.6+eff('size')*2.4)*(1+eff('height')/11)*Math.sqrt(eff('brightness')/2.2);
const maps=[42,80,120,150];
function sim(effic, overhead){
  let money=0,t=0,rounds=0,out=[];
  maps.forEach((mr,m)=>{
    let guard=0;
    while(guard++<5000){
      const village=Math.min(3,Math.floor(rounds/10));
      const dur=Math.max(4,eff('duration')+village-2), r=R(), sp=eff('speed');
      const rise=1.5+eff('height')/22;
      const area=Math.min(Math.PI*mr*mr, 2*r*sp*dur*effic*1.15*1.15);
      const cov=area/(Math.PI*mr*mr);
      const kills=(0.7+dur/50)*(1+0.3*m)*dur*0.6;
      const gain=(area*0.038+4*Math.sqrt(eff('brightness'))*(0.25+cov)*dur*0.3+kills*1.5*(1+0.5*m))*(1+0.1*village);
      money+=gain; rounds++; t+=rise+dur+1.6+overhead;
      for(;;){const k=Object.keys(stats).sort((a,b)=>cost(a)-cost(b))[0]; if(money>=cost(k)){money-=cost(k);stats[k].l++;}else break;}
      if(cov>=0.8)break;
    }
    out.push({map:mr,rounds,min:+(t/60).toFixed(1)});
  });
  return out;
}
// 판 사이 메뉴 시간: 카드 고르기·마을이 생겨 v2(18초)보다 길게 25초로 본다
for(const e of [0.45,0.6,0.75]) {Object.values(stats).forEach(s=>s.l=0); console.log('효율',e,JSON.stringify(sim(e,25)));}
