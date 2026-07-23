"use client";

import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  BusFront,
  Check,
  ChevronDown,
  CircleAlert,
  Coffee,
  Globe2,
  Info,
  Languages,
  MapPin,
  Navigation,
  Plus,
  Route,
  ShieldCheck,
  TrainFront,
  UserRound,
  X,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import rapitImage from "@/image/rapit_outlineimg01.jpg";

const AccessibleMap = dynamic(() => import("./AccessibleMap"), {
  ssr: false,
  loading: () => <div className="map-loading">OpenStreetMapを読み込んでいます…</div>,
});

type RouteMode = "accessible" | "fast";
type TransportMode = "bus" | "nankai" | "jr";
type Panel = "route" | "airport" | "train" | null;

const tx = (english: boolean, ja: string, en: string) => english ? en : ja;

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button type="button" className={`toggle ${checked ? "on" : ""}`} onClick={onChange} aria-pressed={checked} aria-label={label}>
      <span />
    </button>
  );
}

export default function Home() {
  const [mode, setMode] = useState<RouteMode>("accessible");
  const [transport, setTransport] = useState<TransportMode>("nankai");
  const [avoidSlope, setAvoidSlope] = useState(true);
  const [avoidStairs, setAvoidStairs] = useState(true);
  const [showRests, setShowRests] = useState(true);
  const [panel, setPanel] = useState<Panel>("route");
  const [lang, setLang] = useState("日本語");

  const accessible = mode === "accessible";
  const english = lang === "English";
  const routeInfo = {
    bus: { timeJa: "2時間20分", timeEn: "2 hr 20 min", fare: "¥2,800", walkJa: "約10分", walkEn: "about 10 min", transfersJa: "乗換1回", transfersEn: "1 transfer" },
    nankai: { timeJa: "2時間18分", timeEn: "2 hr 18 min", fare: "¥1,960", walkJa: "約12分", walkEn: "about 12 min", transfersJa: "乗換3回", transfersEn: "3 transfers" },
    jr: { timeJa: "1時間55分", timeEn: "1 hr 55 min", fare: "¥3,640", walkJa: "約10分", walkEn: "about 10 min", transfersJa: "乗換1回", transfersEn: "1 transfer" },
  }[transport];

  const changeLanguage = (nextLanguage: string) => {
    setLang(nextLanguage);
    document.documentElement.lang = nextLanguage === "English" ? "en" : "ja";
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><Navigation size={21} fill="currentColor" /></div>
          <div><strong>{english ? "Tabi Assist" : "たびアシスト"}</strong><small>{tx(english, "みんなにやさしい京都案内", "Accessible Kyoto for everyone")}</small></div>
        </div>
        <div className="header-actions">
          <label className="language" aria-label={tx(english, "言語を選択", "Select language")}>
            <Globe2 size={18} />
            <select value={lang} onChange={(event) => changeLanguage(event.target.value)}>
              <option value="日本語">日本語</option>
              <option value="English">English</option>
            </select>
            <ChevronDown size={14} />
          </label>
          <button className="user" aria-label={tx(english, "ユーザーメニュー", "User menu")}><UserRound size={19} /></button>
        </div>
      </header>

      <section className="route-summary">
        <button className="back" aria-label={tx(english, "戻る", "Go back")}><ArrowLeft size={20} /></button>
        <div className="route-place"><span className="place-dot start" /><div><small>{tx(english, "出発地", "From")}</small><strong>{tx(english, "関西国際空港", "Kansai International Airport")}</strong></div></div>
        <div className="route-line"><span /><ArrowRight size={17} /></div>
        <div className="route-place"><MapPin size={20} className="end-pin" fill="currentColor" /><div><small>{tx(english, "目的地", "To")}</small><strong>{tx(english, "清水寺", "Kiyomizu-dera Temple")}</strong></div></div>
        <div className="summary-spacer" />
        <div className="summary-stat"><small>{tx(english, "所要時間", "Travel time")}</small><strong>{english ? routeInfo.timeEn : routeInfo.timeJa}</strong></div>
        <div className="summary-stat"><small>{tx(english, "運賃目安", "Estimated fare")}</small><strong>{routeInfo.fare}</strong></div>
      </section>

      <div className="workspace">
        <aside className="sidebar">
          <div className="side-scroll">
            <div className="section-heading"><div><span>{tx(english, "おすすめルート", "RECOMMENDED ROUTE")}</span><h2>{tx(english, "移動しやすさで選ぶ", "Choose by accessibility")}</h2></div><span className="recommended">{tx(english, "おすすめ", "Best")}</span></div>

            <div className="mode-tabs">
              <button className={accessible ? "active" : ""} aria-pressed={accessible} onClick={() => setMode("accessible")}><Accessibility size={18} />{tx(english, "やさしい", "Accessible")}</button>
              <button className={!accessible ? "active" : ""} aria-pressed={!accessible} onClick={() => setMode("fast")}><Route size={18} />{tx(english, "最速", "Fastest")}</button>
            </div>

            <div className="transport-label">{tx(english, "関空からの移動方法", "Travel from Kansai Airport")}</div>
            <div className="transport-tabs">
              <button className={transport === "bus" ? "active bus" : ""} aria-pressed={transport === "bus"} onClick={() => setTransport("bus")}><BusFront size={16} />{tx(english, "バス", "Bus")}</button>
              <button className={transport === "nankai" ? "active nankai" : ""} aria-pressed={transport === "nankai"} onClick={() => setTransport("nankai")}><TrainFront size={16} />{tx(english, "南海", "Nankai")}</button>
              <button className={transport === "jr" ? "active jr" : ""} aria-pressed={transport === "jr"} onClick={() => setTransport("jr")}><span className="jr-mark">JR</span>JR</button>
            </div>

            <div className="route-card">
              <div className="card-top">
                <div><span className="good-badge"><ShieldCheck size={14} />{tx(english, "段差を抑えたルート", "Step-free friendly route")}</span><h3>{english ? routeInfo.timeEn : routeInfo.timeJa}</h3><p>{english ? `Walk ${routeInfo.walkEn} · ${routeInfo.transfersEn}` : `徒歩 ${routeInfo.walkJa} ・ ${routeInfo.transfersJa}`}</p></div>
                <strong>{routeInfo.fare}</strong>
              </div>
              <div className="route-icons">
                {transport === "bus" ? <><BusFront size={18} /><span className="dash" /><BusFront size={18} /><span className="dash" /><Accessibility size={18} /></> : transport === "jr" ? <><TrainFront size={18} /><span className="dash" /><BusFront size={18} /><span className="dash" /><Accessibility size={18} /></> : <><TrainFront size={18} /><span className="dash" /><TrainFront size={18} /><span className="dash" /><TrainFront size={18} /><span className="dash" /><BusFront size={18} /></>}
              </div>
              <div className="route-benefits">
                <span><Check size={14} />{tx(english, "階段なし", "No stairs")}</span><span><Check size={14} />{tx(english, "急な坂を回避", "Avoids steep slopes")}</span><span><Check size={14} />{transport === "jr" ? tx(english, "京都駅まで直通", "Direct to Kyoto Station") : tx(english, "特急券不要", "No express ticket")}</span>
              </div>
              <button className="detail-link" onClick={() => setPanel("route")}><Info size={15} />{tx(english, "ルートの詳細を見る", "View route details")}<ArrowRight size={15} /></button>
            </div>

            <div className="settings-title"><h3>{tx(english, "ルート設定", "Route options")}</h3><small>{tx(english, "あなたに合わせて調整できます", "Adjust the route to your needs")}</small></div>
            <div className="setting-list">
              <div className="setting"><span className="setting-icon slope"><span>↗</span></span><div><strong>{tx(english, "急な坂を避ける", "Avoid steep slopes")}</strong><small>{tx(english, "勾配5%以上をできるだけ回避", "Avoid gradients of 5% or more")}</small></div><Toggle checked={avoidSlope} onChange={() => setAvoidSlope(!avoidSlope)} label={tx(english, "急な坂を避ける", "Avoid steep slopes")} /></div>
              <div className="setting"><span className="setting-icon stairs">▥</span><div><strong>{tx(english, "階段を避ける", "Avoid stairs")}</strong><small>{tx(english, "エレベーター・スロープを優先", "Prioritize elevators and ramps")}</small></div><Toggle checked={avoidStairs} onChange={() => setAvoidStairs(!avoidStairs)} label={tx(english, "階段を避ける", "Avoid stairs")} /></div>
              <div className="setting"><span className="setting-icon rest"><Coffee size={17} /></span><div><strong>{tx(english, "休憩スポットを表示", "Show rest stops")}</strong><small>{tx(english, "カフェ・コンビニ・トイレ", "Cafés, stores and restrooms")}</small></div><Toggle checked={showRests} onChange={() => setShowRests(!showRests)} label={tx(english, "休憩スポットを表示", "Show rest stops")} /></div>
            </div>

            <button type="button" className="notice airport" onClick={() => setPanel("airport")}>
              <div className="notice-icon"><CircleAlert size={19} /></div><div><strong>{tx(english, "空港での注意", "Airport information")}</strong><p>{tx(english, "PeachなどLCCをご利用の方へ", "For Peach and other LCC passengers")}</p></div><ArrowRight size={17} />
            </button>
            <button type="button" className="notice train" onClick={() => setPanel("train")}>
              <div className="notice-icon"><TrainFront size={19} /></div><div><strong>{tx(english, "電車の乗り方ガイド", "How to ride the train")}</strong><p>{tx(english, "きっぷ・改札・乗換をやさしく説明", "Tickets, gates and transfers explained")}</p></div><ArrowRight size={17} />
            </button>
          </div>
          <button className="start-guide"><Navigation size={19} fill="currentColor" />{tx(english, "このルートで案内を開始", "Start navigation")}</button>
        </aside>

        <section className="map-area">
          <div className="map-canvas">
            <AccessibleMap english={english} showRests={showRests} safeRoute={avoidSlope && avoidStairs} />
            <a className="osm-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>

            <div className="map-legend">
              <strong>{tx(english, "ルートの状態", "Route key")}</strong><span><i className="legend-line safe" />{tx(english, "段差・急坂を回避", "Avoids steps and steep slopes")}</span><span><i className="legend-line normal" />{tx(english, "公共交通", "Public transport")}</span>
            </div>
            <div className="map-badge"><Accessibility size={17} />{tx(english, "バリアフリー情報を表示中", "Accessibility information on")}</div>
          </div>

          {panel && (
            <div className="info-drawer">
              <button className="drawer-close" onClick={() => setPanel(null)} aria-label={tx(english, "詳細を閉じる", "Close details")}><X size={19} /></button>
              {panel === "route" && <RoutePanel english={english} transport={transport} />}
              {panel === "airport" && <AirportPanel english={english} />}
              {panel === "train" && <TrainPanel english={english} transport={transport} />}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function RoutePanel({ english, transport }: { english: boolean; transport: TransportMode }) {
  const routeSteps = {
    bus: [
      { icon: BusFront, color: "orange", jaTitle: "空港リムジンバス", enTitle: "Airport Limousine Bus", jaSubtitle: "関西空港 → 京都駅八条口", enSubtitle: "Kansai Airport → Kyoto Station Hachijo Exit", jaTime: "約90分", enTime: "About 90 min", jaNote: "乗換なし・事前に車椅子対応を確認", enNote: "Direct · Ask about wheelchair support in advance" },
      { icon: Accessibility, color: "blue", jaTitle: "京都駅で乗換", enTitle: "Transfer at Kyoto Station", jaSubtitle: "八条口 → 中央口バス乗り場", enSubtitle: "Hachijo Exit → Central bus terminal", jaTime: "約12分", enTime: "About 12 min", jaNote: "エレベーターを利用", enNote: "Use the elevators" },
      { icon: BusFront, color: "green", jaTitle: "京都市バス 206系統", enTitle: "Kyoto City Bus Route 206", jaSubtitle: "京都駅前 → 五条坂", enSubtitle: "Kyoto Station → Gojozaka", jaTime: "約18分", enTime: "About 18 min", jaNote: "スロープ付き車両を確認", enNote: "Check for a ramp-equipped bus" },
      { icon: Accessibility, color: "purple", jaTitle: "五条坂を移動", enTitle: "Continue along Gojozaka", jaSubtitle: "五条坂バス停 → 清水寺", enSubtitle: "Gojozaka bus stop → Kiyomizu-dera", jaTime: "約10分", enTime: "About 10 min", jaNote: "茶わん坂を避ける", enNote: "Avoid the steeper Chawanzaka route" },
    ],
    nankai: [
      { icon: TrainFront, color: "purple", jaTitle: "南海空港線（空港急行）", enTitle: "Nankai Airport Line (Airport Express)", jaSubtitle: "関西空港 → 天下茶屋", enSubtitle: "Kansai Airport → Tengachaya", jaTime: "43分", enTime: "43 min", jaNote: "乗換なし・特急券不要", enNote: "Direct · No express ticket" },
      { icon: TrainFront, color: "blue", jaTitle: "Osaka Metro 堺筋線", enTitle: "Osaka Metro Sakaisuji Line", jaSubtitle: "天下茶屋 → 北浜", enSubtitle: "Tengachaya → Kitahama", jaTime: "11分", enTime: "11 min", jaNote: "エレベーターで乗換", enNote: "Transfer by elevator" },
      { icon: TrainFront, color: "green", jaTitle: "京阪本線（準急）", enTitle: "Keihan Main Line (Semi-express)", jaSubtitle: "北浜 → 清水五条", enSubtitle: "Kitahama → Kiyomizu-gojo", jaTime: "44分", enTime: "44 min", jaNote: "駅員へ降車駅を伝える", enNote: "Tell staff your destination" },
      { icon: BusFront, color: "orange", jaTitle: "京都市バス 80系統", enTitle: "Kyoto City Bus Route 80", jaSubtitle: "五条京阪前 → 五条坂", enSubtitle: "Gojo Keihan-mae → Gojozaka", jaTime: "9分", enTime: "9 min", jaNote: "スロープ付き車両", enNote: "Ramp-equipped bus" },
    ],
    jr: [
      { icon: TrainFront, color: "blue", jaTitle: "JR特急 はるか", enTitle: "JR Haruka Limited Express", jaSubtitle: "関西空港 → 京都駅", enSubtitle: "Kansai Airport → Kyoto Station", jaTime: "約80分", enTime: "About 80 min", jaNote: "直通・特急券が必要", enNote: "Direct · Limited-express ticket required" },
      { icon: Accessibility, color: "purple", jaTitle: "京都駅で乗換", enTitle: "Transfer at Kyoto Station", jaSubtitle: "JR改札 → 中央口バス乗り場", enSubtitle: "JR gates → Central bus terminal", jaTime: "約10分", enTime: "About 10 min", jaNote: "エレベーターを利用", enNote: "Use the elevators" },
      { icon: BusFront, color: "green", jaTitle: "京都市バス 206系統", enTitle: "Kyoto City Bus Route 206", jaSubtitle: "京都駅前 → 五条坂", enSubtitle: "Kyoto Station → Gojozaka", jaTime: "約18分", enTime: "About 18 min", jaNote: "スロープ付き車両", enNote: "Ramp-equipped bus" },
      { icon: Accessibility, color: "orange", jaTitle: "五条坂を移動", enTitle: "Continue along Gojozaka", jaSubtitle: "五条坂バス停 → 清水寺", enSubtitle: "Gojozaka bus stop → Kiyomizu-dera", jaTime: "約10分", enTime: "About 10 min", jaNote: "比較的ゆるやかな道", enNote: "Use the gentler approach" },
    ],
  }[transport];

  const descriptions = {
    bus: tx(english, "京都駅まで乗換なしで移動できます。車椅子で乗車する場合は、バス会社へ事前確認がおすすめです。", "Travel directly to Kyoto Station. Contact the bus operator in advance to confirm wheelchair boarding support."),
    nankai: tx(english, "有料特急を使わず、エレベーターとスロープのある経路を選んでいます。", "This route avoids limited express trains and prioritizes elevators and ramps."),
    jr: tx(english, "特急はるかで京都駅まで乗換なしです。特急券の購入と車椅子スペースの確認が必要です。", "The Haruka runs directly to Kyoto Station. You need a limited-express ticket and should confirm wheelchair space."),
  }[transport];

  return (
    <div className="drawer-content">
      <span className="eyebrow">ROUTE DETAILS</span>
      <h2>{tx(english, "移動の流れ", "Your journey")}</h2>
      <p className="lead">{descriptions}</p>
      <div className="timeline">
        {routeSteps.map((step, i) => {
          const Icon = step.icon;
          return <div className="timeline-step" key={step.jaTitle}>
            <span className={`timeline-icon ${step.color}`}><Icon size={18} /></span>
            <div><strong>{english ? step.enTitle : step.jaTitle}</strong><p>{english ? step.enSubtitle : step.jaSubtitle}</p><small>{english ? step.enNote : step.jaNote}</small></div>
            <b>{english ? step.enTime : step.jaTime}</b>{i < routeSteps.length - 1 && <i />}
          </div>;
        })}
      </div>
      <div className="arrival-note"><Accessibility size={20} /><div><strong>{tx(english, "五条坂バス停から清水寺へ", "From Gojozaka bus stop to Kiyomizu-dera")}</strong><p>{tx(english, "茶わん坂ではなく、比較的ゆるやかな五条坂を進みます。入口までは約8分です。", "Take the gentler Gojozaka route rather than Chawanzaka. The accessible entrance is about 8 minutes away.")}</p></div></div>
      <div className="prototype-note"><Info size={16} />{tx(english, "所要時間・運賃は授業用の目安です。利用当日は各交通機関の最新案内をご確認ください。", "Times and fares are estimates for this class prototype. Check the latest operator information on the day of travel.")}</div>
    </div>
  );
}

function AirportPanel({ english }: { english: boolean }) {
  return (
    <div className="drawer-content">
      <span className="eyebrow orange">AIRPORT GUIDE</span>
      <h2>{tx(english, "LCCを使う方へ", "For low-cost carrier passengers")}</h2>
      <p className="lead">{tx(english, "Peachは関西空港の第2ターミナルを利用します。第1ターミナルから離れているため、時間に余裕を持ちましょう。", "Peach uses Terminal 2 at Kansai Airport. It is separate from Terminal 1, so allow extra time for the transfer.")}</p>
      <div className="guide-visual airport-visual"><span>{tx(english, "第1ターミナル", "Terminal 1")}</span><i><BusFront size={23} /><b>{tx(english, "無料連絡バス", "Free shuttle bus")}<br/>{tx(english, "約7〜9分", "About 7–9 min")}</b></i><span>{tx(english, "第2ターミナル", "Terminal 2")}</span></div>
      <ul className="check-list">
        <li><Check size={16} /><span><strong>{tx(english, "搭乗時にタラップの場合があります", "Your flight may board using stairs")}</strong>{tx(english, "車椅子サポートが必要な場合は、航空会社へ事前に連絡してください。", "Contact the airline in advance if you need wheelchair or boarding assistance.")}</span></li>
        <li><Check size={16} /><span><strong>{tx(english, "手荷物ルールを先に確認", "Check the baggage rules first")}</strong>{tx(english, "LCCは大きさや重さの制限が細かく、追加料金がかかる場合があります。", "LCCs have detailed size and weight limits, and extra fees may apply.")}</span></li>
        <li><Check size={16} /><span><strong>{tx(english, "移動時間を30分多めに", "Allow 30 extra minutes")}</strong>{tx(english, "第2ターミナルは鉄道駅から連絡バスでの移動が必要です。", "Terminal 2 requires a shuttle-bus transfer from the railway station.")}</span></li>
      </ul>
      <div className="prototype-note"><Info size={16} />{tx(english, "運航状況やサポート内容は、当日に航空会社の案内をご確認ください。", "Check the airline's latest service and accessibility information on the day of travel.")}</div>
    </div>
  );
}

function TrainPanel({ english, transport }: { english: boolean; transport: TransportMode }) {
  const [showPhrases, setShowPhrases] = useState(false);
  return (
    <div className="drawer-content">
      <span className="eyebrow blue">TRAIN GUIDE</span>
      <h2>{tx(english, "日本の電車の乗り方", "How to ride trains in Japan")}</h2>
      <p className="lead">{transport === "jr" ? tx(english, "JR特急はるかは、乗車券に加えて特急券が必要です。駅の券売機または窓口で購入できます。", "The JR Haruka requires a limited-express ticket in addition to the base fare. Buy it at a ticket machine or staffed counter.") : tx(english, "南海空港急行などの普通列車は、交通系ICカードで乗れます。ラピートを選ぶ場合は別に特急券が必要です。", "Regular trains such as the Nankai Airport Express accept transit IC cards. Rapi:t requires an additional limited-express ticket.")}</p>
      <div className="train-steps">
        <div><b>1</b><span><strong>{tx(english, "ICカードを用意", "Get an IC card")}</strong><small>{tx(english, "ICOCA・Suicaなどをチャージ", "Add credit to ICOCA or Suica")}</small></span></div><ArrowRight size={17} />
        <div><b>2</b><span><strong>{tx(english, "改札にタッチ", "Tap at the gate")}</strong><small>{tx(english, "入る時と出る時に1回ずつ", "Tap once when entering and leaving")}</small></span></div><ArrowRight size={17} />
        <div><b>3</b><span><strong>{tx(english, "表示を確認", "Check the signs")}</strong><small>{tx(english, "路線色・駅番号で探す", "Use line colors and station numbers")}</small></span></div>
      </div>
      <div className="limited-express">
        <div className="limited-title"><CircleAlert size={20} /><div><strong>{tx(english, "「ラピート」は別料金です", "Rapi:t costs extra")}</strong><small>Rapi:t Limited Express</small></div></div>
        <figure className="rapit-photo">
          <Image src={rapitImage} alt={tx(english, "南海電鉄の特急ラピート", "Nankai Rapi:t limited express train")} sizes="(max-width: 680px) 82vw, 340px" />
          <figcaption>{tx(english, "南海電鉄 特急ラピート", "Nankai Rapi:t Limited Express")}</figcaption>
        </figure>
        <p>{tx(english, "乗車券に加えて特急券が必要です。時間は少し短くなりますが、購入手続きが増えます。「南海」ルートでは、わかりやすい空港急行をおすすめします。", "Rapi:t requires a limited-express ticket in addition to the regular fare. It is slightly faster but adds another purchase step, so the Nankai route recommends the simpler Airport Express.")}</p>
        <div className="ticket-compare"><span><Check size={16} />{tx(english, "空港急行：ICカードだけ", "Airport Express: IC card only")}</span><span><Plus size={16} />{tx(english, "ラピート：ICカード＋特急券", "Rapi:t: IC card + express ticket")}</span></div>
      </div>
      <button className="phrase-button" onClick={() => setShowPhrases(!showPhrases)} aria-expanded={showPhrases}><Languages size={18} />{showPhrases ? tx(english, "フレーズを閉じる", "Hide helpful phrases") : tx(english, "駅員に見せるフレーズを見る", "Show helpful phrases to station staff")}</button>
      {showPhrases && (
        <div className="phrase-sheet">
          <div className="phrase-heading"><Languages size={18} /><div><strong>{tx(english, "この画面を駅員に見せてください", "Show this screen to station staff")}</strong><small>{tx(english, "必要なフレーズを指で示せます", "Point to the phrase you need")}</small></div></div>
          <div className="phrase-item"><span>1</span><div><strong>車椅子を利用しています。エレベーターのあるルートを教えてください。</strong><p>I use a wheelchair. Could you show me a route with elevators?</p><small>Kuruma-isu o riyō shiteimasu. Erebētā no aru rūto o oshiete kudasai.</small></div></div>
          <div className="phrase-item"><span>2</span><div><strong>この電車は清水五条駅に止まりますか？</strong><p>Does this train stop at Kiyomizu-gojo Station?</p><small>Kono densha wa Kiyomizu-gojo-eki ni tomarimasu ka?</small></div></div>
          <div className="phrase-item"><span>3</span><div><strong>乗り換えを手伝っていただけますか？</strong><p>Could you help me with the transfer?</p><small>Norikae o tetsudatte itadakemasu ka?</small></div></div>
          <div className="phrase-item"><span>4</span><div><strong>車椅子スペースを予約したいです。</strong><p>I would like to reserve a wheelchair space.</p><small>Kuruma-isu supēsu o yoyaku shitai desu.</small></div></div>
        </div>
      )}
    </div>
  );
}
