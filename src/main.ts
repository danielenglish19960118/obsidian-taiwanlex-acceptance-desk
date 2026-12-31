// TaiwanLex Acceptance Desk — Obsidian plugin source (TypeScript).
// Bundled to main.js by esbuild (see esbuild.config.mjs). Fully offline; no network calls.
import { Plugin, ItemView, Notice, Modal, WorkspaceLeaf } from "obsidian";
const RULES = {"視頻": {"tw": "影片", "note": "Mainland term for video; Taiwan uses 影片."}, "軟件": {"tw": "軟體", "note": "Software; Taiwan uses 軟體."}, "硬件": {"tw": "硬體", "note": "Hardware; Taiwan uses 硬體."}, "網絡": {"tw": "網路", "note": "Network/internet; Taiwan prefers 網路."}, "鼠標": {"tw": "滑鼠", "note": "Computer mouse; Taiwan uses 滑鼠."}, "打印": {"tw": "列印", "note": "To print; Taiwan uses 列印."}, "質量": {"tw": "品質", "note": "Quality (of a product); Taiwan uses 品質. 質量 in Taiwan means mass in physics."}, "水平": {"tw": "水準", "note": "Level/standard; Taiwan prefers 水準 in most editorial contexts."}, "地鐵": {"tw": "捷運", "note": "Metro/subway in Taiwan is 捷運 (MRT)."}, "公交": {"tw": "公車", "note": "Bus; Taiwan uses 公車."}, "出租車": {"tw": "計程車", "note": "Taxi; Taiwan uses 計程車."}, "方便麵": {"tw": "泡麵", "note": "Instant noodles; Taiwan uses 泡麵."}, "土豆": {"tw": "馬鈴薯", "note": "In Taiwan 土豆 can mean peanut in older usage; potato is 馬鈴薯."}, "西紅柿": {"tw": "番茄", "note": "Tomato; Taiwan uses 番茄."}, "服務員": {"tw": "服務生", "note": "Waiter/server; Taiwan commonly 服務生."}, "小區": {"tw": "社區", "note": "Residential community; Taiwan uses 社區."}, "單位": {"tw": "公司／機關", "note": "Work unit is a mainland institutional concept; name the actual employer in Taiwan copy."}, "領導": {"tw": "主管", "note": "Leader/boss; Taiwan workplace copy prefers 主管."}, "搞定": {"tw": "處理好", "note": "Colloquial mainlandism in formal copy; Taiwan formal register: 處理完成."}, "靠譜": {"tw": "可靠", "note": "Mainland slang for reliable; use 可靠 in Taiwan formal copy."}, "給力": {"tw": "有力／精彩", "note": "Mainland slang; avoid in Taiwan formal copy."}, "牛逼": {"tw": "厲害", "note": "Vulgar mainland slang; never in Taiwan editorial copy."}, "信息": {"tw": "資訊", "note": "Information; Taiwan uses 資訊."}, "數據": {"tw": "資料", "note": "Data; Taiwan editorial usage prefers 資料 (數據 = numerical data)."}, "默認": {"tw": "預設", "note": "Default (computing); Taiwan uses 預設."}, "菜單": {"tw": "選單", "note": "UI menu; Taiwan uses 選單 (菜單 = restaurant menu)."}, "屏幕": {"tw": "螢幕", "note": "Screen; Taiwan uses 螢幕."}, "內存": {"tw": "記憶體", "note": "RAM/memory; Taiwan uses 記憶體."}, "硬盤": {"tw": "硬碟", "note": "Hard disk; Taiwan uses 硬碟."}, "U盤": {"tw": "隨身碟", "note": "USB drive; Taiwan uses 隨身碟."}, "手機號": {"tw": "手機號碼", "note": "Taiwan copy spells out 手機號碼."}, "短信": {"tw": "簡訊", "note": "Text message; Taiwan uses 簡訊."}, "充電寶": {"tw": "行動電源", "note": "Power bank; Taiwan uses 行動電源."}, "空調": {"tw": "冷氣", "note": "Air conditioning in everyday Taiwan copy is 冷氣."}, "幼兒園": {"tw": "幼稚園／幼兒園", "note": "Both understood; check house style."}, "高考": {"tw": "學測／指考（分科測驗）", "note": "Mainland gaokao; Taiwan exams are 學測 and 分科測驗. Never label Taiwan exams 高考."}, "中考": {"tw": "國中教育會考", "note": "Taiwan junior-high exam is 國中教育會考."}, "春節": {"tw": "農曆新年／春節", "note": "Understood in Taiwan; 農曆新年 is the common greeting frame."}, "國慶": {"tw": "國慶日（雙十節）", "note": "Taiwan National Day is Oct 10, Double Ten Day."}, "人民幣": {"tw": "人民幣（外幣）", "note": "Flag currency context: Taiwan currency is 新台幣 (NT$)."}};
const GLOSSES = {"一毛不拔": "so stingy he would not part with a single hair (extremely miserly)", "掩耳盜鈴": "to cover one's ears while stealing a bell; self-deception", "畫蛇添足": "to draw legs on a snake; to ruin something by adding what is superfluous", "守株待兔": "to wait by a stump for another hare; passive, wishful waiting", "亡羊補牢": "to mend the pen after sheep are lost; better late than never", "刻舟求劍": "to mark the boat to find a dropped sword; rigid, outdated thinking", "井底之蛙": "a frog at the bottom of a well; narrow-minded person", "對牛彈琴": "to play the lute to an ox; casting pearls before swine", "狐假虎威": "the fox borrowing the tiger's might; bullying by borrowed authority", "杯弓蛇影": "mistaking a bow's reflection for a snake; needless fear from illusion", "塞翁失馬": "the old frontiersman loses his horse; a blessing in disguise", "精益求精": "to keep improving what is already excellent", "學無止境": "learning has no end", "自欺欺人": "to deceive oneself and others", "愛財如命": "to love money as one's life; avaricious", "鐵公雞": "an iron rooster; a miser who never gives", "一擲千金": "to throw away a thousand gold pieces; lavish spending", "仗義疏財": "generous with money for a righteous cause", "半途而廢": "to give up halfway", "持之以恆": "to persevere consistently", "一心一意": "wholeheartedly; single-minded", "三心二意": "half-hearted; indecisive", "目瞪口呆": "dumbstruck; gaping in astonishment", "心花怒放": "overjoyed; heart blooming with delight", "眉開眼笑": "beaming with joy", "垂頭喪氣": "crestfallen; dejected", "興高采烈": "in high spirits; elated", "無精打采": "listless; lacking energy", "聚精會神": "with full concentration", "全神貫注": "completely absorbed; focused", "絡繹不絕": "in an endless stream (of people/vehicles)", "人山人海": "a sea of people; huge crowd", "車水馬龍": "heavy traffic; bustling streets", "鳥語花香": "birds singing and flowers fragrant; idyllic spring scene", "風和日麗": "gentle breeze and bright sun; fine weather", "秋高氣爽": "clear autumn sky and crisp air", "冰天雪地": "a world of ice and snow", "雪中送炭": "to send charcoal in snowy weather; timely help in need", "錦上添花": "to add flowers to brocade; embellishing what is already good", "雪上加霜": "frost on top of snow; one misfortune after another"};
function audit(text){
  const findings=[];
  for(const [term,info] of Object.entries(RULES)){
    let i=0,c=0; while((i=text.indexOf(term,i))!==-1){c++;i+=term.length;}
    if(c) findings.push({term,tw:info.tw,note:info.note,count:c});
  }
  const idioms=Object.keys(GLOSSES).filter(k=>text.includes(k)).map(k=>({idiom:k,gloss:GLOSSES[k]}));
  const total=findings.reduce((a,f)=>a+f.count,0);
  const score=text.trim()?Math.max(0,100-total*5):100;
  return {findings,idioms,total,score};
}
function applyFixes(text){
  let out=text;
  // longest first to avoid partial overlaps; skip ambiguous replacements containing slash
  for(const term of Object.keys(RULES).sort((a,b)=>b.length-a.length)){
    const tw=RULES[term].tw;
    if(!tw.includes("/")&&!tw.includes("／")) out=out.split(term).join(tw);
  }
  return out;
}
function lookup(q){ q=(q||"").trim(); if(GLOSSES[q]) return {idiom:q,gloss:GLOSSES[q]};
  const hit=Object.keys(GLOSSES).find(k=>k.includes(q)&&q); return hit?{idiom:hit,gloss:GLOSSES[hit]}:null; }
