import { useEffect, useRef, useState } from 'react'
import { welshChecklist, welshDebrief, welshIntro, welshMissions, welshOptions, welshRules } from './welsh'

type Language = 'en' | 'cy'
type Translate = (english: string, welsh: string) => string
type Missions = ReadonlyArray<readonly [string, string, string, string]>

const glyphs = {
  logo: 'M3 20h18M5 20V9l4-3v14m6 0V6l4 3v11M9 6l3-3 3 3m-3 3v2m0 3v2',
  arrow: 'M4 12h15m-6-6 6 6-6 6', chevrons: 'm5 6 6 6-6 6m7-12 6 6-6 6',
  back: 'M20 12H5m6-6-6 6 6 6',
  pin: 'M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0ZM12 10h.01',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z', win: 'M8 21h8m-4-4v4M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4',
  play: 'm9 5 12 7-12 7z', film: 'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-10 2 2 4-4',
  lock: 'M6 11h12a1 1 0 0 1 1 1v8H5v-8a1 1 0 0 1 1-1Zm2 0V7a4 4 0 1 1 8 0v4',
  check: 'm5 12 4 4L19 6', spark: 'M12 2c0 7 3 10 10 10-7 0-10 3-10 10 0-7-3-10-10-10 7 0 10-3 10-10Z',
  message: 'M4 4h16v12H9l-5 4V4Zm4 5h8m-8 3h5', share: 'M12 15V3m-4 4 4-4 4 4M5 12v8h14v-8',
  reset: 'M3 12a9 9 0 1 1 2.5 6.2M3 5v7h7', grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  college: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v6',
  street: 'M12 3v18M8 21h8M5 5h12l3 3-3 3H5zm14 8H7l-3 3 3 2h12',
  school: 'M3 21h18M5 21V9l7-5 7 5v12m-9 0v-5h4v5m-2-11v2m0-8V2',
  shop: 'M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 3 4 3 4.5 0 .5 3 4 3 4.5 0 .5 3 4 3 4.5 0 .5 3 4.5 3 4.5 0M9 20v-5h6v5',
  flats: 'M3 21h18M5 21V3h9v18m0-13h5v13M8 7h3m-3 4h3m-3 4h3m5-3h1m-1 4h1',
}

