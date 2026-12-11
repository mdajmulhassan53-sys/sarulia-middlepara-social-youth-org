import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search,
  Bell,
  ChevronDown,
  LayoutDashboard,
  Users,
  ShieldCheck,
  Trophy,
  Settings,
  LogOut,
  Plus,
  Phone,
  MapPin,
  Pencil,
  Trash2,
  X,
  UserRound,
  Check,
  Menu,
  BookOpen,
  Sprout,
  HeartHandshake,
  Dumbbell,
  ShieldAlert,
  Download,
} from 'lucide-react'
import './App.css'

import creatorPhoto from './assets/ajmul-hassan.svg'

const seedMembers = [
  { id: 1, name: 'আব্দুর রহমান', phone: '01712-345678', age: 68, category: 'সিনিয়র', maritalStatus: 'বিবাহিত', village: 'পূর্বপাড়া', profession: 'কৃষক', photo: '' },
  { id: 2, name: 'ফাতেমা বেগম', phone: '01819-222333', age: 62, category: 'সিনিয়র', maritalStatus: 'বিবাহিত', village: 'মধ্যপাড়া', profession: 'গৃহিণী', photo: '' },
  { id: 3, name: 'মোহাম্মদ হোসেন', phone: '01631-987654', age: 38, category: 'বড়', maritalStatus: 'বিবাহিত', village: 'দক্ষিণপাড়া', profession: 'ব্যবসায়ী', photo: '' },
  { id: 4, name: 'নাসিমা আক্তার', phone: '01911-456789', age: 29, category: 'বড়', maritalStatus: 'বিবাহিত', village: 'উত্তরপাড়া', profession: 'শিক্ষক', photo: '' },
  { id: 5, name: 'সজীব ইসলাম', phone: '01521-111222', age: 24, category: 'সিনিয়র যুবক', maritalStatus: 'অবিবাহিত', village: 'পূর্বপাড়া', profession: 'ফ্রিল্যান্সার', photo: '' },
  { id: 6, name: 'রিয়া আক্তার', phone: '01314-888999', age: 21, category: 'জুনিয়র', maritalStatus: 'অবিবাহিত', village: 'মধ্যপাড়া', profession: 'ছাত্রী', photo: '' },
  { id: 7, name: 'তানভীর হোসেন', phone: '01777-654321', age: 17, category: 'জুনিয়র', maritalStatus: 'অবিবাহিত', village: 'দক্ষিণপাড়া', profession: 'ছাত্র', photo: '' },
  { id: 8, name: 'সামিয়া খান', phone: '01888-123456', age: 15, category: 'কিশোর', maritalStatus: 'অবিবাহিত', village: 'উত্তরপাড়া', profession: 'ছাত্রী', photo: '' },
]

const seedTeams = [
  { id: 1, name: 'সবুজ একাদশ', sport: 'ফুটবল', color: '#16a34a', members: [3, 5, 7, 8] },
  { id: 2, name: 'লাল সুনাম', sport: 'ফুটবল', color: '#dc2626', members: [1, 4, 6] },
  { id: 3, name: 'নিউ স্টার', sport: 'ক্রিকেট', color: '#2563eb', members: [2, 3, 5, 7] },
]

const categoryStyle = {
  সিনিয়র: 'senior',
  বড়: 'adult',
  'সিনিয়র যুবক': 'youth',
  জুনিয়র: 'junior',
  কিশোর: 'child',
}

function initials(name) {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2)
}

