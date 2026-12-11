import { useEffect, useRef, useState } from 'react'
import './App.css'

// Every page uses images imported only from its own dedicated asset folder.
// The Estate page uses estate/; The Interiors page uses mansion-interiors/.
import estate1 from './assets/estate/english-country-mansion.jpg'
import estate2 from './assets/estate/evening-mansion.jpg'
import estate3 from './assets/estate/foggy-exterior.jpg'
import estate4 from './assets/estate/estate-garden.jpg'
import estate5 from './assets/estate/vintage-fountain.jpg'
import interior1 from './assets/mansion-interiors/grand-staircase.jpg'
import interior2 from './assets/mansion-interiors/vinatage-drawing-room.jpg'
import interior3 from './assets/mansion-interiors/candlelit-library.jpg'
import interior4 from './assets/mansion-interiors/antique-bedroom.jpg'
import interior5 from './assets/mansion-interiors/long-corridors.jpg'

import summer1 from './assets/summer-chapter/english-garden.jpg'
import summer2 from './assets/summer-chapter/afternoon-sunlight.jpg'
import summer3 from './assets/summer-chapter/roses-and-flowers.jpg'
import summer4 from './assets/summer-chapter/vintage-fountain.jpg'
import summer5 from './assets/summer-chapter/estate-landscape.jpg'

import letter1 from './assets/letter-chapter/handwritten-letter.jpg'
import letter2 from './assets/letter-chapter/fountain-pen-and-ink.jpg'
import letter3 from './assets/letter-chapter/old-envelopes.jpg'
import letter4 from './assets/letter-chapter/antique-writing-desk.jpg'
import letter5 from './assets/letter-chapter/wax-seal.jpg'

import fall1 from './assets/the-fall/stormy-sky.jpg'
import fall2 from './assets/the-fall/empty-room.jpg'
import fall3 from './assets/the-fall/shadowy-hallway.jpg'
import fall4 from './assets/the-fall/dark-forest-path.jpg'
import fall5 from './assets/the-fall/rainy-windows.jpg'

import war1 from "./assets/the-war/1940's-european-street.jpg"
import war2 from './assets/the-war/vintage-railway-station.jpg'
import war3 from './assets/the-war/old-train.jpg'
import war4 from './assets/the-war/wartime-letter.jpg'
import war5 from './assets/the-war/wartime-landscape.jpg'

import confession1 from './assets/confession-and-ending/old-typewriter.jpg'
import confession2 from './assets/confession-and-ending/old-diary.jpg'
import confession3 from './assets/confession-and-ending/antique-manuscript.jpg'
import confession4 from './assets/confession-and-ending/candlelit-desk.jpg'
import confession5 from './assets/confession-and-ending/empty-english-gardern.jpg'

const estateImages = [
  { src: estate1, caption: 'The country manor' },
  { src: estate2, caption: 'The house at dusk' },
  { src: estate3, caption: 'The grounds in mist' },
  { src: estate4, caption: 'The old estate garden' },
  { src: estate5, caption: 'The stone fountain' },
]