const VIEW="taiwanlex-view";
class TaiwanLexView extends ItemView{
  out: any;
  ta: any;
  getViewType(){return VIEW;} getDisplayText(){return "TaiwanLex Acceptance Desk";} getIcon(){return "spell-check";}
  async onOpen(){
    const c=this.contentEl; c.empty(); c.addClass("taiwanlex-view");
    c.createEl("h3",{text:"TaiwanLex Acceptance Desk — zh-TW QA"});
    c.createEl("p",{text:"Paste Taiwan Traditional Chinese copy, audit mainland terms, apply Taiwan fixes. Offline. Human final acceptance required."});
    this.ta=c.createEl("textarea",{cls:"taiwanlex-input"}); this.ta.placeholder="Paste zh-TW manuscript text here…";
    const row=c.createDiv({cls:"taiwanlex-row"});
    const b1=row.createEl("button",{text:"Audit"}), b2=row.createEl("button",{text:"Apply Taiwan fixes"}),
          b3=row.createEl("button",{text:"Copy fixed text"}), b4=row.createEl("button",{text:"Load active note"});
    this.out=c.createDiv({cls:"taiwanlex-out"});
    b1.onclick=()=>this.render();
    b2.onclick=()=>{this.ta.value=applyFixes(this.ta.value); this.render(); new Notice("Taiwan fixes applied (ambiguous terms left for review).");};
    b3.onclick=async()=>{await navigator.clipboard.writeText(applyFixes(this.ta.value)); new Notice("Fixed text copied.");};
    b4.onclick=async()=>{const f=this.app.workspace.getActiveFile(); if(f){this.ta.value=await this.app.vault.read(f); this.render();} else new Notice("No active note.");};
  }
  render(){
    const r=audit(this.ta.value); this.out.empty();
    this.out.createEl("p",{text:`Taiwan-readiness score: ${r.score}/100 · ${r.total} flagged occurrence(s)`});
    if(!r.findings.length) this.out.createEl("p",{text:"No mainland terms from the built-in 40-rule layer found."});
    for(const f of r.findings) this.out.createEl("p",{text:`${f.term} ×${f.count} → ${f.tw} — ${f.note}`});
    for(const g of r.idioms) this.out.createEl("p",{text:`${g.idiom}: ${g.gloss}`});
  }
  async onClose(){}
}
class LookupModal extends Modal{
  onOpen(){ const {contentEl}=this; contentEl.createEl("h3",{text:"Idiom lookup (40 built-in glosses)"});
    const input=contentEl.createEl("input",{type:"text"}); input.placeholder="e.g. 掩耳盜鈴";
    const out=contentEl.createDiv();
    const btn=contentEl.createEl("button",{text:"Look up"});
    btn.onclick=()=>{const r=lookup(input.value); out.setText(r?`${r.idiom}: ${r.gloss}`:"Not in the built-in 40-gloss sample. Full Desk covers the complete dictionary layer.");};
  }
  onClose(){this.contentEl.empty();}
}
class TaiwanLexPlugin extends Plugin{
  async onload(){
    this.registerView(VIEW,leaf=>new TaiwanLexView(leaf));
    this.addRibbonIcon("spell-check","TaiwanLex Acceptance Desk",()=>this.activate());
    this.addCommand({id:"open-taiwanlex",name:"Open TaiwanLex Acceptance Desk",callback:()=>this.activate()});
    this.addCommand({id:"audit-active-note",name:"Audit active note for mainland terms",callback:async()=>{
      const f=this.app.workspace.getActiveFile(); if(!f){new Notice("No active note.");return;}
      const r=audit(await this.app.vault.read(f));
      new Notice(`TaiwanLex score ${r.score}/100 · ${r.total} flagged: ${r.findings.map(f=>f.term+"→"+f.tw).join(", ")||"none"}`);}});
    this.addCommand({id:"apply-fixes-active-note",name:"Apply Taiwan fixes to active note",callback:async()=>{
      const f=this.app.workspace.getActiveFile(); if(!f){new Notice("No active note.");return;}
      const t=await this.app.vault.read(f); await this.app.vault.modify(f,applyFixes(t));
      new Notice("Taiwan fixes applied. Review ambiguous terms manually.");}});
    this.addCommand({id:"idiom-lookup",name:"Idiom lookup",callback:()=>new LookupModal(this.app).open()});
  }
  async activate(){ const {workspace}=this.app; let leaf=workspace.getLeavesOfType(VIEW)[0];
    if(!leaf){leaf=workspace.getRightLeaf(false); await leaf.setViewState({type:VIEW,active:true});}
    workspace.revealLeaf(leaf); }
  onunload(){}
}
export default TaiwanLexPlugin;
export const _engine = {audit,applyFixes,lookup,RULES,GLOSSES};