function Icon({ name, size = 20 }: { name: keyof typeof glyphs; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={glyphs[name]} /></svg>
}

const options = [
  { id: 'a', icon: 'message', title: 'Jump into the comments', detail: 'Set the record straight.', duration: '0:21', cost: 60, summary: 'Sam tries to explain what they meant, but most people twist the replies. After hours of arguing, Sam feels stressed and exhausted.', reality: 'Standing up for yourself matters, but sometimes there are people who just want to fight. Constantly replying to negative things can make you feel drained, and won’t necessarily fix the problem.', reflections: ['When is it actually worth responding to criticism online?', 'How can you tell the difference between having a debate or being harassed?', 'At what point does responding make the situation worse?'], checklist: [false, false, false] },
  { id: 'b', icon: 'shield', title: 'Screenshot, report, and go private', detail: 'Save proof and protect your account.', duration: '0:24', cost: 0, summary: 'Sam saves screenshots, reports the posts, blocks the accounts and switches the profile to private. Sam also tells someone they trust and starts to feel back in control.', reality: "Reporting tools aren't perfect, but saving screenshots gives you clear proof if teachers or adults need to step in to help. Making your profile private stops the spread of your personal details while keeping you safe.", reflections: ['Why is it important for you to save evidence before you report to someone?', 'How do platform reporting tools help keep online spaces safe?', 'What can reporting tools not do?'], checklist: [true, true, true] },
  { id: 'c', icon: 'share', title: 'Expose them on your story', detail: 'Share screenshots of the comments.', duration: '0:18', cost: 40, summary: 'Sam posts screenshots. Friends rush in to defend them, but that fuels the argument and keeps Sam’s personal details circulating.', reality: "Calling people out publicly feels fair when you've been bullied online, but it often leads to revenge and drama. It keeps your private details circulating online instead of fixing the issue.", reflections: ['Is it ever ok for you to expose someone online?', 'What’s the difference between revenge and making someone take responsibility?', 'When can trying to stop harassment end up causing more harm?'], checklist: [true, false, false] },
] as const

const missions: Missions = [
  ['Sam', 'Online Harassment', 'Llanhafren College', 'Digital Guardian'],
  ['Twm', 'Police Stop & Search', 'Llanhafren High Street', 'Rights Defender'],
  ['Morgan', 'School Discipline', 'Ysgol Llanhafren', 'Fair Rules Supporter'],
  ['Jamal', 'Workplace Exploitation', 'Llanhafren Retail Park', 'Workplace Champion'],
  ['Amira', 'Access to Housing', 'Llanhafren Residential Flats', 'Community Protector'],
]
const checklist = ['Proof Saved (Screenshots taken)', 'Reported Through Platform Tools', 'Privacy Protected (Data & profile secured)']
const rules = [
  { icon: 'bolt', color: 'bg-sun', title: 'Starting Score', copy: 'You start with 100 points.' },
  { icon: 'win', color: 'bg-mint', title: 'The Goal', copy: 'Clear all 5 missions to collect 5 Achievement Badges.' },
  { icon: 'shield', color: 'bg-[#ffd7e5]', title: 'Beware', copy: 'Wrong choices lose points. Points carry over between missions. If you reach 0 points it’s game over and you have to restart.' },
] as const

const panel = 'rounded-2xl border-2 border-line bg-white'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-ink bg-accent px-5 py-2 text-sm font-extrabold text-white shadow-[0_4px_0_var(--color-ink)] transition hover:bg-accent-deep active:translate-y-0.5 active:shadow-none'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-accent bg-white px-4 py-2 text-sm font-extrabold text-ink hover:bg-wash'
const eyebrow = 'text-sm font-extrabold tracking-[.12em] uppercase'
const intro = 'You’re Sam. A post about a local issue has turned nasty, and someone’s shared where you go to college. Your phone won’t stop buzzing.'
const accents = ['bg-[#ffd7e5]', 'bg-mint', 'bg-sam-lavender']
type Stage = 'intro' | 'choice' | 'outcome' | 'feedback' | 'reflection' | 'debrief'

const landmarks = [
  { x: 24, y: 25, icon: 'college', accent: 'var(--color-sam-lavender)', district: '#805eae', area: 'M8 9h253l-23 53 61 88-59 29-65-52-79 58H8Z' },
  { x: 50, y: 51, icon: 'street', accent: '#ffb5d5', district: '#af4d9b', area: 'M220 189l63-53 109-33 89 59 25 89-129 46-85-36-64-17Z' },
  { x: 24, y: 77, icon: 'school', accent: '#99f4cd', district: '#258978', area: 'M8 235h64l76 33 63-30 70 28 22 56-57 60H8Z' },
  { x: 76, y: 25, icon: 'shop', accent: '#ffc58a', district: '#ad5b65', area: 'M470 8h242v158h-83l-88-57-58 25-24-52Z' },
  { x: 76, y: 77, icon: 'flats', accent: '#c5d6ff', district: '#555ad2', area: 'M492 280l91-51 51-49h78v202H482l-20-55Z' },
] as const

const badgeIcons = ['shield', 'win', 'school', 'shop', 'flats'] as const

function LanguageScreen({ onChoose }: { onChoose: (language: Language) => void }) {
  const languages = [
    { code: 'cy', short: 'CY', name: 'Cymraeg', action: 'Chwarae yn Gymraeg', color: 'bg-sun' },
    { code: 'en', short: 'EN', name: 'English', action: 'Play in English', color: 'bg-wash' },
  ] as const
  return (
    <main className="mx-auto grid min-h-screen max-w-3xl place-items-center px-4 py-8 sm:px-8">
      <section aria-labelledby="language-title" className="w-full overflow-hidden rounded-[26px] border-[3px] border-ink bg-white shadow-[0_8px_0_var(--color-trim)]">
        <div className="grid justify-items-center gap-2 border-b-4 border-[#7196ff] bg-accent p-6 text-center text-white sm:p-9">
          <span className="mb-2 grid size-16 place-items-center rounded-[20px] border-2 border-ink bg-sun text-ink shadow-[0_4px_0_#a98429]"><Icon name="logo" size={37} /></span>
          <p className="text-sm font-extrabold tracking-[.16em] text-wash uppercase">Llanhafren</p>
          <p className="font-display text-[clamp(1.75rem,5.5vw,3rem)] leading-tight font-extrabold tracking-tight">
            <span lang="cy" className="block">Hawliau Dynol a Dinasyddiaeth</span>
            <span lang="en" className="mt-1 block text-wash">Human Rights &amp; Citizenship</span>
          </p>
        </div>
        <div className="p-5 sm:p-8">
          <h1 id="language-title" className="mb-5 text-center font-display text-2xl leading-tight font-extrabold sm:text-3xl">
            <span lang="cy" className="block">Dewisa dy iaith</span>
            <span lang="en" className="mt-1 block text-accent">Choose your language</span>
          </h1>
          <div className="grid gap-4 sm:grid-cols-2">
            {languages.map(({ code, short, name, action, color }) => (
              <button key={code} type="button" lang={code} onClick={() => onChoose(code)} className={`${color} group flex min-h-24 items-center gap-3 rounded-2xl border-2 border-ink p-4 text-left shadow-[0_4px_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:border-accent active:translate-y-0.5 active:shadow-none`}>
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent font-mono text-sm font-bold text-white">{short}</span>
                <span className="min-w-0 flex-1"><span className="block font-display text-2xl leading-tight font-extrabold">{name}</span><span className="block text-sm font-semibold">{action}</span></span>
                <Icon name="arrow" size={19} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function BadgeTile({ icon, color, compact = false }: { icon: keyof typeof glyphs; color: string; compact?: boolean }) {
  return (
    <span style={{ backgroundColor: color }} className={`grid shrink-0 place-items-center border-2 border-ink text-ink shadow-[0_3px_0_var(--color-ink)] ${compact ? 'size-7 rounded-[8px] sm:size-10 sm:rounded-[12px]' : 'size-12 rounded-[14px]'}`}>
      <Icon name={icon} size={compact ? 19 : 24} />
    </span>
  )
}

function BadgeCollection({ earned, t, missions }: { earned: boolean; t: Translate; missions: Missions }) {
  return (
    <section aria-labelledby="badge-collection-title" className="mt-6 rounded-[22px] border-[3px] border-ink bg-white p-4 shadow-[0_6px_0_var(--color-trim)] sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="badge-collection-title" className="flex items-center gap-2 font-display text-2xl font-extrabold"><span className="text-accent"><Icon name="win" size={23} /></span> {t('Badge collection', 'Casgliad bathodynnau')}</h2>
          <p className="mt-1 text-sm text-muted">{t('Make the best choice in each mission to earn its badge.', 'Gwna’r dewis gorau ym mhob cenhadaeth i ennill y bathodyn.')}</p>
        </div>
        <span className="rounded-lg bg-mint px-3 py-2 text-sm font-extrabold">{earned ? 1 : 0} {t('of 5 collected', 'o 5 wedi’u casglu')}</span>
      </div>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {missions.map(([person, , , badge], i) => {
          const unlocked = i === 0 && earned
          return (
            <li key={badge} className={`flex flex-col items-center rounded-xl border-2 p-3 text-center ${unlocked ? 'border-sam-plum bg-sam-paper shadow-[0_3px_0_var(--color-sam-plum)]' : 'border-line bg-paper'}`}>
              <BadgeTile icon={badgeIcons[i]} color={landmarks[i].accent} />
              <span className="mt-2.5 text-sm font-extrabold">{badge}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm text-muted"><Icon name={unlocked ? 'check' : 'lock'} size={14} />{unlocked ? t('Earned', 'Wedi’i ennill') : i === 0 ? t(`Earn with ${person}`, `Ennill gyda ${person}`) : t('Mission locked', 'Cenhadaeth dan glo')}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function BadgeReward({ newlyEarned = false, debrief = false, t, name }: { newlyEarned?: boolean; debrief?: boolean; t: Translate; name: string }) {
  return (
    <section className={`relative isolate grid items-center gap-4 overflow-hidden rounded-[24px] border-[3px] border-sam-plum bg-sam-lavender p-5 text-sam-plum shadow-[0_5px_0_var(--color-sam-plum)] sm:grid-cols-[auto_1fr] ${debrief ? 'sm:px-6 sm:py-4' : 'sm:p-7'}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(135deg,transparent_0px,transparent_14px,#eee6fa_14px,#eee6fa_16px)]" />
      <span className={`relative grid place-items-center rounded-[24px] border-[3px] border-sam-plum bg-sam-plum text-sam-lavender shadow-[0_4px_0_#8b73b3] ${debrief ? 'size-15' : 'size-20 sm:size-24'}`}>
        <Icon name="shield" size={debrief ? 32 : 48} />
        {!debrief && <span className="absolute -top-2 -right-2 grid size-8 place-items-center rounded-full border-2 border-ink bg-mint text-ink"><Icon name="spark" size={18} /></span>}
      </span>
      <div>
        <p className={eyebrow}>{newlyEarned ? t('New badge unlocked', 'Bathodyn newydd wedi’i ddatgloi') : t('Badge earned', 'Bathodyn wedi’i ennill')} · 1 {t('of 5 collected', 'o 5 wedi’u casglu')}</p>
        <h2 className={`mt-1 font-display leading-tight font-extrabold tracking-tight ${debrief ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>{name}</h2>
        <p className="mt-1 text-sm font-semibold sm:text-base">{t('You helped Sam save evidence, report the harassment, and protect their privacy.', 'Fe wnest ti helpu Sam i gadw tystiolaeth, rhoi gwybod am yr aflonyddu a diogelu preifatrwydd.')}</p>
      </div>
    </section>
  )
}

const rooftops = [
  [49, 25, 32, 18], [88, 25, 55, 18], [49, 50, 53, 22], [110, 50, 34, 22], [186, 18, 63, 18],
  [190, 46, 35, 37], [233, 104, 48, 29], [22, 146, 45, 17], [21, 171, 38, 31], [143, 151, 37, 18],
  [127, 180, 26, 31], [161, 188, 52, 20], [191, 214, 61, 12], [290, 151, 40, 29], [347, 135, 40, 28],
  [27, 263, 37, 23], [63, 331, 34, 25], [106, 335, 36, 27], [182, 322, 30, 25], [214, 342, 31, 19],
  [316, 228, 62, 18], [301, 254, 34, 49], [347, 261, 38, 23], [361, 295, 28, 27], [324, 349, 66, 22],
  [480, 20, 29, 28], [479, 56, 42, 14], [569, 25, 41, 22], [616, 25, 41, 22], [569, 54, 88, 21],
  [573, 132, 47, 23], [632, 133, 49, 19], [643, 183, 41, 27], [637, 217, 43, 17], [656, 255, 35, 26],
  [494, 313, 29, 23], [476, 343, 41, 28], [566, 316, 62, 18], [566, 342, 31, 30], [605, 342, 36, 30],
] as const

function TownMap({ active, earned, onSelect, t, missions }: { active: number; earned: boolean; onSelect: (index: number) => void; t: Translate; missions: Missions }) {
  const roads = 'M0 106h169l120 93h143l105-97h183M0 307h163l126-108m143 0 111 98h177M173 0v105L98 173v82l65 52v83M550 0l-13 102 82 72v53l-76 70v93M312 0l-68 73m76 251-63 66M32 0v106m13 201v83M679 0v102m-13 195v93'
  const river = 'M445-24c-42 64-34 100 6 146s38 80-6 126-52 83-10 157'
  const routes = ['M173 98v8l116 93h71', 'M289 199h143', 'M173 300l116-101h71', 'M547 98l-115 101h-72', 'M547 300L432 199h-72']
  const selectedLandmark = landmarks[active]
  return (
    <div role="group" aria-label={t('Llanhafren mission locations', 'Lleoliadau cenadaethau Llanhafren')} className="relative isolate grid min-h-[268px] grid-cols-2 grid-rows-[repeat(3,minmax(0,1fr))] items-center gap-x-2 gap-y-2 overflow-hidden bg-accent px-3 py-2 sm:block sm:aspect-[720/410] sm:min-h-[410px] sm:p-0">
      <svg viewBox="0 0 720 390" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 -z-10 size-full">
        <defs>
          <radialGradient id="town-base" r=".75"><stop stopColor="#4869df" /><stop offset="1" stopColor="var(--color-accent)" /></radialGradient>
          <pattern id="town-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#c5d6ff" strokeOpacity=".22" /><circle cx="1" cy="1" r="1" fill="#c5d6ff" fillOpacity=".55" /></pattern>
        </defs>
        <path fill="url(#town-base)" d="M0 0h720v390H0Z" />
        {landmarks.map(({ icon, area, accent }, i) => (
          <path key={icon} d={area} fill={accent} fillOpacity={i === active ? .56 : .32} stroke={accent} strokeOpacity={i === active ? .9 : .65} strokeWidth="2" strokeDasharray={i === active ? undefined : '4 5'} strokeLinejoin="round" />
        ))}
        <path fill="url(#town-grid)" d="M0 0h720v390H0Z" />
        {rooftops.map(([x, y, w, h]) => (
          <g key={`${x},${y}`} transform={`translate(${x} ${y})`}>
            <rect x="3" y="4" width={w} height={h} rx="2" fill="var(--color-accent)" />
            <rect width={w} height={h} rx="2" fill="#96b5ff" stroke="#d5e2ff" strokeWidth="1.5" />
            <path d={`M4 5h${w - 8}M5 9v${h - 13}`} fill="none" stroke="#4f6dcc" />
          </g>
        ))}
        <path d={river} fill="none" stroke="var(--color-accent)" strokeWidth="48" />
        <path d={river} fill="none" stroke="#57d5ff" strokeWidth="42" />
        <path d={river} fill="none" stroke="#dcf9ff" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7 11 7" />
        <path d={roads} fill="none" stroke="var(--color-accent)" strokeWidth="15" />
        <path d={roads} fill="none" stroke="#c5d6ff" strokeWidth="8" />
        <path d={roads} fill="none" stroke="#516cc0" strokeDasharray="3 7" />
        <path d={routes[active]} fill="none" stroke={selectedLandmark.accent} strokeWidth="13" strokeOpacity=".18" strokeLinecap="round" />
        <path d={routes[active]} fill="none" stroke={selectedLandmark.accent} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" />
        {landmarks.map(({ x, y, icon, accent }, i) => <circle key={icon} cx={x * 7.2} cy={y * 3.9} r={i === active ? 55 : 39} fill="none" stroke={accent} strokeOpacity={i === active ? '.54' : '.22'} strokeDasharray="3 7" />)}
        <path d="M19 31V17h14m668 14V17h-14M19 361v13h14m668-13v13h-14" stroke="#b3c3e4" fill="none" strokeWidth="2" />
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute top-4 right-5 hidden items-center gap-1.5 rounded-md bg-accent px-2 py-1 font-mono text-sm font-bold text-white sm:flex"><Icon name="spark" size={14} /> {t('N', 'G')}</span>
      {landmarks.map(({ x, y, icon, accent }, i) => {
        const status = i > 0 ? t('Locked', 'Dan glo') : earned ? t('Cleared', 'Wedi’i chwblhau') : t('Start here', 'Dechrau yma')
        return (
        <button type="button" key={icon} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => onSelect(i)} aria-pressed={i === active} aria-label={`${t('Mission', 'Cenhadaeth')} ${i + 1}: ${missions[i][0]}, ${missions[i][2]}, ${status}`} className={`group relative grid min-h-16 min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-1.5 rounded-lg border-2 border-accent bg-white p-1.5 text-left text-ink shadow-[0_5px_0_var(--color-accent-deep)] transition hover:bg-wash focus-visible:z-20 focus-visible:[--focus-halo:var(--color-sun)] sm:absolute sm:w-[45%] sm:max-w-52 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:gap-2 sm:p-2 max-sm:left-auto! max-sm:top-auto! ${['col-start-1 row-start-1', 'col-span-2 col-start-1 row-start-2 w-[calc(50%-0.25rem)] justify-self-center', 'col-start-1 row-start-3', 'col-start-2 row-start-1', 'col-start-2 row-start-3'][i]} ${i === active ? 'z-10 ring-2 ring-white ring-offset-2 ring-offset-accent' : ''}`}>
          <BadgeTile icon={icon} color={accent} compact />
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-x-1.5 text-sm leading-tight font-extrabold text-accent"><span className="font-mono text-xs tabular-nums">0{i + 1}</span><span>{missions[i][0]}</span></span>
            <span className="mt-0.5 block text-sm leading-tight font-semibold [overflow-wrap:anywhere]">{missions[i][2]}</span>
          </span>
          <span className="col-span-2 flex items-center gap-1 border-t border-line pt-1 text-xs leading-tight font-bold text-accent"><Icon name={i > 0 ? 'lock' : earned ? 'check' : 'arrow'} size={13} /> {status}</span>
        </button>
        )
      })}
    </div>
  )
}

function VideoStage({ clip, title, duration, summary, nextLabel, onNext, start = false, t, language }: { clip: string; title: string; duration: string; summary: string; nextLabel: string; onNext: () => void; start?: boolean; t: Translate; language: Language }) {
  const [playing, setPlaying] = useState(start)
  const [posterFailed, setPosterFailed] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  return (
    <section aria-label={title}>
      <div className="overflow-hidden rounded-[22px] border-[3px] border-ink bg-ink shadow-[0_7px_0_var(--color-trim)]">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-white sm:px-5">
          <span className="flex items-center gap-2 text-sm font-extrabold"><span className="text-mint"><Icon name="film" size={19} /></span> {title}</span>
          <span className="rounded-md bg-[#303d58] px-2 py-1 text-sm font-bold tabular-nums">{duration}</span>
        </div>
        <div className="relative grid aspect-video place-items-center bg-wash">
          {videoFailed ? <p role="status" className="p-4 text-center font-bold">{t('The video couldn’t load. You can read the scene below and continue.', 'Doedd dim modd llwytho’r fideo. Galli di ddarllen y crynodeb isod a pharhau.')}</p> : playing ? (
            <video ref={video} controls autoPlay playsInline aria-label={title} src={`${import.meta.env.BASE_URL}sam/${clip}.mp4`} poster={`${import.meta.env.BASE_URL}sam/${clip}.webp`} onEnded={onNext} onError={() => setVideoFailed(true)} className="size-full bg-black focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white" />
          ) : (
            <button type="button" aria-label={t(`Play video: ${title}`, `Chwarae’r fideo: ${title}`)} onClick={() => { setPlaying(true); requestAnimationFrame(() => video.current?.focus()) }} className="group absolute inset-0 isolate grid size-full place-items-center focus-visible:outline-offset-[-5px]">
              {posterFailed ? <span className="absolute left-3 top-3 rounded-lg bg-white px-3 py-2 text-sm font-bold">{t('Preview unavailable', 'Rhagolwg ddim ar gael')}</span> : <img src={`${import.meta.env.BASE_URL}sam/${clip}.webp`} alt="" onError={() => setPosterFailed(true)} className="absolute inset-0 -z-10 size-full object-cover" />}
              <span className="grid justify-items-center gap-3 rounded-xl group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-ink group-focus-visible:shadow-[0_0_0_8px_white]">
                <span className="grid size-15 place-items-center rounded-full border-[3px] border-sam-plum bg-sam-lavender text-sam-plum shadow-[0_5px_0_var(--color-sam-plum)] transition-transform group-hover:-translate-y-1 sm:size-[76px]"><Icon name="play" size={26} /></span>
                <span className="rounded-md bg-ink px-3 py-1.5 text-sm font-extrabold text-white">{t('Play video', 'Chwarae’r fideo')}</span>
              </span>
            </button>
          )}
        </div>
      </div>
      {language === 'cy' && <p className="mt-5 rounded-lg border border-line bg-wash px-3 py-2 text-sm font-semibold">Mae’r fideo yn Saesneg. Mae crynodeb Cymraeg isod.</p>}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-5 gap-y-1">
        <details key={language} open={videoFailed || language === 'cy'} className="min-w-0 flex-1 basis-52">
          <summary className="flex min-h-11 w-fit cursor-pointer items-center rounded-md py-3 text-sm font-bold text-accent hover:underline">{t('Read scene summary', 'Darllen crynodeb o’r olygfa')}</summary>
          <p className="pb-3 leading-relaxed text-muted">{summary}</p>
        </details>
        <button type="button" className={secondary} onClick={onNext}>{nextLabel} <Icon name="chevrons" size={16} /></button>
      </div>
    </section>
  )
}

function App() {
  const [language, setLanguage] = useState<Language | null>(null)
  const [page, setPage] = useState<'mission' | 'board'>('board')
  const [activeLocation, setActiveLocation] = useState(0)
  const [stage, setStage] = useState<Stage>('intro')
  const [points, setPoints] = useState(100)
  const [selected, setSelected] = useState<number | null>(null)
  const [earned, setEarned] = useState(false)
  const [newlyEarned, setNewlyEarned] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const isWelsh = language === 'cy'
  const t: Translate = (english, welsh) => isWelsh ? welsh : english
  const localizedMissions: Missions = isWelsh ? welshMissions : missions
  const localizedOptions = isWelsh ? options.map((option, i) => ({ ...option, ...welshOptions[i] })) : options
  const outcome = selected === null ? null : localizedOptions[selected]
  const optimal = outcome?.id === 'b'
  const [person, theme, location, badge] = localizedMissions[activeLocation]
  const samBadge = localizedMissions[0][3]
  const debriefTitle = t('Mission debrief', 'Myfyrio ar y genhadaeth')

  useEffect(() => {
    document.documentElement.lang = language ?? 'en'
  }, [language])

  function startGame(next: Language) {
    setLanguage(next)
    requestAnimationFrame(() => heading.current?.focus())
  }

  function navigate(next: Stage) {
    setStage(next)
    setPage('mission')
    requestAnimationFrame(() => { window.scrollTo(0, 0); heading.current?.focus({ preventScroll: true }) })
  }

  function board() {
    setPage('board')
    requestAnimationFrame(() => { window.scrollTo(0, 0); heading.current?.focus({ preventScroll: true }) })
  }

  function choose(index: number) {
    if (selected !== null || points === 0) return
    setSelected(index)
    setPoints((score) => Math.max(0, score - options[index].cost))
    navigate('outcome')
  }

  function retry() {
    if (points === 0) {
      setPoints(100)
      setEarned(false)
    }
    setSelected(null)
    navigate('intro')
  }

  function revealFeedback() {
    setNewlyEarned(optimal && !earned)
    if (optimal) setEarned(true)
    navigate('feedback')
  }

  if (!language) {
    return <div className="min-h-screen bg-paper bg-[radial-gradient(#e6dcc8_1.25px,transparent_1.25px)] bg-size-[22px_22px] text-ink"><LanguageScreen onChoose={startGame} /></div>
  }

  return (
    <div className={`min-h-screen bg-size-[22px_22px] text-ink ${page === 'board' ? 'bg-paper bg-[radial-gradient(#e6dcc8_1.25px,transparent_1.25px)]' : 'bg-sam-paper bg-[radial-gradient(#ded4ed_1.25px,transparent_1.25px)]'}`}>
      <header className="border-b-4 border-[#7196ff] bg-accent text-white">
        <div className="mx-auto flex min-h-[75px] max-w-[1320px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <button type="button" onClick={board} className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg text-left max-sm:flex-1 sm:gap-3" aria-label={t('Llanhafren: Human Rights & Citizenship — main screen', 'Llanhafren: Hawliau Dynol a Dinasyddiaeth — prif sgrin')}>
            <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-wash text-ink shadow-[0_3px_0_var(--color-trim)]"><Icon name="logo" size={25} /></span>
            <span className="min-w-0"><span className="block text-sm leading-tight font-extrabold tracking-wide text-wash uppercase">Llanhafren</span><span className="block font-display text-base leading-tight font-extrabold tracking-tight sm:text-2xl">{t('Human Rights & Citizenship', 'Hawliau Dynol a Dinasyddiaeth')}</span></span>
          </button>
          <div className="contents sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <section aria-label={t('Scoreboard', 'Sgorfwrdd')} aria-live="polite" className="order-3 grid w-full min-w-0 grid-cols-2 gap-2 text-ink sm:order-none sm:w-auto sm:min-w-[17rem] sm:flex-1 sm:gap-3">
            <div className="flex items-center gap-2 rounded-xl border-2 border-[#f8be26] bg-sun px-2 py-1.5 sm:min-w-34 sm:px-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-sun sm:size-10"><Icon name="bolt" size={20} /></span>
              <div><p className="text-sm leading-tight font-extrabold">{t('Score', 'Sgôr')}</p><p className="font-display text-2xl leading-none font-extrabold tabular-nums sm:text-3xl">{points} <span className="text-sm">{t('pts', 'pwynt')}</span></p></div>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#61d6ab] bg-mint px-2 py-1.5 sm:min-w-34 sm:gap-2 sm:px-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink text-mint sm:size-10"><Icon name="win" size={20} /></span>
              <div className="min-w-0"><p className="text-sm leading-tight font-extrabold [overflow-wrap:anywhere]">{t('Badges', 'Bathodynnau')}</p><p className="font-display text-2xl leading-none font-extrabold tabular-nums sm:text-3xl">{earned ? 1 : 0}<span className="text-sm"> / 5</span></p></div>
            </div>
          </section>
          <button type="button" lang={isWelsh ? 'en' : 'cy'} onClick={() => setLanguage(isWelsh ? 'en' : 'cy')} className="inline-flex min-h-11 shrink-0 items-center rounded-lg border-2 border-wash px-3 text-sm font-extrabold text-white hover:bg-accent-deep">{t('Cymraeg', 'English')}</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 pt-4 pb-8 sm:px-8">
        {page === 'board' ? (
          <div className="sm:pt-5">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 sm:mb-5">
              <div><p className={`${eyebrow} hidden items-center gap-2 text-accent sm:flex`}><Icon name="pin" size={17} /> {t('Llanhafren town', 'Tref Llanhafren')}</p>
                <h1 ref={heading} tabIndex={-1} className="font-display text-3xl leading-tight font-extrabold tracking-[-.045em] sm:mt-1 sm:text-6xl">{t('Mission map', 'Map y cenadaethau')}</h1>
                <p className="mt-1 text-sm text-muted sm:mt-2 sm:text-base">{t('Select a numbered location to explore its mission.', 'Dewisa leoliad â rhif i archwilio’r genhadaeth.')}</p>
              </div>
              <p className="hidden items-center gap-2 rounded-lg border-2 border-ink bg-mint px-3 py-2 text-sm font-extrabold text-ink shadow-[0_3px_0_var(--color-ink)] sm:inline-flex"><Icon name="win" size={18} /> {t('Goal: Collect all 5 badges', 'Y nod: Casglu’r 5 bathodyn')}</p>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <section aria-label={t('Town map and selected mission', 'Map y dref a’r genhadaeth a ddewiswyd')} className="overflow-hidden rounded-[22px] border-[3px] border-ink bg-white shadow-[0_6px_0_var(--color-trim)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-wash bg-accent px-4 py-2.5 text-sm font-bold text-white">
                  <span className="flex items-center gap-2 font-extrabold tracking-wide uppercase"><span className="text-mint"><Icon name="grid" size={17} /></span> {t('Llanhafren districts', 'Ardaloedd Llanhafren')}</span>
                  <span className="font-mono text-wash">{t('5 locations', '5 lleoliad')}</span>
                </div>
                <TownMap active={activeLocation} earned={earned} onSelect={setActiveLocation} t={t} missions={localizedMissions} />
                <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink p-4 sm:px-5" style={{ boxShadow: `inset 4px 0 0 ${landmarks[activeLocation].accent}` }}>
                  <div aria-live="polite">
                    <p className={`${eyebrow} flex items-center gap-2 text-accent`}><Icon name={activeLocation ? 'lock' : earned ? 'check' : 'pin'} size={16} /> {t('Mission', 'Cenhadaeth')} 0{activeLocation + 1} · {activeLocation ? t('Locked', 'Dan glo') : earned ? t('Complete', 'Wedi’i chwblhau') : t('Available', 'Ar gael')}</p>
                    <h2 className="mt-1 font-display text-2xl leading-tight font-extrabold">{person}: {theme}</h2>
                    <p className="mt-1 text-sm text-muted">{location}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-extrabold" style={{ backgroundColor: landmarks[activeLocation].accent }}><Icon name={activeLocation === 0 && earned ? 'check' : 'win'} size={16} />{activeLocation === 0 && earned ? t('Earned', 'Wedi’i ennill') : t('Reward', 'Gwobr')}: {badge}</p>
                  </div>
                  {activeLocation === 0 ? <button type="button" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-sam-plum bg-sam-lavender px-5 py-2 text-sm font-extrabold text-sam-plum shadow-[0_4px_0_var(--color-sam-plum)] transition hover:bg-sam-paper active:translate-y-0.5 active:shadow-none" onClick={() => navigate(stage)}>{stage === 'intro' ? t('Start mission', 'Dechrau’r genhadaeth') : stage === 'debrief' ? t('Review debrief', 'Ailddarllen y myfyrdod') : t('Resume mission', 'Parhau â’r genhadaeth')} <Icon name="arrow" size={17} /></button> : <p className="rounded-lg bg-wash px-3 py-2 text-sm font-bold text-ink">{t('Not playable in this prototype', 'Ddim ar gael yn y prototeip hwn')}</p>}
                </div>
              </section>
              <section aria-labelledby="rules-title" className="overflow-hidden rounded-[22px] border-[3px] border-ink bg-white shadow-[0_6px_0_var(--color-trim)]">
                <div className="border-b-2 border-ink bg-accent px-5 py-4 text-white">
                  <h2 id="rules-title" className="font-display text-2xl font-extrabold">{t('How the game works', 'Sut mae’r gêm yn gweithio')}</h2>
                </div>
                <ul className="divide-y-2 divide-line px-4">
                  {rules.map(({ icon, color, title, copy }, i) => <li key={icon} className="flex items-start gap-3 py-4">
                    <span className={`${color} grid size-10 shrink-0 place-items-center rounded-xl border-2 border-ink`}><Icon name={icon} size={20} /></span>
                    <div><h3 className="font-display text-lg leading-tight font-extrabold">{t(title, welshRules[i].title)}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{t(copy, welshRules[i].copy)}</p></div>
                  </li>)}
                </ul>
              </section>
            </div>
            <BadgeCollection earned={earned} t={t} missions={localizedMissions} />
          </div>
        ) : (
          <div className="mx-auto max-w-[860px] [--color-accent:var(--color-sam-purple)] [--color-accent-deep:var(--color-sam-plum)] [--color-line:#d6cbe8] [--color-trim:#b9a7d8] [--color-wash:var(--color-sam-paper)]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <button type="button" onClick={board} className={secondary}><Icon name="back" size={18} /> {t('Back to mission map', 'Yn ôl i fap y cenadaethau')}</button>
              <span className={`${eyebrow} inline-flex items-center gap-2 rounded-lg border-2 border-line bg-white px-3 py-1.5 text-accent`}><Icon name="bolt" size={15} /> {t('Mission 01', 'Cenhadaeth 01')}</span>
            </div>
            {stage !== 'reflection' && <div className="relative mb-5 text-center">
              <span aria-hidden="true" className="absolute top-2 left-[4%] hidden text-accent sm:block"><Icon name="spark" size={31} /></span>
              <span aria-hidden="true" className="absolute right-[5%] bottom-1 hidden text-sam-purple sm:block"><Icon name="spark" size={24} /></span>
              <h1 ref={heading} tabIndex={-1} className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] font-extrabold tracking-[-.045em] sm:px-20">
                {stage === 'intro' ? localizedMissions[0][1] : stage === 'choice' ? t('What’s your move?', 'Beth wnei di?') : stage === 'outcome' ? t('What happens next?', 'Beth sy’n digwydd nesaf?') : stage === 'debrief' ? debriefTitle : points === 0 ? t('Game over', 'Y gêm drosodd') : optimal ? t('Mission complete!', 'Cenhadaeth wedi’i chwblhau!') : t('Your results', 'Dy ganlyniadau')}
              </h1>
              {stage === 'intro' && <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-bold">
                <p className="inline-flex items-center gap-1.5 text-muted"><Icon name="pin" size={17} /> {localizedMissions[0][2]}</p>
                <p className="inline-flex items-center gap-1.5 rounded-md border border-sam-plum bg-sam-lavender px-2 py-1 text-sam-plum"><Icon name={earned ? 'check' : 'win'} size={16} /> {earned ? t('Badge earned:', 'Bathodyn wedi’i ennill:') : t('Badge to earn:', 'Bathodyn i’w ennill:')} {samBadge}</p>
              </div>}
              {stage === 'choice' && <p className="mt-3 text-muted">{t('Choose what Sam should do next.', 'Dewisa beth dylai Sam ei wneud nesaf.')}</p>}
              {stage === 'outcome' && outcome && <p className="mt-3 text-muted">{outcome.title}</p>}
              {stage === 'feedback' && outcome && <p className="mt-3 text-muted">{t('Option', 'Dewis')} {outcome.id.toUpperCase()}: {outcome.title}</p>}
            </div>}

            {stage === 'intro' && <VideoStage key="intro" clip="intro" title={t('Meet Sam', 'Cwrdd â Sam')} duration="0:34" summary={t(intro, welshIntro)} nextLabel={t('Skip to choices', 'Neidio i’r dewisiadau')} onNext={() => navigate('choice')} t={t} language={language} />}

            {stage === 'choice' && (
              <div className="grid gap-4 pt-3 sm:grid-cols-3">
                {localizedOptions.map((option, i) => <button key={option.id} type="button" onClick={() => choose(i)} className={`${accents[i]} group flex min-h-[178px] flex-col items-start rounded-[20px] border-[3px] border-ink p-4 text-left shadow-[0_5px_0_var(--color-ink)] transition hover:-translate-y-1 active:translate-y-0.5 active:shadow-none sm:min-h-[218px] sm:p-5`}>
                  <span className="flex w-full items-center justify-between gap-2"><span className="grid size-10 place-items-center rounded-xl bg-ink font-display text-xl font-extrabold text-white">{option.id.toUpperCase()}</span><Icon name={option.icon} size={24} /></span>
                  <span className="mt-3 font-display text-[22px] leading-tight font-extrabold">{option.title}</span><span className="mt-1 pb-3 text-sm font-medium leading-snug">{option.detail}</span>
                  <span className="mt-auto self-end"><Icon name="arrow" size={20} /></span>
                </button>)}
              </div>
            )}

            {stage === 'outcome' && outcome && <VideoStage key={outcome.id} clip={outcome.id} title={`${t('Option', 'Dewis')} ${outcome.id.toUpperCase()} · ${t('Outcome', 'Canlyniad')}`} duration={outcome.duration} summary={outcome.summary} nextLabel={t('Skip to results', 'Neidio i’r canlyniadau')} onNext={revealFeedback} t={t} language={language} start />}

            {stage === 'feedback' && outcome && (
              <div className="space-y-4">
                {optimal && <BadgeReward newlyEarned={newlyEarned} t={t} name={samBadge} />}
                <div className="grid gap-4 sm:grid-cols-[.85fr_1.15fr]">
                  <section className={`rounded-2xl border-2 border-ink p-5 shadow-[0_4px_0_var(--color-ink)] ${optimal ? 'bg-mint' : 'bg-[#ffd7e5]'}`}>
                    <h2 className={`${eyebrow} flex items-center gap-2`}><Icon name="bolt" size={19} /> {t('Points', 'Pwyntiau')}</h2>
                    <p className="mt-2 font-display text-4xl font-extrabold tracking-tight">{outcome.cost ? t(`−${outcome.cost} points`, `−${outcome.cost} pwynt`) : t('No points lost', 'Dim pwyntiau wedi’u colli')}</p>
                    <p className="mt-2 font-semibold">{points} {t('points remaining', 'pwynt ar ôl')}</p>
                  </section>
                  <section className={`${panel} p-5 sm:p-6`}><h2 className="flex items-center gap-2 font-display text-2xl font-extrabold"><span className="text-accent"><Icon name="shield" size={22} /></span> {t('Online Harassment Checklist', 'Rhestr wirio aflonyddu ar-lein')}</h2>
                    <ul className="mt-3 divide-y divide-line">
                      {checklist.map((item, i) => <li key={item} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                        <span className="font-medium">{t(item, welshChecklist[i])}</span><span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-bold ${outcome.checklist[i] ? 'bg-mint' : 'bg-[#ffd7e5]'}`}>{outcome.checklist[i] && <Icon name="check" size={16} />}{outcome.checklist[i] ? t('Done', 'Wedi’i wneud') : t('Not done', 'Heb ei wneud')}</span>
                      </li>)}
                    </ul>
                  </section>
                </div>
                <div className="flex justify-end pt-1">
                  <button type="button" className={primary} onClick={() => navigate('reflection')}>{t('Next', 'Nesaf')} <Icon name="arrow" size={17} /></button>
                </div>
              </div>
            )}

            {stage === 'reflection' && outcome && (
              <div className="space-y-4">
                <section aria-labelledby="reality-check-title" className="rounded-[22px] border-[3px] border-sam-plum bg-sam-lavender shadow-[0_5px_0_var(--color-sam-plum)]">
                  <div className="flex items-center gap-3 rounded-t-[18px] border-b-[3px] border-sam-plum bg-sam-purple px-4 py-4 text-white sm:gap-4 sm:px-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ffd7e5] text-sam-plum sm:size-12"><Icon name="message" size={26} /></span>
                    <h1 id="reality-check-title" ref={heading} tabIndex={-1} className="min-w-0 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{t('Reality Check', 'Y gwir amdani')}</h1>
                  </div>
                  <div className="p-5 sm:p-6"><p className="text-base leading-relaxed font-medium text-sam-plum sm:text-lg">{outcome.reality}</p></div>
                </section>
                <section className={`${panel} p-5 sm:p-6`}><h2 className="font-display text-2xl font-extrabold">{t(optimal ? 'Let’s Reflect' : 'Let’s reflect', 'Gad i ni fyfyrio')}</h2><ol className="mt-3 space-y-2">{outcome.reflections.map((prompt, i) => <li key={prompt} className="flex items-start gap-3 text-muted"><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-wash text-sm font-extrabold text-accent">{i + 1}</span><span className="pt-0.5">{prompt}</span></li>)}</ol></section>
                <div className="flex flex-wrap gap-3 pt-1">
                  {optimal ? <button type="button" className={primary} onClick={() => navigate('debrief')}>{debriefTitle} <Icon name="arrow" size={17} /></button> : <>
                    <button type="button" className={primary} onClick={retry}><Icon name="reset" size={17} /> {points === 0 ? t('Restart game', 'Ailddechrau’r gêm') : t('Retry mission', 'Rhoi cynnig arall arni')}</button>
                    <button type="button" className={secondary} onClick={board}><Icon name="grid" size={17} /> {t('Main screen', 'Prif sgrin')}</button>
                  </>}
                </div>
              </div>
            )}

            {stage === 'debrief' && optimal && (
              <div className="space-y-5">
                <BadgeReward debrief t={t} name={samBadge} />
                <section className={`${panel} p-5 sm:p-6`}><h2 className="font-display text-2xl font-extrabold">{t('Freedom of expression and online safety', 'Rhyddid mynegiant a diogelwch ar-lein')}</h2><p className="mt-2 leading-relaxed text-muted">{t('Freedom of expression allows people to share opinions and challenge ideas, but there are boundaries. Everyone has a right to dignity, privacy, and safety. When online discussion turns into bullying, some people may feel like they can’t speak at all.', welshDebrief)}</p></section>
                <div className="flex flex-wrap gap-3">
                  <button type="button" className={primary} onClick={board}><Icon name="grid" size={17} /> {t('Main screen', 'Prif sgrin')}</button>
                  <button type="button" className={secondary} onClick={retry}><Icon name="reset" size={17} /> {t('Retry mission', 'Rhoi cynnig arall arni')}</button>
                </div>
              </div>
            )}
          </div>
        )}
        <footer className="mx-auto mt-6 flex max-w-[860px] flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm text-muted">
          <span className="flex items-center gap-2"><Icon name="grid" size={15} /> {t('Interactive wireframe', 'Ffrâm wifren ryngweithiol')}</span>
          <span>{t('Scenario 01 · Sam', 'Senario 01 · Sam')}</span>
        </footer>
      </main>
    </div>
  )
}

export default App