const routes = [
  {
    id: 'interiors', number: '00', label: 'The Interiors', eyebrow: 'BEYOND THE FRONT DOORS',
    subtitle: 'Every room keeps a different kind of silence.',
    description: 'The staircase, drawing room, library and quiet bedrooms reveal the private world behind the manor doors. Candlelight settles into the woodwork, while the corridors seem to hold the footsteps of another time.',
    quote: 'A house is made of rooms; a home is made of what they remember.',
    images: [
      { src: interior1, caption: 'The grand staircase' }, { src: interior2, caption: 'The drawing room' },
      { src: interior3, caption: 'The candlelit library' }, { src: interior4, caption: 'The antique bedroom' },
      { src: interior5, caption: 'The long corridor' },
    ],
    infoTitle: 'The private world within the manor',
    info: 'The interiors reveal the character of the house from the inside. A grand staircase suggests family history and ceremony; the drawing room evokes gatherings; the library and bedroom offer quieter, more personal spaces. These rooms form the intimate setting in which the memories of the story unfold.',
    detail: 'INTERIOR ARCHIVE · STAIRCASE · DRAWING ROOM · LIBRARY · BEDROOM',
  },
  {
    id: 'summer', number: 'I', label: 'The Summer', eyebrow: 'THE FIRST MEMORY',
    subtitle: 'Before the silence, there was a summer that seemed endless.',
    description: 'The house stood beneath a pale golden sky. Roses climbed the old stone walls, the fountain whispered in the garden, and every afternoon felt as though it might last forever.',
    quote: 'An afternoon that would never return.',
    images: [
      { src: summer1, caption: 'The English garden' }, { src: summer2, caption: 'Afternoon sunlight' },
      { src: summer3, caption: 'Roses in bloom' }, { src: summer4, caption: 'The garden fountain' },
      { src: summer5, caption: 'Across the estate' },
    ],
    infoTitle: 'A season held in golden light',
    info: 'Summer is the world before it changes: long afternoons, warm stone, flowering paths and the quiet confidence that tomorrow will resemble today. This chapter introduces the estate as a place of beauty and possibility. Look closely at the gardens; they are the visual memory that later chapters will contrast with rain, distance and absence.',
    detail: 'VISUAL NOTES · SUNLIGHT · ROSES · GARDEN PATHS',
  },
  {
    id: 'letter', number: 'II', label: 'The Letter', eyebrow: 'A LETTER UNSENT',
    subtitle: 'Some words are too fragile to be spoken aloud.',
    description: 'On a writing desk beneath the window, a letter waited beside a fountain pen. A seal held its secret close. Outside, the wind moved softly through the trees.',
    quote: 'Ink remembers what the heart tries to forget.',
    images: [
      { src: letter1, caption: 'The handwritten letter' }, { src: letter2, caption: 'Pen and ink' },
      { src: letter3, caption: 'Old envelopes' }, { src: letter4, caption: 'The writing desk' },
      { src: letter5, caption: 'The wax seal' },
    ],
    infoTitle: 'The weight of words',
    info: 'A letter can preserve a thought, change the meaning of a moment, or carry a message far beyond the room where it was written. This chapter focuses on the intimate details of correspondence: paper, ink, handwriting, envelopes and the seal that keeps a private message closed. The objects become symbols of what is said, misunderstood or left unsaid.',
    detail: 'VISUAL NOTES · PAPER · INK · WAX · HANDWRITING',
  },
  {
    id: 'fall', number: 'III', label: 'The Fall', eyebrow: 'THE HOUSE FALLS QUIET',
    subtitle: 'And then, the world changed its colour.',
    description: 'Rain gathered against the glass. The corridors grew longer in the dark, and familiar rooms became places filled with echoes. Nothing was where it had been.',
    quote: 'Every silence has a beginning.',
    images: [
      { src: fall1, caption: 'A gathering storm' }, { src: fall2, caption: 'The empty room' },
      { src: fall3, caption: 'The shadowed hallway' }, { src: fall4, caption: 'The forest path' },
      { src: fall5, caption: 'Rain on the window' },
    ],
    infoTitle: 'When familiar places become strange',
    info: 'The visual language turns colder here. Empty rooms, storm clouds, dark woodland and rain-covered glass replace the warmth of the summer garden. The house is still standing, but its atmosphere has changed. This chapter is about the feeling of consequence: the moment when a place that once felt safe begins to hold uncomfortable memories.',
    detail: 'VISUAL NOTES · STORMS · SHADOWS · EMPTY ROOMS',
  },
  {
    id: 'war', number: 'IV', label: 'The War', eyebrow: 'A WORLD AT WAR',
    subtitle: 'Distance became a country of its own.',
    description: 'Stations filled with smoke and hurried footsteps. Trains carried strangers towards uncertain horizons. Letters crossed borders where voices could not.',
    quote: 'The world moved on. The past did not.',
    images: [
      { src: war1, caption: 'A European street' }, { src: war2, caption: 'The railway station' },
      { src: war3, caption: 'The old train' }, { src: war4, caption: 'A letter from afar' },
      { src: war5, caption: 'The wartime landscape' },
    ],
    infoTitle: 'A landscape changed by distance',
    info: 'The story moves beyond the estate into a wider, unsettled world. Railway platforms, old trains, unfamiliar streets and letters suggest separation and uncertainty. The imagery evokes a historical wartime atmosphere without presenting itself as a documentary record. It is a chapter about distance: between places, between people, and between the life once imagined and the life now being lived.',
    detail: 'VISUAL NOTES · RAILWAYS · LETTERS · DISTANT HORIZONS',
  },
  {
    id: 'confession', number: 'V', label: 'The Confession', eyebrow: 'WHAT REMAINS',
    subtitle: 'At last, the truth found a place to rest.',
    description: 'A diary lay open beside a candle. The old typewriter waited. Some stories are written to be remembered; others, because they cannot be undone.',
    quote: 'A lifetime can live inside a single sentence.',
    images: [
      { src: confession1, caption: 'The old typewriter' }, { src: confession2, caption: 'The diary' },
      { src: confession3, caption: 'The manuscript' }, { src: confession4, caption: 'The candlelit desk' },
      { src: confession5, caption: 'The garden remembered' },
    ],
    infoTitle: 'The truth takes written form',
    info: 'The objects return to the centre of the story: a typewriter, a diary, a manuscript and a desk lit by a single candle. Writing becomes an attempt to arrange memory into a story that can be understood. This chapter asks what a confession can offer, and whether telling the truth can change the past or only change how it is remembered.',
    detail: 'VISUAL NOTES · TYPEWRITER · DIARY · MANUSCRIPT',
  },
  {
    id: 'atonement', number: 'VI', label: 'Atonement', eyebrow: 'THE LAST PAGE',
    subtitle: 'Not every ending can repair what came before.',
    description: 'Morning returned to the empty garden. The house remained, holding every season within its walls. And somewhere, between memory and truth, the final page was turned.',
    quote: 'Some things are remembered. Some things are forgiven.',
    images: [
      { src: confession5, caption: 'The garden after the years' }, { src: confession3, caption: 'The final pages' },
      { src: confession2, caption: 'What was remembered' }, { src: confession4, caption: 'The last light' },
    ],
    infoTitle: 'The final page',
    info: 'The final chapter gathers the visual motifs of the journey: the garden, the written page, the diary and the last candle. It does not promise that every loss can be repaired. Instead, it leaves the visitor with a quieter question about memory, responsibility, forgiveness and the stories people leave behind.',
    detail: 'VISUAL NOTES · MEMORY · FORGIVENESS · THE LAST PAGE',
  },
]

