import {useState} from 'react';
import {Award,ChevronRight,Play,RotateCcw,X} from 'lucide-react';
import type {AwardEvent,Nominee} from './types';

type Stage='category'|'nominees'|'choose'|'winner'|'finished';

export function InteractiveCeremony({event,onExit}:{event:AwardEvent;onExit:()=>void}){
 const [stage,setStage]=useState<Stage>('category'),[categoryIndex,setCategoryIndex]=useState(0),[winner,setWinner]=useState<Nominee|null>(null);
 const category=event.categories[categoryIndex];
 const choose=(nominee:Nominee)=>{setWinner(nominee);setStage('winner')};
 const next=()=>{setWinner(null);if(categoryIndex+1>=event.categories.length)setStage('finished');else{setCategoryIndex(i=>i+1);setStage('category')}};
 const restart=()=>{setCategoryIndex(0);setWinner(null);setStage('category')};
 return <div className="show-screen interactive-presenter"><div className="show-grain"/><header className="show-header"><span className="show-logo"><Award size={20}/> THE AWARDS</span><span>{event.name}</span><button className="icon-button" onClick={onExit} aria-label="Sair da cerimônia"><X/></button></header><main className="interactive-panel">
  {stage==='finished'?<><span className="eyebrow">APRESENTAÇÃO CONCLUÍDA</span><h1>Uma noite de escolhas.</h1><button className="button gold" onClick={restart}><RotateCcw size={16}/> Recomeçar cerimônia</button></>:category&&<><span className="eyebrow">CATEGORIA {String(categoryIndex+1).padStart(2,'0')} DE {String(event.categories.length).padStart(2,'0')}</span><h1>{category.name}</h1>
   {stage==='category'&&<><p>Vamos conhecer os indicados.</p><button className="button gold" onClick={()=>setStage('nominees')}><Play size={16}/> Mostrar indicados</button></>}
   {stage==='nominees'&&<><p>Estes são os indicados da categoria.</p><div className="interactive-nominee-grid">{category.nominees.map(n=><article className="interactive-nominee-card" key={n.id}>{n.imageUrl&&<img src={n.imageUrl} alt=""/>}<span>{n.name}</span></article>)}</div><button className="button gold" onClick={()=>setStage('choose')}>Escolher vencedor <ChevronRight size={16}/></button></>}
   {stage==='choose'&&<><p>Consulte o público e clique na escolha da categoria.</p><div className="interactive-nominee-grid selectable">{category.nominees.map(n=><button className="interactive-nominee-card" key={n.id} onClick={()=>choose(n)}>{n.imageUrl&&<img src={n.imageUrl} alt=""/>}<span>{n.name}</span></button>)}</div></>}
   {stage==='winner'&&winner&&<><p>O vencedor escolhido pelo apresentador</p><div className="interactive-winner"><span>VENCEDOR</span>{winner.imageUrl&&<img src={winner.imageUrl} alt=""/>}<h2>{winner.name}</h2></div><button className="button gold" onClick={next}>{categoryIndex+1>=event.categories.length?'Concluir cerimônia':'Próxima categoria'} <ChevronRight size={16}/></button></>}
  </>}
 </main></div>
}
