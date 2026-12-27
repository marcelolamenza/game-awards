import {useState} from 'react';
import {Award,ChevronRight,Play,RotateCcw,X} from 'lucide-react';
import type {AwardEvent,Nominee} from './types';

type Stage='category'|'nominees'|'choose'|'winner'|'finished';

export function InteractiveCeremony({event,onExit}:{event:AwardEvent;onExit:()=>void}){
 const [stage,setStage]=useState<Stage>('category'),[categoryIndex,setCategoryIndex]=useState(0),[nomineeIndex,setNomineeIndex]=useState(0),[winner,setWinner]=useState<Nominee|null>(null);
 const category=event.categories[categoryIndex];
 const choose=(nominee:Nominee)=>{setWinner(nominee);setStage('winner')};
 const next=()=>{setWinner(null);if(categoryIndex+1>=event.categories.length)setStage('finished');else{setCategoryIndex(i=>i+1);setStage('category')}};
 const restart=()=>{setCategoryIndex(0);setNomineeIndex(0);setWinner(null);setStage('category')};
 return <div className="show-screen interactive-presenter"><div className="show-grain"/><header className="show-header"><span className="show-logo"><Award size={20}/> THE AWARDS</span><span>{event.name}</span><button className="icon-button" onClick={onExit} aria-label="Sair da cerimônia"><X/></button></header><main key={`${categoryIndex}-${stage}-${nomineeIndex}`} className={`interactive-panel ${stage==='winner'?'winner-scene':''}`}>
  {stage==='finished'?<><span className="eyebrow">APRESENTAÇÃO CONCLUÍDA</span><h1>Uma noite de escolhas.</h1><button className="button gold" onClick={restart}><RotateCcw size={16}/> Recomeçar cerimônia</button></>:category&&<><span className="eyebrow">CATEGORIA {String(categoryIndex+1).padStart(2,'0')} DE {String(event.categories.length).padStart(2,'0')}</span><div className="show-rule"/>{stage==='winner'?<h2>{category.name}</h2>:<h1>{category.name}</h1>}
   {stage==='category'&&<><p>Vamos conhecer os indicados.</p><button className="button gold" onClick={()=>{setNomineeIndex(0);setStage('nominees')}}><Play size={16}/> Mostrar primeiro indicado</button></>}
   {stage==='nominees'&&category.nominees[nomineeIndex]&&<><p>INDICADO {String(nomineeIndex+1).padStart(2,'0')} DE {String(category.nominees.length).padStart(2,'0')}</p><div className="interactive-single-nominee">{category.nominees[nomineeIndex].imageUrl&&<img src={category.nominees[nomineeIndex].imageUrl} alt=""/>}<h2>{category.nominees[nomineeIndex].name}</h2></div><div className="interactive-step-actions">{nomineeIndex>0&&<button className="button ghost" onClick={()=>setNomineeIndex(i=>i-1)}>Indicando anterior</button>}<button className="button gold" onClick={()=>nomineeIndex+1<category.nominees.length?setNomineeIndex(i=>i+1):setStage('choose')}>{nomineeIndex+1<category.nominees.length?'Próximo indicado':'Mostrar opções para escolher'} <ChevronRight size={16}/></button></div></>}
   {stage==='choose'&&<><p>Consulte o público e clique na escolha da categoria.</p><div className="interactive-nominee-grid selectable">{category.nominees.map(n=><button className="interactive-nominee-card" key={n.id} onClick={()=>choose(n)}>{n.imageUrl&&<img src={n.imageUrl} alt=""/>}<span>{n.name}</span></button>)}</div></>}
   {stage==='winner'&&winner&&<><div className="winner-person interactive-winner"><span>VENCEDOR ESCOLHIDO</span>{winner.imageUrl&&<img src={winner.imageUrl} alt=""/>}<h3>{winner.name}</h3><div className="confetti"/></div><button className="button gold" onClick={next}>{categoryIndex+1>=event.categories.length?'Concluir cerimônia':'Próxima categoria'} <ChevronRight size={16}/></button></>}
  </>}
 </main></div>
}