function Gallery({ images, infoTitle, info, detail }) {
  const [selectedImage, setSelectedImage] = useState(null)
  const panelRef = useRef(null)

  const selectImage = (image, index) => {
    setSelectedImage({ ...image, index })
    window.setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
  }

  return (
    <>
      <div className="image-gallery">
        {images.map((image, index) => (
          <button
            className={`gallery-card ${selectedImage?.index === index ? 'selected' : ''}`}
            key={`${image.caption}-${index}`}
            type="button"
            onClick={() => selectImage(image, index)}
            aria-label={`View information about ${image.caption}`}
            aria-pressed={selectedImage?.index === index}
          >
            <img src={image.src} alt={image.caption} loading="lazy" />
            <span className="gallery-caption"><span>{String(index + 1).padStart(2, '0')}</span>{image.caption}</span>
            <span className="gallery-open-hint">VIEW DETAILS ↘</span>
          </button>
        ))}
      </div>

      {selectedImage && (
        <section className="information-panel image-detail-panel" ref={panelRef} aria-live="polite">
          <div className="detail-image-wrap">
            <img src={selectedImage.src} alt={selectedImage.caption} className="detail-image" />
            <span className="detail-image-number">{String(selectedImage.index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
          </div>
          <div className="detail-copy">
            <button
              className="detail-close"
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image information"
              title="Close details"
            >
              × <span>CLOSE</span>
            </button>
            <p className="overline">FIELD NOTES · SELECTED IMAGE</p>
            <p className="detail-context">{infoTitle}</p>
            <div className="info-mark">✦</div>
            <h3>{selectedImage.caption}</h3>
            <p className="info-copy">{info}</p>
            <div className="info-rule" />
            <p className="info-detail">{detail}</p>
            <p className="detail-instruction">SELECT ANOTHER IMAGE TO EXPLORE ITS STORY</p>
          </div>
        </section>
      )}
    </>
  )
}

export default function App() {
  const audioRef = useRef(null)
  const [entered, setEntered] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [activeRoute, setActiveRoute] = useState('estate')
  const [audioError, setAudioError] = useState(false)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = true
      audioRef.current.volume = 0.38
      audioRef.current.muted = !soundOn
    }
  }, [soundOn])

  // Navigation changes the active page instead of scrolling through all pages.
  // This keeps images from other folders out of the currently displayed page.
  const goTo = (id) => {
    setActiveRoute(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const enterEra = async () => {
    setEntered(true)
    window.setTimeout(() => goTo('estate'), 80)
    if (audioRef.current && soundOn) {
      try {
        audioRef.current.currentTime = 0
        await audioRef.current.play()
        setAudioError(false)
      } catch {
        setAudioError(true)
      }
    }
  }

  const toggleSound = async () => {
    const next = !soundOn
    setSoundOn(next)
    if (!audioRef.current) return
    if (next && entered) {
      try {
        audioRef.current.muted = false
        await audioRef.current.play()
        setAudioError(false)
      } catch {
        setAudioError(true)
      }
    } else {
      audioRef.current.muted = true
    }
  }

  return (
    <main className="atonement-app">
      <audio ref={audioRef} src="/audio/audio.mp3" preload="auto" loop />

      {!entered ? (
        <section className="opening-screen">
          <div className="opening-image" style={{ backgroundImage: `url(${estate3})` }} />
          <div className="opening-image opening-image-second" style={{ backgroundImage: `url(${estate2})` }} />
          <div className="opening-vignette" />
          <div className="film-grain" />
          <div className="opening-topline"><span>AN ORIGINAL CINEMATIC STORY</span><span>THE ENGLISH COUNTRYSIDE · 1930s</span></div>
          <div className="opening-content">
            <p className="overline reveal reveal-one">A TALE OF MEMORY · SILENCE · TIME</p>
            <div className="title-rule" />
            <h1 className="main-title reveal reveal-two">ATONEMENT</h1>
            <p className="opening-tagline reveal reveal-three">Some stories never leave the walls that witnessed them.</p>
            <button className="enter-button reveal reveal-four" onClick={enterEra}>✦ &nbsp; ENTER THE ERA &nbsp; ↗</button>
            <p className="opening-footnote reveal reveal-four">BEST EXPERIENCED WITH SOUND</p>
          </div>
          <div className="opening-bottom"><span>THE HOUSE</span><span>THE YEARS</span><span>THE THINGS LEFT UNSAID</span></div>
        </section>
      ) : (
        <>
          <header className="story-header">
            <button className="wordmark" onClick={() => goTo('estate')}>ATONEMENT<span>.</span></button>
            <nav className="chapter-nav" aria-label="Story routes">
              <button className={`nav-item ${activeRoute === 'estate' ? 'active' : ''}`} onClick={() => goTo('estate')}>THE ESTATE</button>
              {routes.map((route) => (
                <button key={route.id} className={`nav-item ${activeRoute === route.id ? 'active' : ''}`} onClick={() => goTo(route.id)}>
                  <span>{route.number}</span> {route.label.toUpperCase()}
                </button>
              ))}
            </nav>
            <button className="sound-button" onClick={toggleSound}>
              <span className={`sound-bars ${soundOn ? 'playing' : ''}`}><i /><i /><i /><i /></span>
              {soundOn ? 'SOUND ON' : 'SOUND OFF'}
            </button>
          </header>

          {activeRoute === 'estate' ? (
            <div className="route-page estate-page" key="estate">
              <section className="estate-route">
                <div className="estate-backdrop" />
                <div className="route-copy">
                  <p className="overline">PROLOGUE · THE HOUSE · THE YEARS</p>
                  <h2>Every house<br /><em>keeps a secret.</em></h2>
                  <p>And this one has kept its own for far too long.</p>
                  <button className="continue-button" onClick={() => goTo('interiors')}>EXPLORE THE INTERIORS <span>↓</span></button>
                </div>
                <span className="scene-index">THE ESTATE / 00</span>
              </section>

              <section className="route-gallery estate-gallery">
                <div className="section-heading">
                  <p className="overline">THE HOUSE AND ITS GROUNDS</p>
                  <h2>The <em>Estate</em></h2>
                  <p>Exterior views of the manor and its grounds.</p>
                </div>
                <Gallery
                  images={estateImages}
                  infoTitle="A house that keeps its own history"
                  info="The estate is introduced through its exterior architecture and grounds: the country manor, its evening silhouette, mist-covered surroundings, garden and stone fountain. This page contains only photographs from the estate archive. For the rooms inside the manor, visit The Interiors page."
                  detail="ESTATE ARCHIVE · MANOR EXTERIORS · GROUNDS · GARDENS"
                />
              </section>
            </div>
          ) : (
            (() => {
              const route = routes.find((item) => item.id === activeRoute)
              const index = routes.findIndex((item) => item.id === activeRoute)
              if (!route) return null
              return (
                <div className={`route-page story-route route-${route.id}`} key={route.id}>
                  <div className="route-hero">
                    <div className="route-hero-image" style={{ backgroundImage: `url(${route.images[0].src})` }} />
                    <div className="route-hero-shade" />
                    <div className="route-copy chapter-copy">
                      <p className="overline">{route.eyebrow}</p>
                      <span className="chapter-number">{route.number}</span>
                      <h2>{route.label}</h2>
                      <p className="route-subtitle">{route.subtitle}</p>
                      <div className="small-rule" />
                      <p className="route-description">{route.description}</p>
                      <p className="chapter-quote">“{route.quote}”</p>
                      <button className="continue-button" onClick={() => goTo(index < routes.length - 1 ? routes[index + 1].id : 'estate')}>
                        {index < routes.length - 1 ? 'NEXT CHAPTER' : 'RETURN TO THE ESTATE'} <span>{index < routes.length - 1 ? '→' : '↑'}</span>
                      </button>
                    </div>
                    <span className="scene-index">CHAPTER / {String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="route-gallery">
                    <div className="section-heading">
                      <p className="overline">VISUAL ARCHIVE · CHAPTER {route.number}</p>
                      <h2>Scenes from <em>{route.label}</em></h2>
                      <p>Only images from this page's dedicated archive folder are shown here.</p>
                    </div>
                    <Gallery
                      images={route.images}
                      infoTitle={route.infoTitle}
                      info={route.info}
                      detail={route.detail}
                    />
                  </div>
                </div>
              )
            })()
          )}

          <footer className="story-footer">
            <p className="overline">THE END IS ONLY ANOTHER MEMORY</p>
            <h2>Some stories<br /><em>stay with us.</em></h2>
            <div className="footer-line" />
            <button className="return-button" onClick={() => goTo('estate')}>RETURN TO THE BEGINNING ↑</button>
            <span>ATONEMENT · AN ORIGINAL CINEMATIC EXPERIENCE, CREATED BY AKASH KUMAR.</span>
          </footer>
          <button className="floating-sound" onClick={toggleSound} aria-label={soundOn ? 'Mute music' : 'Enable music'}>{soundOn ? '♫' : '♪'}</button>
          {audioError && <div className="audio-notice">Place your soundtrack at <b>public/audio/audio.mp3</b>. Music begins when you enter.</div>}
        </>
      )}
    </main>
  )
}
