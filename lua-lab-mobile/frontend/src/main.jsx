import React,{useState} from 'react';
import{createRoot}from'react-dom/client';
import{Bot,Code2,Play,Copy,ShieldCheck,Settings,ChevronDown,Terminal,Send,Smartphone,Cloud,Wifi}from'lucide-react';
import logo from './assets/lua-lab-logo.png';
import './style.css';
const initial=`-- Lua Lab Mobile | Roblox Luau
local message = "Olá, Lua Lab!"
print(message)

-- Escreva seu script aqui.
`;
function App(){
 const[tab,setTab]=useState('editor'),[code,setCode]=useState(initial),[api,setApi]=useState(localStorage.getItem('lua-api')||''),[showSettings,setShowSettings]=useState(false);
 const[out,setOut]=useState('Pronto para trabalhar. Configure o servidor para usar a IA e o executor.'),
 [prompt,setPrompt]=useState(''),[answer,setAnswer]=useState('Olá! Sou a Lua Lab. Posso ajudar com Luau, Roblox Studio e segurança de experiências próprias.'),
 [loading,setLoading]=useState(false);
 const base=api.trim().replace(/\/+$/,'');
 async function ask(e){e.preventDefault();if(!prompt.trim())return;if(!base){setAnswer('Configure o endereço do seu servidor em Configurações. A IA própria precisa estar hospedada e acessível para o celular.');return}
 const q=prompt;setPrompt('');setLoading(true);setAnswer('Pensando…');try{const r=await fetch(base+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q})});const d=await r.json();if(!r.ok)throw Error(d.detail||'Falha no servidor');setAnswer(d.reply||'Sem resposta.')}catch(err){setAnswer('Não consegui conectar: '+err.message)}finally{setLoading(false)}}
 async function run(){if(!base){setOut('Configure o endereço do servidor em Configurações.');return}setLoading(true);setOut('Executando…');try{const r=await fetch(base+'/api/run-luau',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})});const d=await r.json();if(!r.ok)throw Error(d.detail||'Falha');setOut(d.output||'Execução concluída sem saída.')}catch(e){setOut('Erro: '+e.message)}finally{setLoading(false)}}
 async function copy(){try{await navigator.clipboard.writeText(code);setOut('Código copiado. Cole em um Script, LocalScript ou ModuleScript no seu Roblox Studio.')}catch{setOut('Selecione e copie o código manualmente.')}} 
 return <div className="app">
  <header className="top"><div className="brand"><img src={logo}/><div><b>LUA LAB</b><small>MOBILE LAB · v0.3</small></div></div><button className="iconbtn" onClick={()=>setShowSettings(!showSettings)} aria-label="Configurações"><Settings/></button></header>
  {showSettings&&<section className="settings"><b>Conexão com servidor</b><p>Endereço do backend Lua Lab (ex.: https://seu-servidor.com)</p><input value={api} onChange={e=>setApi(e.target.value)} placeholder="https://..."/><button onClick={()=>{localStorage.setItem('lua-api',api);setShowSettings(false)}}>SALVAR ENDEREÇO</button></section>}
  <main><section className="welcome"><span className="tag"><i/> INDEPENDENT ROBLOX LAB</span><h1>Seu laboratório.<br/><em>Seu código.</em></h1><p>Crie, estude e teste Luau para suas próprias experiências Roblox.</p></section>
   <div className="tabs"><button className={tab==='editor'?'selected':''} onClick={()=>setTab('editor')}><Code2/>Editor</button><button className={tab==='ai'?'selected':''} onClick={()=>setTab('ai')}><Bot/>Lua AI</button><button className={tab==='security'?'selected':''} onClick={()=>setTab('security')}><ShieldCheck/>Research</button></div>
   {tab==='editor'&&<section className="panel"><div className="panelhead"><span><Terminal/> main.luau</span><span className="lang">LUAU</span></div><textarea className="code" spellCheck="false" value={code} onChange={e=>setCode(e.target.value)}/><div className="btnrow"><button onClick={run} disabled={loading}><Play/> EXECUTAR</button><button className="outline" onClick={copy}><Copy/> COPIAR PARA STUDIO</button></div><div className="outputhead"> <Terminal/> OUTPUT</div><pre className="output">{out}</pre></section>}
   {tab==='ai'&&<section className="panel ai"><div className="panelhead"><span><Bot/> LUA LAB AI</span><span className="lang">SERVER</span></div><div className="bubble">{answer}</div><form onSubmit={ask}><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Peça um script, explique um erro..." rows="3"/><button disabled={loading||!prompt.trim()}><Send/> ENVIAR</button></form><p className="note"><Cloud/> A IA roda no servidor configurado; não usa API comercial nesta interface.</p></section>}
   {tab==='security'&&<section className="panel research"><ShieldCheck/><h2>Exploit Research</h2><p>Analise padrões de vulnerabilidade, validação remota e segurança de scripts em experiências próprias.</p><div className="safe"> <ShieldCheck/> Testes autorizados e revisão defensiva. Sem injeção em clientes Roblox ou exploração de jogos de terceiros.</div></section>}
   <section className="connection"><span><Wifi/> CONEXÃO</span><b>{base?'ENDEREÇO CONFIGURADO':'SERVIDOR NÃO CONFIGURADO'}</b><button onClick={()=>setShowSettings(true)}>CONFIGURAR</button></section>
  </main><footer><span><Smartphone/> WEB + ANDROID</span><span>LUA LAB COMMUNITY</span></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
