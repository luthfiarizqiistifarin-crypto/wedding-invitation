import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MapPin, Music2, Pause, Play, Copy, Heart, Menu, X, ArrowUpRight, CalendarDays, Clock3, Check } from 'lucide-react'
import './style.css'
import { wedding } from './weddingData'

function App() {
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [copied, setCopied] = useState(false)
  const [rsvpSent, setRsvpSent] = useState(false)
  const [form, setForm] = useState({ name: '', guests: '1', attendance: 'Hadir', menu: 'Tidak ada pilihan', message: '' })
  const [timeLeft, setTimeLeft] = useState({ days: '000', hours: '00', minutes: '00', seconds: '00' })

  const couple = `${wedding.bride.shortName} & ${wedding.groom.shortName}`
  const dateLabel = wedding.date.display
  const navItems = [['Mempelai', '#couple'], ['Cerita', '#story'], ['Acara', '#event'], ['Galeri', '#gallery'], ['RSVP', '#rsvp']]

  useEffect(() => {
    const target = new Date(wedding.date.iso).getTime()
    const tick = () => {
      const diff = Math.max(0, target - Date.now())
      const pad = n => String(n).padStart(2, '0')
      setTimeLeft({
        days: String(Math.floor(diff / 86400000)).padStart(3, '0'),
        hours: pad(Math.floor(diff % 86400000 / 3600000)),
        minutes: pad(Math.floor(diff % 3600000 / 60000)),
        seconds: pad(Math.floor(diff % 60000 / 1000))
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) }
    }), { threshold: 0.12 })
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [opened])

  const openMusic = async () => {
    const audio = document.getElementById('wedding-audio')
    if (!wedding.musicUrl) { alert('Tambahkan URL musik pada src/weddingData.js untuk mengaktifkan musik.'); return }
    try {
      if (musicOn) { audio.pause(); setMusicOn(false) }
      else { await audio.play(); setMusicOn(true) }
    } catch { alert('Musik tidak dapat diputar. Periksa URL file musik.'); }
  }

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(wedding.gift.accountNumber)
      setCopied(true); setTimeout(() => setCopied(false), 1800)
    } catch { alert(`Nomor rekening: ${wedding.gift.accountNumber}`) }
  }

  const submitRSVP = e => {
    e.preventDefault()
    const msg = `RSVP ${couple}%0ANama: ${encodeURIComponent(form.name)}%0AJumlah: ${form.guests}%0AKehadiran: ${form.attendance}%0AMenu: ${encodeURIComponent(form.menu)}%0AUcapan: ${encodeURIComponent(form.message || '-')}`
    if (wedding.rsvpWhatsApp) window.open(`https://wa.me/${wedding.rsvpWhatsApp}?text=${msg}`, '_blank', 'noopener,noreferrer')
    else if (wedding.googleFormUrl) window.open(wedding.googleFormUrl, '_blank', 'noopener,noreferrer')
    else { setRsvpSent(true); }
  }

  const scrollTo = id => { setMobileMenu(false); document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return <>
    {!opened && <div className="cover-screen">
      <div className="cover-photo" />
      <div className="cover-content">
        <span className="eyebrow light">THE WEDDING OF</span>
        <h1>{wedding.bride.shortName}<em> & </em>{wedding.groom.shortName}</h1>
        <div className="cover-rule" />
        <p className="cover-date">{wedding.date.short}</p>
        <p className="cover-to">Kepada Yth. Bapak/Ibu/Saudara/i</p>
        <p className="guest-name">{new URLSearchParams(location.search).get('to') || 'Tamu Undangan'}</p>
        <button className="btn btn-ivory" onClick={() => setOpened(true)}>BUKA UNDANGAN <ArrowUpRight size={15}/></button>
      </div>
      <span className="cover-foot">A CELEBRATION OF LOVE · {wedding.date.year}</span>
    </div>}

    <header className="site-header">
      <button className="monogram" onClick={() => scrollTo('#home')}>{wedding.bride.shortName[0]} <i>&</i> {wedding.groom.shortName[0]}</button>
      <nav className="desktop-nav">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <div className="header-actions">
        <button className="icon-button" onClick={openMusic} aria-label="Musik">{musicOn ? <Pause size={16}/> : <Music2 size={16}/>}</button>
        <button className="icon-button mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">{mobileMenu ? <X/> : <Menu/>}</button>
      </div>
      {mobileMenu && <nav className="mobile-nav">{navItems.map(([label, href]) => <a key={href} href={href} onClick={e => {e.preventDefault();scrollTo(href)}}>{label}</a>)}</nav>}
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-shade" />
        <div className="hero-inner reveal">
          <span className="eyebrow light">WE ARE GETTING MARRIED</span>
          <h2>{wedding.bride.shortName}<em> & </em>{wedding.groom.shortName}</h2>
          <p>{dateLabel}</p>
          <a className="scroll-cue" href="#couple">SCROLL TO DISCOVER <span>↓</span></a>
        </div>
        <span className="hero-index">A DAY TO REMEMBER — 01</span>
      </section>

      <section className="intro section" id="couple">
        <div className="section-meta">01 / THE COUPLE</div>
        <div className="center-heading reveal"><span className="eyebrow">TOGETHER WITH OUR FAMILIES</span><h2>Two souls,<br/><i>one beautiful story.</i></h2><p>Dengan penuh rasa syukur, kami mengundang Anda untuk menjadi bagian dari hari istimewa kami.</p></div>
        <div className="couple-pair">
          <article className="person reveal">
            <div className="portrait bride-photo" style={{backgroundImage:`url("${wedding.bride.photo}")`}} />
            <span className="eyebrow">THE BRIDE</span><h3>{wedding.bride.fullName}</h3><p>{wedding.bride.parents}</p>{wedding.bride.social && <small>{wedding.bride.social}</small>}
          </article>
          <div className="couple-symbol reveal">&</div>
          <article className="person reveal">
            <div className="portrait groom-photo" style={{backgroundImage:`url("${wedding.groom.photo}")`}} />
            <span className="eyebrow">THE GROOM</span><h3>{wedding.groom.fullName}</h3><p>{wedding.groom.parents}</p>{wedding.groom.social && <small>{wedding.groom.social}</small>}
          </article>
        </div>
        <div className="verse reveal"><span>“</span><p>{wedding.verse.text}</p><small>{wedding.verse.source}</small></div>
      </section>

      <section className="story section" id="story">
        <div className="section-meta">02 / OUR STORY</div>
        <div className="story-top reveal"><div><span className="eyebrow">A LITTLE JOURNEY</span><h2>It was always<br/><i>you.</i></h2></div><p>{wedding.story.intro}</p></div>
        <div className="story-timeline">
          {wedding.story.milestones.map((item, i) => <article className="milestone reveal" key={item.title}>
            <div className="milestone-image" style={{backgroundImage:`url("${item.photo}")`}} />
            <div className="milestone-copy"><span className="eyebrow">{item.date}</span><h3>{item.title}</h3><p>{item.description}</p></div>
          </article>)}
        </div>
      </section>

      <section className="countdown-band">
        <span className="eyebrow light">COUNTING DOWN TO FOREVER</span><h2>The day we say <i>“I do”</i></h2>
        <div className="countdown">
          {Object.entries(timeLeft).map(([label, value], i) => <React.Fragment key={label}><div><strong>{value}</strong><span>{label.toUpperCase()}</span></div>{i !== 3 && <b>:</b>}</React.Fragment>)}
        </div><p className="countdown-date">{wedding.date.countdown}</p>
      </section>

      <section className="event section" id="event">
        <div className="section-meta">03 / SAVE THE DATE</div>
        <div className="center-heading reveal"><span className="eyebrow">JOIN OUR CELEBRATION</span><h2>With joy in our hearts,<br/><i>we invite you.</i></h2></div>
        <div className="event-cards">
          {wedding.events.map((event, i) => <article className="event-card reveal" key={event.title}>
            <span className="event-number">0{i+1}</span><span className="eyebrow">{event.kicker}</span><h3>{event.title}</h3><div className="fine-rule"/>
            <p><CalendarDays size={15}/>{event.date}</p><p><Clock3 size={15}/>{event.time}</p><p className="event-place"><MapPin size={15}/><span>{event.venue}<small>{event.address}</small></span></p>
            <a className="under-link" href={event.mapUrl} target="_blank" rel="noreferrer">VIEW LOCATION <ArrowUpRight size={14}/></a>
          </article>)}
        </div>
        <div className="timeline-agenda reveal"><span className="eyebrow">THE WEDDING DAY</span><h3>Order of the day</h3><div className="agenda-list">{wedding.agenda.map((a,i)=><div className="agenda-row" key={i}><time>{a.time}</time><span>{a.title}</span><small>{a.note}</small></div>)}</div></div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-meta">04 / THE GALLERY</div>
        <div className="gallery-heading reveal"><div><span className="eyebrow">THROUGH OUR LENS</span><h2>Little pieces<br/><i>of forever.</i></h2></div><p>Some moments deserve<br/>to be kept forever.</p></div>
        <div className="gallery-grid">
          {wedding.gallery.map((src,i)=><button className={`gallery-photo photo-${i+1} reveal`} key={src} style={{backgroundImage:`url("${src}")`}} onClick={()=>setLightbox(src)} aria-label={`Buka foto ${i+1}`}/>)}
        </div>
        <p className="gallery-footnote">A COLLECTION OF OUR FAVORITE MOMENTS</p>
      </section>

      <section className="dress section">
        <div className="section-meta">05 / DRESS CODE</div><div className="center-heading reveal"><span className="eyebrow">A NOTE FOR OUR GUESTS</span><h2>Dress with <i>love.</i></h2><p>{wedding.dressCode.note}</p></div>
        <div className="swatches reveal">{wedding.dressCode.colors.map(c=><div key={c.hex}><span style={{background:c.hex}}/><small>{c.name}</small></div>)}</div>
      </section>

      <section className="rsvp section" id="rsvp">
        <div className="section-meta light-meta">06 / KINDLY RESPOND</div>
        <div className="rsvp-layout"><div className="rsvp-intro reveal"><span className="eyebrow light">YOUR PRESENCE MEANS THE WORLD</span><h2>Will you<br/><i>be there?</i></h2><p>Kehadiran dan doa restu Anda merupakan kebahagiaan bagi kami.</p></div>
          <form className="rsvp-form reveal" onSubmit={submitRSVP}>
            <label>Nama lengkap<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama Anda"/></label>
            <div className="form-row"><label>Jumlah tamu<select value={form.guests} onChange={e=>setForm({...form,guests:e.target.value})}><option value="1">1 orang</option><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option></select></label><label>Konfirmasi<select value={form.attendance} onChange={e=>setForm({...form,attendance:e.target.value})}><option>Hadir</option><option>Tidak hadir</option></select></label></div>
            {wedding.menuOptions?.length > 0 && <label>Pilihan menu<select value={form.menu} onChange={e=>setForm({...form,menu:e.target.value})}>{wedding.menuOptions.map(m=><option key={m}>{m}</option>)}</select></label>}
            <label>Ucapan & doa<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tuliskan doa terbaik Anda..."/></label>
            <button className="btn btn-ivory" type="submit">KIRIM KONFIRMASI <ArrowUpRight size={15}/></button>
            {rsvpSent && <p className="success-note"><Check size={15}/> Data terisi. Tambahkan nomor WhatsApp atau URL Google Form pada weddingData.js untuk mengirim RSVP.</p>}
            <small className="form-note">Konfirmasi akan diarahkan ke WhatsApp atau Google Form sesuai pengaturan.</small>
          </form>
        </div>
      </section>

      <section className="gift section">
        <div className="section-meta">07 / WEDDING GIFT</div><div className="center-heading reveal"><span className="eyebrow">YOUR PRESENCE IS THE BEST PRESENT</span><h2>A little gift,<br/><i>a lot of love.</i></h2><p>{wedding.gift.message}</p></div>
        <div className="gift-options reveal">
          <div className="bank-card"><span className="eyebrow">BANK TRANSFER</span><h3>{wedding.gift.bank}</h3><strong>{wedding.gift.accountNumber}</strong><p>{wedding.gift.accountOwner}</p><button className="copy-btn" onClick={copyAccount}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'TERSALIN' : 'SALIN NOMOR REKENING'}</button></div>
          {wedding.gift.qrisImage && <div className="qris-card"><span className="eyebrow">SCAN TO SEND LOVE</span><img src={wedding.gift.qrisImage} alt="QRIS wedding gift"/><p>Scan QRIS untuk mengirim hadiah.</p></div>}
        </div>
      </section>

      <section className="location section">
        <div className="section-meta">08 / FIND US</div><div className="location-layout reveal"><div><span className="eyebrow">CELEBRATE WITH US</span><h2>Meet us<br/><i>there.</i></h2><h3>{wedding.location.name}</h3><p>{wedding.location.address}</p><a className="under-link" href={wedding.location.mapUrl} target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowUpRight size={14}/></a></div><div className="map-frame"><iframe title="Lokasi acara" src={wedding.location.embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div>
      </section>

      <footer className="closing">
        <div className="closing-bg"/>
        <div className="closing-content reveal"><span className="eyebrow light">THE BEGINNING OF OUR FOREVER</span><h2>We can't wait<br/>to celebrate <i>with you.</i></h2><p>{couple}</p><span className="closing-date">{wedding.date.short}</span><div className="closing-line"/><small>Thank you for being part of our story.</small></div>
        <div className="footer-credit">MADE WITH LOVE · {wedding.date.year}</div>
      </footer>
    </main>
    <audio id="wedding-audio" src={wedding.musicUrl || undefined} loop />
    {lightbox && <div className="lightbox" onClick={()=>setLightbox(null)}><button aria-label="Tutup" onClick={()=>setLightbox(null)}>×</button><img src={lightbox} alt="Foto prewedding"/></div>}
  </>
}

createRoot(document.getElementById('root')).render(<App/>)