function App() {
  const [members, setMembers] = useState(() => JSON.parse(localStorage.getItem('gram-members')) || seedMembers)
  const [teams, setTeams] = useState(() => JSON.parse(localStorage.getItem('gram-teams')) || seedTeams)
  const [activeView, setActiveView] = useState('dashboard')
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('gram-admin') === 'true')
  const [loginOpen, setLoginOpen] = useState(false)
  const [memberModal, setMemberModal] = useState(null)
  const [teamModal, setTeamModal] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('সব')
  const [maritalStatus, setMaritalStatus] = useState('সব')
  const [mobileNav, setMobileNav] = useState(false)
  const [profileMember, setProfileMember] = useState(null)
  const [installPrompt, setInstallPrompt] = useState(null)

  useEffect(() => {
    const handleInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
  }, [])

  useEffect(() => localStorage.setItem('gram-members', JSON.stringify(members)), [members])
  useEffect(() => localStorage.setItem('gram-teams', JSON.stringify(teams)), [teams])

  const filteredMembers = useMemo(() => members.filter((member) => {
    const matchesSearch = `${member.name} ${member.phone} ${member.village}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'সব' || member.category === category
    const matchesMaritalStatus = maritalStatus === 'সব' || member.maritalStatus === maritalStatus
    return matchesSearch && matchesCategory && matchesMaritalStatus
  }), [members, search, category, maritalStatus])

  const navigate = (view) => {
    setActiveView(view)
    setMobileNav(false)
  }

  const saveMember = (member) => {
    if (!isAdmin) return
    if (member.id) {
      setMembers((items) => items.map((item) => item.id === member.id ? member : item))
    } else {
      setMembers((items) => [...items, { ...member, id: Date.now() }])
    }
    setMemberModal(null)
  }

  const deleteMember = (id) => {
    if (!isAdmin) return
    if (window.confirm('এই সদস্যের তথ্য মুছে ফেলবেন?')) {
      setMembers((items) => items.filter((item) => item.id !== id))
      setTeams((items) => items.map((team) => ({ ...team, members: team.members.filter((memberId) => memberId !== id) })))
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={21} /></div>
          <div>
            <strong>সারুলিয়া মধ্যপাড়া</strong>
            <span>সামাজিক যুব সংগঠন</span>
          </div>
        </div>
        <nav>
          <button className={activeView === 'dashboard' ? 'active' : ''} onClick={() => navigate('dashboard')}><LayoutDashboard size={19} />ড্যাশবোর্ড</button>
          <button className={activeView === 'members' ? 'active' : ''} onClick={() => navigate('members')}><Users size={19} />সকল সদস্য</button>
          <button className={activeView === 'teams' ? 'active' : ''} onClick={() => navigate('teams')}><Trophy size={19} />খেলার দল</button>
          <button className={activeView === 'sports' ? 'active' : ''} onClick={() => navigate('sports')}><Dumbbell size={19} />খেলাধুলার আগ্রহ</button>
          <button className={activeView === 'awareness' ? 'active' : ''} onClick={() => navigate('awareness')}><ShieldAlert size={19} />মাদক ও জুয়া বিরোধী</button>
          <button className={activeView === 'guidance' ? 'active' : ''} onClick={() => navigate('guidance')}><BookOpen size={19} />ইসলাম ও উন্নয়ন</button>
          {isAdmin && <button className={activeView === 'settings' ? 'active' : ''} onClick={() => navigate('settings')}><Settings size={19} />সেটিংস</button>}
        </nav>
        <div className="sidebar-footer">
          {isAdmin ? (
            <button onClick={() => { setIsAdmin(false); sessionStorage.removeItem('gram-admin'); navigate('dashboard') }}><LogOut size={18} />লগআউট</button>
          ) : (
            <button onClick={() => setLoginOpen(true)}><ShieldCheck size={18} />ক্রিয়েটর লগইন</button>
          )}
        </div>
      </aside>

      {mobileNav && <button className="nav-backdrop" aria-label="Close menu" onClick={() => setMobileNav(false)} />}

      <main>
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={22} /></button>
          <div className="search-box">
            <Search size={18} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="নাম, নম্বর বা পাড়া খুঁজুন..." />
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /><span /></button>
            {installPrompt && (
              <button
                className="login-button install-button"
                onClick={async () => {
                  installPrompt.prompt()
                  await installPrompt.userChoice
                  setInstallPrompt(null)
                }}
              ><Download size={16} />অ্যাপ ডাউনলোড</button>
            )}
            {isAdmin ? (
              <div className="profile-pill"><img className="avatar mini" src={creatorPhoto} alt="MD AJMUL HASSAN" /><div><strong>MD AJMUL HASSAN</strong><span>অ্যাডমিন / ক্রিয়েটর</span></div><ChevronDown size={16} /></div>
            ) : (
              <button className="login-button" onClick={() => setLoginOpen(true)}>ক্রিয়েটর</button>
            )}
          </div>
        </header>

        <div className="content">
          {activeView === 'dashboard' && (
            <Dashboard members={members} teams={teams} isAdmin={isAdmin} onViewMembers={() => navigate('members')} onAdd={() => setMemberModal({})} onEdit={setMemberModal} onDelete={deleteMember} onProfile={setProfileMember} />
          )}
          {activeView === 'members' && (
            <MembersView members={filteredMembers} total={members.length} category={category} setCategory={setCategory} maritalStatus={maritalStatus} setMaritalStatus={setMaritalStatus} isAdmin={isAdmin} onAdd={() => setMemberModal({})} onEdit={setMemberModal} onDelete={deleteMember} onProfile={setProfileMember} />
          )}
          {activeView === 'teams' && (
            <TeamsView teams={teams} members={members} isAdmin={isAdmin} onAdd={() => setTeamModal(true)} setTeams={setTeams} />
          )}
          {activeView === 'guidance' && (
            <GuidanceView />
          )}
          {activeView === 'sports' && (
            <SportsInterestView />
          )}
          {activeView === 'awareness' && (
            <AwarenessView />
          )}
          {activeView === 'settings' && isAdmin && (
            <SettingsView memberCount={members.length} teamCount={teams.length} />
          )}
        </div>
      </main>

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} onLogin={() => { sessionStorage.setItem('gram-admin', 'true'); setIsAdmin(true); setLoginOpen(false) }} />}
      {profileMember && <ProfileModal member={profileMember} onClose={() => setProfileMember(null)} />}
      {memberModal && isAdmin && <MemberModal member={memberModal} onClose={() => setMemberModal(null)} onSave={saveMember} />}
      {teamModal && isAdmin && <TeamModal members={members} onClose={() => setTeamModal(false)} onSave={(team) => { if (isAdmin) { setTeams((items) => [...items, { ...team, id: Date.now(), members: team.members || [] }]); setTeamModal(false) } }} />}
    </div>
  )
}

function Dashboard({ members, teams, isAdmin, onViewMembers, onAdd, onEdit, onDelete, onProfile }) {
  const categories = ['সিনিয়র', 'বড়', 'সিনিয়র যুবক', 'জুনিয়র', 'কিশোর']
  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">গ্রামের সারসংক্ষেপ</p><h1>স্বাগতম, <span>গ্রামবাসী</span></h1></div>
        {isAdmin && <button className="primary-button" onClick={onAdd}><Plus size={18} />নতুন সদস্য</button>}
      </div>

      <section className="stat-grid">
        <StatCard label="মোট সদস্য" value={members.length} icon={<Users size={22} />} tone="green" />
        <StatCard label="সিনিয়র সদস্য" value={members.filter((m) => m.category === 'সিনিয়র').length} icon={<ShieldCheck size={22} />} tone="blue" />
        <StatCard label="জুনিয়র সদস্য" value={members.filter((m) => m.category === 'জুনিয়র' || m.category === 'কিশোর').length} icon={<UserRound size={22} />} tone="orange" />
        <StatCard label="খেলার দল" value={teams.length} icon={<Trophy size={22} />} tone="purple" />
      </section>

      <section className="dashboard-grid">
        <div className="panel member-panel">
          <div className="panel-heading"><div><p>সদস্য তালিকা</p><h2>সাম্প্রতিক সদস্য</h2></div><button className="text-button" onClick={onViewMembers}>সব দেখুন</button></div>
          <div className="member-list">
            {members.slice(0, 5).map((member) => (
              <div className="member-row" key={member.id} onClick={() => onProfile(member)} role="button" tabIndex={0}>
                <MemberAvatar member={member} />
                <div className="member-name"><strong>{member.name}</strong><span>{member.village}</span></div>
                <span className={`category-badge ${categoryStyle[member.category]}`}>{member.category}</span>
                <a className="phone-link" href={`tel:${member.phone}`}><Phone size={15} />{member.phone}</a>
                {isAdmin && <div className="row-actions"><button onClick={(event) => { event.stopPropagation(); onEdit(member) }} aria-label="Edit"><Pencil size={15} /></button><button onClick={(event) => { event.stopPropagation(); onDelete(member.id) }} aria-label="Delete"><Trash2 size={15} /></button></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="panel category-panel">
          <div className="panel-heading"><div><p>শ্রেণিবিভাগ</p><h2>সদস্যের বয়স ভাগ</h2></div></div>
          <div className="category-chart">
            {categories.map((item, index) => {
              const count = members.filter((m) => m.category === item).length
              return <div className="chart-row" key={item}><span>{item}</span><div className="chart-track"><div style={{ width: `${Math.max(12, (count / Math.max(1, members.length)) * 100)}%` }} className={`chart-bar bar-${index}`} /></div><strong>{count}</strong></div>
            })}
          </div>
        </div>
      </section>
    </>
  )
}

function StatCard({ label, value, icon, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><span>{label}</span><strong>{value}</strong></div></div>
}

function AwarenessView() {
  const topics = [
    {
      title: 'মাদক নিরোধ',
      tone: 'drug',
      items: [
        'মাদক সেবন স্বাস্থ্য, পরিবার ও শিক্ষাজীবন ধ্বংস করে',
        'বন্ধু ও পরিবারের কাছে ঝুঁকি বলেই সৎসমর্থন চাইতে হবে',
        'উদ্দেশ্যহীনভাবে পরিচিত অচেনা বস্তুর গ্রহণ এড়িয়ে চলুন',
        'যে কেউ সাহায্য চাইলে গোপনীয়তা বজায় রেখে সহযোগিতা করুন',
      ],
    },
    {
      title: 'জুয়া বিরোধীতা',
      tone: 'gambling',
      items: [
        'জুয়া ও অনলাইন বেটিং আর্থিক এবং মানসিক ক্ষতির কারণ',
        'শর্টকাট টাকা জয় করার চিন্তা ও লোভ থেকে দূরে থাকুন',
        'পরিবারের খরচ ও সম্পদ অনিশ্চিত কাজে ব্যবহার করবেন না',
        'প্রভাবিত কাউকে সময়মতো পরিবার ও ধর্মীয় নেতার সহায়তা নিন',
      ],
    },
    {
      title: 'সফল বিকল্প',
      tone: 'alternative',
      items: [
        'খেলাধুলা, সামাজিক কাজ ও দক্ষতা উন্নয়নে নিজেকে নিয়োজিত করুন',
        'নিয়মিত নামাজ, কুরআন ও ভালো মানুষের সঙ্গে চলুন',
        'উদ্যোক্তা উদ্যোগ ও গ্রামীন সঞ্চয়সহ ইতিবাচক কাজ করুন',
        'সমস্যা দেখা দিলে এলাকার সচেতন ব্যক্তিদের সঙ্গে আলোচনা করুন',
      ],
    },
  ]

  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">সামাজিক সচেতনতা</p><h1>মাদক ও <span>জুয়া বিরোধী</span></h1></div>
      </div>
      <section className="awareness-grid">
        {topics.map((topic) => (
          <article className="awareness-card" key={topic.title}>
            <div className={`awareness-icon ${topic.tone}`}><ShieldAlert size={22} /></div>
            <h2>{topic.title}</h2>
            <ul>{topic.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </section>
      <section className="awareness-banner">
        <ShieldAlert size={22} />
        <div><strong>বলুন না, মাননীয় পথ বেছে নিন</strong><p>মাদক ও জুয়া এড়িয়ে চলুন; পরিবার, বন্ধু ও স্থানীয় সহায়তা নিন।</p></div>
      </section>
    </>
  )
}

function SportsInterestView() {
  const sports = [
    {
      name: 'ফুটবল',
      tone: 'football',
      icon: '⚽',
      text: 'নিয়মিত অনুশীলন, টিমওয়ার্ক, ফিটনেস ও নীতিবান প্রতিযোগিতার মাধ্যমে গ্রামের ছেলেদের মেধা ও স্বাস্থ্য গড়ে তোলা।',
    },
    {
      name: 'ক্রিকেট',
      tone: 'cricket',
      icon: '🏏',
      text: 'স্থানীয় টুর্নামেন্ট, ব্যাটিং-বোলিং প্র্যাকটিস ও সততার সঙ্গে খেলার মাধ্যমে দলীয় বন্ধুত্ব ও নেতৃত্ব গড়ে তোলা।',
    },
    {
      name: 'ব্যাডমিন্টন',
      tone: 'badminton',
      icon: '🏸',
      text: 'সকালের অনুশীলন, দক্ষতা উন্নয়ন ও শান্ত পরিবেশে খেলা—কম খরচে ছেলেদের শরীরচর্চার একটি জনপ্রিয় মাধ্যম।',
    },
  ]

  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">যুব খেলাধুলা</p><h1>খেলাধুলার <span>আগ্রহ ও অনুশীলন</span></h1></div>
      </div>
      <section className="sports-interest-grid">
        {sports.map((sport) => (
          <article className="sports-interest-card" key={sport.name}>
            <div className={`sports-icon ${sport.tone}`}><span>{sport.icon}</span></div>
            <h2>{sport.name}</h2>
            <p>{sport.text}</p>
            <div className="sports-tags"><span>দল গঠন</span><span>নিয়মিত অনুশীলন</span><span>স্থানীয় টুর্নামেন্ট</span></div>
          </article>
        ))}
      </section>
      <section className="sports-note">
        <Dumbbell size={20} />
        <div><strong>সবার অংশগ্রহণ</strong><p>ফুটবল, ক্রিকেট ও ব্যাডমিন্টনে আগ্রহী সবাই দলের তথ্য, অনুশীলনের সময় এবং নতুন প্রতিযোগিতা সম্পর্কে জানতে পারবেন।</p></div>
      </section>
    </>
  )
}

function GuidanceView() {
  const sections = [
    {
      title: 'ইসলামিক জীবনদিকনির্দেশনা',
      icon: <BookOpen size={22} />,
      tone: 'guidance-islam',
      items: [
        'নিয়মিত নামাজ আদায় ও পারস্পরিক ভালোবাসা বাড়ানো',
        'সত্য, সততা, আমানত ও প্রতিবেশির অধিকার রক্ষা করা',
        'অল্পসঞ্চয় ও ফরজ-ওয়াজিব সঠিকভাবে সম্পাদন করা',
        'দরিদ্র ও অসহায়দের সহযোগিতা ও ভুল থেকে আত্মশুদ্ধি',
      ],
    },
    {
      title: 'গ্রামীন উন্নয়ন',
      icon: <Sprout size={22} />,
      tone: 'guidance-development',
      items: [
        'পরিষ্কার-পরিচ্ছন্নতা বজায় রাখা ও বৃক্ষরোপণ করা',
        'গ্রামে শেখা, স্বাস্থ্যসেবা ও আইনী সচেতনতা বাড়ানো',
        'স্থানীয় কৃষি, হস্তশিল্প ও ক্ষুদ্র উদ্যোক্তাদের সহায়তা করা',
        'শিশু-কিশোরদের খেলাধুলা ও সৃজনশীল কর্মে যুক্ত করা',
      ],
    },
    {
      title: 'সম্প্রীতি ও সামাজিক দায়িত্ব',
      icon: <HeartHandshake size={22} />,
      tone: 'guidance-community',
      items: [
        'মতবিরোধে সংযম ও আলোচনা দিয়ে সমাধান করা',
        'সব বয়সের মানুষকে সম্মান ও সংগঠনের সিদ্ধান্তে অন্তর্ভুক্ত করা',
        'বিপদে স্থানীয় জনসম্পদ ও স্বেচ্ছাসেবী দল গঠন করা',
        'দরিদ্র, বৃদ্ধ ও অসহায় মানুষের পরিচর্যার ব্যবস্থা করা',
      ],
    },
  ]

  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">জীবন ও সমাজ</p><h1>ইসলাম ও <span>গ্রামীন উন্নয়ন</span></h1></div>
      </div>
      <section className="guidance-grid">
        {sections.map((section) => (
          <article className="guidance-card" key={section.title}>
            <div className={`guidance-icon ${section.tone}`}>{section.icon}</div>
            <h2>{section.title}</h2>
            <ul>
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </section>
    </>
  )
}

function MembersView({ members, total, category, setCategory, maritalStatus, setMaritalStatus, isAdmin, onAdd, onEdit, onDelete, onProfile }) {
  const categories = ['সব', 'সিনিয়র', 'বড়', 'সিনিয়র যুবক', 'জুনিয়র', 'কিশোর']
  const maritalStatuses = ['সব', 'বিবাহিত', 'অবিবাহিত']
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">গ্রামের সদস্য ডিরেক্টরি</p><h1>সকল <span>সদস্য</span></h1></div>{isAdmin && <button className="primary-button" onClick={onAdd}><Plus size={18} />নতুন সদস্য</button>}</div>
      <div className="filter-row">
        {categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
        <span className="result-count">{members.length} জন ({total} জনের মধ্যে)</span>
      </div>
      <div className="marital-filter">
        {maritalStatuses.map((item) => <button key={item} className={maritalStatus === item ? 'active' : ''} onClick={() => setMaritalStatus(item)}>{item}</button>)}
      </div>
      <section className="member-cards">
        {members.map((member) => (
          <article className="member-card" key={member.id} onClick={() => onProfile(member)} role="button" tabIndex={0}>
            {isAdmin && <div className="card-actions"><button onClick={(event) => { event.stopPropagation(); onEdit(member) }}><Pencil size={15} /></button><button onClick={(event) => { event.stopPropagation(); onDelete(member.id) }}><Trash2 size={15} /></button></div>}
            <MemberAvatar member={member} large />
            <h3>{member.name}</h3>
            <span className={`category-badge ${categoryStyle[member.category]}`}>{member.category}</span>
            <div className="card-details"><p><Phone size={15} />{member.phone}</p><p><MapPin size={15} />{member.village}</p><p><UserRound size={15} />{member.profession} • বয়স {member.age}</p><p className={`marital-status ${member.maritalStatus === 'বিবাহিত' ? 'married' : 'unmarried'}`}>{member.maritalStatus}</p></div>
          </article>
        ))}
      </section>
    </>
  )
}

function MemberAvatar({ member, large = false }) {
  if (member.photo) return <img className={`avatar ${large ? 'large' : ''}`} src={member.photo} alt={member.name} />
  return <div className={`avatar ${large ? 'large' : ''}`}>{initials(member.name)}</div>
}

function TeamsView({ teams, members, isAdmin, onAdd, setTeams }) {
  const removeTeam = (id) => {
    if (window.confirm('এই দলটি মুছে ফেলবেন?')) setTeams((items) => items.filter((team) => team.id !== id))
  }
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">খেলার আয়োজন</p><h1>গ্রামের <span>খেলার দল</span></h1></div>{isAdmin && <button className="primary-button" onClick={onAdd}><Plus size={18} />নতুন দল</button>}</div>
      <section className="team-grid">
        {teams.map((team) => (
          <article className="team-card" key={team.id}>
            <div className="team-header" style={{ background: team.color }}>
              <div className="team-logo"><Trophy size={24} /></div>
              {isAdmin && <button onClick={() => removeTeam(team.id)} aria-label="Delete team"><Trash2 size={16} /></button>}
            </div>
            <div className="team-body"><h2>{team.name}</h2><p>{team.sport}</p><div className="team-members">
              {team.members.slice(0, 5).map((id) => {
                const member = members.find((item) => item.id === id)
                return member ? <MemberAvatar key={id} member={member} /> : null
              })}
              {team.members.length > 5 && <div className="avatar more">+{team.members.length - 5}</div>}
            </div><strong>{team.members.length} জন সদস্য</strong></div>
          </article>
        ))}
      </section>
    </>
  )
}

function SettingsView({ memberCount, teamCount }) {
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">অ্যাডমিন প্যানেল</p><h1>অ্যাপ <span>সেটিংস</span></h1></div></div>
      <section className="settings-grid">
        <div className="panel settings-card creator-card"><h2>অ্যাপ ক্রিয়েটর</h2><div className="creator-profile"><img src={creatorPhoto} alt="MD AJMUL HASSAN" /><div><strong>MD AJMUL HASSAN</strong><span>অ্যাপ ক্রিয়েটর ও অ্যাডমিন</span></div></div></div>
        <div className="panel settings-card"><h2>গ্রামের তথ্য</h2><label>গ্রামের নাম<input defaultValue="সারুলিয়া মধ্যপাড়া সামাজিক যুব সংগঠন" /></label><label>উপজেলা / জেলা<input defaultValue="সোনারগাঁও, নারায়ণগঞ্জ" /></label><button className="primary-button"><Check size={17} />সংরক্ষণ করুন</button></div>
        <div className="panel settings-card"><h2>ডেটা সারসংক্ষেপ</h2><p>সদস্য: <strong>{memberCount}</strong></p><p>খেলার দল: <strong>{teamCount}</strong></p><p>ডেটা browser storage-এ সংরক্ষিত।</p></div>
      </section>
    </>
  )
}

function ProfileModal({ member, onClose }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal profile-modal">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
        <MemberAvatar member={member} large />
        <h2>{member.name}</h2>
        <span className={`category-badge ${categoryStyle[member.category]}`}>{member.category}</span>
        <div className="profile-details">
          <p><Phone size={17} /><span><small>মোবাইল নম্বর</small>{member.phone}</span></p>
          <p><MapPin size={17} /><span><small>পাড়া</small>{member.village}</span></p>
          <p><UserRound size={17} /><span><small>পেশা ও বয়স</small>{member.profession} • বয়স {member.age}</span></p>
          <p><ShieldCheck size={17} /><span><small>বৈবাহিক অবস্থা</small>{member.maritalStatus || 'বিবাহিত'}</span></p>
        </div>
        {member.phone && <a className="primary-button full profile-call" href={`tel:${member.phone}`}><Phone size={17} />কল করুন</a>}
      </section>
    </div>
  )
}

function LoginModal({ onClose, onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (username.trim().toLowerCase() === 'md ajmul hassan' && password === 'admin123') onLogin()
    else setError('শুধুমাত্র ক্রিয়েটরের অ্যাকাউন্ট দিয়ে প্রবেশ করা যাবে')
  }
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form className="modal login-modal" onSubmit={submit}>
        <button type="button" className="modal-close" onClick={onClose}><X size={19} /></button>
        <div className="login-icon"><ShieldCheck size={28} /></div><h2>ক্রিয়েটর লগইন</h2><p>শুধুমাত্র MD AJMUL HASSAN তথ্য পরিবর্তন করতে পারবেন</p>
        <label>ক্রিয়েটর নাম<input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="MD AJMUL HASSAN" autoFocus /></label>
        <label>পাসওয়ার্ড<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" /></label>
        {error && <span className="form-error">{error}</span>}
        <button className="primary-button full" type="submit">লগইন করুন</button>
      </form>
    </div>
  )
}

function MemberModal({ member, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '', phone: '', age: '', category: 'বড়', maritalStatus: 'অবিবাহিত', village: '', profession: '', photo: '', ...member,
  })
  const fileRef = useRef(null)
  const update = (key, value) => setForm((item) => ({ ...item, [key]: value }))
  const uploadPhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => update('photo', reader.result)
    reader.readAsDataURL(file)
  }
  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return
    onSave({ ...form, age: Number(form.age) || 0 })
  }
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form className="modal member-modal" onSubmit={submit}>
        <div className="modal-heading"><div><p className="eyebrow">{member.id ? 'তথ্য সম্পাদনা' : 'নতুন নিবন্ধন'}</p><h2>{member.id ? 'সদস্যের তথ্য' : 'সদস্য যোগ করুন'}</h2></div><button type="button" className="modal-close inline" onClick={onClose}><X size={19} /></button></div>
        <div className="photo-upload" onClick={() => fileRef.current?.click()}>
          {form.photo ? <img src={form.photo} alt="" /> : <><div><Plus size={21} /></div><span>ছবি যোগ করুন</span></>}
          <input ref={fileRef} type="file" accept="image/*" onChange={uploadPhoto} hidden />
        </div>
        <div className="form-grid">
          <label>নাম *<input value={form.name} onChange={(e) => update('name', e.target.value)} required placeholder="পূর্ণ নাম" /></label>
          <label>মোবাইল নম্বর<input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="01700-000000" /></label>
          <label>বয়স<input type="number" value={form.age} onChange={(e) => update('age', e.target.value)} placeholder="বয়স" /></label>
          <label>শ্রেণি<select value={form.category} onChange={(e) => update('category', e.target.value)}><option>সিনিয়র</option><option>বড়</option><option>সিনিয়র যুবক</option><option>জুনিয়র</option><option>কিশোর</option></select></label>
          <label>বৈবাহিক অবস্থা<select value={form.maritalStatus} onChange={(e) => update('maritalStatus', e.target.value)}><option>বিবাহিত</option><option>অবিবাহিত</option></select></label>
          <label>পাড়া<input value={form.village} onChange={(e) => update('village', e.target.value)} placeholder="যেমন: পূর্বপাড়া" /></label>
          <label>পেশা<input value={form.profession} onChange={(e) => update('profession', e.target.value)} placeholder="পেশা" /></label>
        </div>
        <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>বাতিল</button><button className="primary-button" type="submit"><Check size={17} />সংরক্ষণ করুন</button></div>
      </form>
    </div>
  )
}

function TeamModal({ members, onClose, onSave }) {
  const [form, setForm] = useState({ name: '', sport: 'ফুটবল', color: '#16a34a', members: [] })
  const toggleMember = (id) => setForm((item) => ({ ...item, members: item.members.includes(id) ? item.members.filter((memberId) => memberId !== id) : [...item.members, id] }))
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form className="modal team-modal" onSubmit={(event) => { event.preventDefault(); if (form.name) onSave(form) }}>
        <div className="modal-heading"><div><p className="eyebrow">নতুন দল</p><h2>খেলার দল তৈরি করুন</h2></div><button type="button" className="modal-close inline" onClick={onClose}><X size={19} /></button></div>
        <div className="form-grid"><label>দলের নাম<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="দলের নাম" /></label><label>খেলা<select value={form.sport} onChange={(e) => setForm({ ...form, sport: e.target.value })}><option>ফুটবল</option><option>ক্রিকেট</option><option>ভলিবল</option><option>কাবাডি</option></select></label></div>
        <label className="color-label">দলের রঙ<input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} /></label>
        <p className="select-title">সদস্য বেছে নিন</p>
        <div className="member-select">
          {members.map((member) => <button type="button" key={member.id} className={form.members.includes(member.id) ? 'selected' : ''} onClick={() => toggleMember(member.id)}><MemberAvatar member={member} /><span>{member.name}</span>{form.members.includes(member.id) && <Check size={16} />}</button>)}
        </div>
        <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>বাতিল</button><button className="primary-button" type="submit"><Check size={17} />দল তৈরি করুন</button></div>
      </form>
    </div>
  )
}

export default App
