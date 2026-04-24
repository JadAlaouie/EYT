import { useEffect, useState } from 'react'
import './App.css'

const locationSegment = 'location'
const storySegment = 'story'
const mapsPageUrl =
  'https://google.com/maps/place/EYT+burger/@33.8644047,35.4891363,6546m/data=!3m1!1e3!4m6!3m5!1s0x151f171389e60ec1:0x4d22ef939a4e38cd!8m2!3d33.8525489!4d35.5461146!16s%2Fg%2F11yjg1f48q?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D'
const mapsEmbedUrl = 'https://www.google.com/maps?q=33.8525489,35.5461146(EYT%20Burger)&z=15&output=embed'
const orderWhatsAppUrl = 'https://wa.me/96176358448?text=hi'

type RouteKey = 'home' | 'location' | 'story'

const trimTrailingSlashes = (pathname: string) => pathname.replace(/\/+$/, '')
const splitPathname = (pathname: string) => trimTrailingSlashes(pathname).split('/').filter(Boolean)

const resolveRoute = (pathname: string): RouteKey => {
  const lastSegment = splitPathname(pathname).at(-1)?.toLowerCase()

  if (lastSegment === locationSegment) {
    return 'location'
  }

  if (lastSegment === storySegment) {
    return 'story'
  }

  return 'home'
}

const resolveBasePath = (pathname: string, route: RouteKey) => {
  const segments = splitPathname(pathname)
  const baseSegments = route === 'home' ? segments : segments.slice(0, -1)
  return baseSegments.length > 0 ? `/${baseSegments.join('/')}` : ''
}

const buildPath = (basePath: string, leaf?: string) => {
  const normalizedBasePath = basePath.replace(/\/+$/, '')

  if (!leaf) {
    return normalizedBasePath ? `${normalizedBasePath}/` : '/'
  }

  const normalizedLeaf = leaf.replace(/^\/+/, '')
  return normalizedBasePath ? `${normalizedBasePath}/${normalizedLeaf}` : `/${normalizedLeaf}`
}

const storyValues = [
  {
    label: 'Ingredient Standard',
    title: 'Premium Meat, Honest Ingredients',
    copy: 'Everything starts with quality meat, careful sourcing, and preparation that respects the product.',
    image: 'brand/lettucebelean.jpg',
    alt: 'EYT premium burger close-up',
  },
  {
    label: 'Menu Discipline',
    title: 'Fewer Items, Better Execution',
    copy: 'The menu stays focused so every burger, sandwich, and side earns its place through consistency.',
    image: 'brand/eyt12.png',
    alt: 'EYT signature burger',
  },
  {
    label: 'Dining Experience',
    title: 'Relaxed, Modern, Welcoming',
    copy: 'EYT was designed to feel elevated without losing the ease and comfort of a neighborhood favorite.',
    image: 'brand/caricature3.png',
    alt: 'EYT dining room',
  },
]

const storyApproach = [
  'Premium cuts and high-quality ingredients',
  'A menu designed for health-conscious food lovers',
  'A balanced dine-in experience that feels casual, modern, and welcoming',
  'Fries finished with a beef tallow blend for deeper flavor and authenticity',
  'A disciplined process focused on fewer items and better execution',
]

const storySignatures = ['Rib-Eye Steak Sandwich', 'Wagyu Burger', 'Classic Burger', 'Brisket Burger']

type MenuItem = {
  name: string
}

type MenuCategory = {
  title: string
  note?: string
  items: MenuItem[]
}

const menuCategories: MenuCategory[] = [
  {
    title: 'Beef Burgers',
    note: 'All burgers are served with EYT supreme tallow fries.',
    items: [
      { name: 'Back To Basics Meat' },
      { name: 'Cheese Me Up' },
      { name: 'The Bacon & Egg Special' },
      { name: 'Lettuce Be Lean' },
      { name: 'Wild at Heart' },
      { name: 'The Truffle Melt' },
    ],
  },
  {
    title: 'Must Try',
    items: [
      { name: 'Smokehouse Burger' },
      { name: 'The Grand Wagyu' },
      { name: 'The Heavy Lifter' },
      { name: 'Eyt Small Bites' },
      { name: 'The Party Box' },
    ],
  },
  {
    title: 'Chicken Burgers',
    items: [
      { name: 'Back To Basics Chicken' },
      { name: "Chicken n' Cheese" },
      { name: 'The Hearty Chicken Melt' },
      { name: 'The Avo Chick' },
    ],
  },
  {
    title: 'Sandwiches',
    items: [
      { name: 'The Ultimate Steak Melt' },
      { name: 'The Ribeye Deluxe' },
      { name: 'The Chicken Deluxe' },
    ],
  },
  {
    title: 'Frankfurters',
    items: [
      { name: 'The Melted Wagyu Frank' },
      { name: 'The Spiced Wagyu Frank' },
    ],
  },
  {
    title: 'Appetizers',
    items: [
      { name: 'Eyt Supreme Tallow Fries' },
      { name: 'Loaded Chicken Fries' },
      { name: 'Brisket Loaded Party' },
    ],
  },
  {
    title: 'Salads',
    note: 'Dressing: Balsamic, Lemon Mayo, or Lemon Mustard.',
    items: [
      { name: 'Chicken Power Bowl' },
      { name: 'Beef Power Bowl' },
    ],
  },
  {
    title: 'Add Ons',
    items: [
      { name: 'Coleslaw' },
      { name: 'Fried Mozzarella (1 piece)' },
      { name: 'Smashed Meat (90g)' },
      { name: 'Cheddar Slice (10g)' },
      { name: 'Chicken Breast (120g)' },
      { name: 'Brisket (100g)' },
      { name: 'Black Angus Meat (150g)' },
      { name: 'Bacon (40g)' },
      { name: 'Eggs (1 piece)' },
    ],
  },
  {
    title: 'Desserts',
    items: [
      { name: 'Merry Cream Cone' },
      { name: 'Merry Cream Small Cup' },
      { name: 'Merry Cream Big Cup' },
    ],
  },
  {
    title: 'Refreshers',
    items: [
      { name: 'Soft Drinks' },
      { name: 'Small Water' },
      { name: 'Large Water' },
      { name: 'Sparkling Water' },
      { name: 'Juice' },
      { name: 'Ice Tea' },
      { name: 'Red Bull' },
      { name: 'Almaza' },
      { name: 'Almaza Light' },
      { name: 'Almaza Rose' },
      { name: 'Coffee Frappe' },
    ],
  },
  {
    title: 'Shakes & Smoothies',
    items: [
      { name: 'Chocolate Shake' },
      { name: 'Vanilla Shake' },
      { name: 'Strawberry Shake' },
      { name: 'Mango' },
      { name: 'Strawberry' },
      { name: 'Mango-Strawberry' },
    ],
  },
]

const menuItemDescriptions: Record<string, string> = {
  'Back To Basics Meat': 'Single smashed beef patty with house sauce and classic garnish.',
  'Cheese Me Up': 'Juicy beef burger layered with melted cheddar and signature sauce.',
  'The Bacon & Egg Special': 'Smashed beef burger topped with crispy bacon and a fried egg.',
  'Lettuce Be Lean': 'A lighter beef option with crisp lettuce and fresh tomato.',
  'Wild at Heart': 'Bold beef burger with punchy flavors and a smoky finish.',
  'The Truffle Melt': 'Smashed beef burger finished with truffle mayo and melted cheese.',
  'Smokehouse Burger': 'Brisket (slow cooked), coleslaw, red onion, coriander, yellow sauce, special sauce, and BBQ.',
  'The Grand Wagyu': 'Wagyu patty 200g with wagyu sauce.',
  'The Heavy Lifter': '270g beef smashed patties, dill pickles, cheddar cheese, special sauce, and potato bun.',
  'Eyt Small Bites': '4 mini beef burgers and 4 mini chicken burgers.',
  'The Party Box':
    "Cheese Me Up, Wild at Heart, Back To Basics Chicken, Chicken n' Cheese, fries, BBQ, cheddar cheese, special sauce, and ketchup.",
  'Back To Basics Chicken': 'Crispy chicken burger with lettuce and classic house sauce.',
  "Chicken n' Cheese": 'Chicken burger with melted cheese and creamy signature dressing.',
  'The Hearty Chicken Melt': 'Crispy chicken with melted cheese and savory toppings.',
  'The Avo Chick': 'Chicken burger with avocado for a fresh and creamy bite.',
  'The Ultimate Steak Melt': 'Tender steak sandwich with melted cheese and grilled onions.',
  'The Ribeye Deluxe': 'Ribeye sandwich loaded with premium toppings and rich flavor.',
  'The Chicken Deluxe': 'Upgraded chicken sandwich with layered textures and sauce.',
  'The Melted Wagyu Frank': 'Wagyu frankfurter finished with melted cheese and house condiments.',
  'The Spiced Wagyu Frank': 'Wagyu frank with spicy kick and balanced toppings.',
  'Eyt Supreme Tallow Fries': 'Crispy fries cooked in a beef tallow blend.',
  'Loaded Chicken Fries': 'Tallow fries topped with chicken, cheese, and sauce.',
  'Brisket Loaded Party': 'Loaded fries topped with brisket and bold house flavors.',
  'Chicken Power Bowl': 'Fresh greens with chicken and your choice of dressing.',
  'Beef Power Bowl': 'Fresh greens topped with beef and your preferred dressing.',
  Coleslaw: 'Crunchy and creamy slaw, ideal as a side.',
  'Fried Mozzarella (1 piece)': 'Golden fried mozzarella with a soft melty center.',
  'Smashed Meat (90g)': 'Extra 90g smashed beef patty add-on.',
  'Cheddar Slice (10g)': 'Extra cheddar slice to level up your sandwich.',
  'Chicken Breast (120g)': 'Add a 120g chicken breast portion.',
  'Brisket (100g)': 'Extra 100g brisket add-on.',
  'Black Angus Meat (150g)': 'Premium 150g Black Angus beef add-on.',
  'Bacon (40g)': 'Crispy bacon add-on for extra flavor.',
  'Eggs (1 piece)': 'One fried egg add-on.',
  'Merry Cream Cone': 'Soft-serve in a crisp cone.',
  'Merry Cream Small Cup': 'Small cup of creamy soft-serve.',
  'Merry Cream Big Cup': 'Large cup of creamy soft-serve.',
  'Soft Drinks': 'Chilled carbonated soft drink selection.',
  'Small Water': 'Still water, small bottle.',
  'Large Water': 'Still water, large bottle.',
  'Sparkling Water': 'Refreshing carbonated mineral water.',
  Juice: 'Fruit juice selection served cold.',
  'Ice Tea': 'House iced tea, lightly sweet and refreshing.',
  'Red Bull': 'Energy drink served chilled.',
  Almaza: 'Classic Almaza lager beer.',
  'Almaza Light': 'Lighter Almaza option with crisp finish.',
  'Almaza Rose': 'Almaza Rose with a smooth fruity profile.',
  'Coffee Frappe': 'Blended iced coffee drink with creamy texture.',
  'Chocolate Shake': 'Creamy chocolate milkshake.',
  'Vanilla Shake': 'Classic vanilla milkshake.',
  'Strawberry Shake': 'Fresh strawberry milkshake.',
  Mango: 'Mango smoothie with tropical sweetness.',
  Strawberry: 'Strawberry smoothie with bright fruit flavor.',
  'Mango-Strawberry': 'Mixed mango and strawberry smoothie.',
}

const shakesAndSmoothiesItems =
  menuCategories.find(category => category.title === 'Shakes & Smoothies')?.items ?? []

function LocationPage({ homeHref, asset }: { homeHref: string; asset: (relativePath: string) => string }) {
  return (
    <main className="location-page">
      <a href={homeHref} className="back-home-btn">
        Back Home
      </a>

      <section className="location-layout">
        <div className="location-banner-wrap">
          <img src={asset('brand/int1.jpeg')} alt="EYT Burger interior" className="location-banner" />
          <div className="location-banner-overlay" />
          <img src={asset('brand/logo-amber.png')} alt="EYT logo" className="location-brand-logo" />
        </div>

        <div className="location-map-wrap">
          <iframe
            title="EYT Burger Location"
            src={mapsEmbedUrl}
            className="location-map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="open-map-link" href={mapsPageUrl} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
        </div>
      </section>
    </main>
  )
}

function StoryContent({
  showTopbar,
  showFooter,
  homeHref,
  asset,
}: {
  showTopbar?: boolean
  showFooter?: boolean
  homeHref: string
  asset: (relativePath: string) => string
}) {
  return (
    <div className="story-shell">
      {showTopbar ? (
        <header className="story-topbar">
          <a href={homeHref} className="story-link">
            Back Home
          </a>
          <a href={orderWhatsAppUrl} className="story-link story-link-solid">
            Order Now
          </a>
        </header>
      ) : null}

      <section className="story-hero">
        <div className="story-hero-copy">
          <div className="story-brand-chip">
            <img src={asset('brand/logo-amber.png')} alt="EYT logo" />
            <p className="story-label">Our Story</p>
          </div>
          <h1 className="story-title">Built By Meat Lovers. Crafted With Purpose.</h1>
          <p className="story-intro">
            EYT Burger began with a simple passion: a love for great meat and a belief that a focused menu,
            done properly, always beats quantity.
          </p>

          <div className="story-value-grid">
            {storyValues.map(value => (
              <article key={value.title} className="story-value-card">
                <p className="story-label">{value.label}</p>
                <h2 className="story-subheading">{value.title}</h2>
                <p className="story-copy story-copy-compact">{value.copy}</p>
                <figure className="story-card-image-wrap story-card-image-wrap--value">
                  <img src={asset(value.image)} alt={value.alt} className="story-card-image" />
                </figure>
              </article>
            ))}
          </div>
        </div>

        <div className="story-hero-side">
          <figure className="story-philosophy-media story-hero-media">
            <img src={asset('brand/caricature1.png')} alt="EYT Burger dining area" className="story-philosophy-image" />
          </figure>

          <article className="story-aside-note">
            <p className="story-label">The EYT Philosophy</p>
            <p className="story-copy story-copy-compact">
              Every decision is intentional: premium meat, honest ingredients, and a menu refined until
              only the strongest creations remain.
            </p>
          </article>
        </div>
      </section>

      <section className="story-grid story-grid--story">
        <article className="story-card story-card--story story-card--story-wide">
          <p className="story-label">Founding Story</p>
          <h2 className="story-heading">How It Started</h2>
          <p className="story-copy">
            Founder Jean Ramia, a dedicated meat lover who values clean eating and quality ingredients,
            discovered Chef Mario&apos;s restaurant, Carneo, and immediately connected with the quality and
            integrity behind every dish.
          </p>
          <p className="story-copy">
            A second visit with his daughter Isabella sparked the conversation that became EYT Burger. Over
            laughs and shared passion, Jean invited Chef Mario into a new journey built around premium
            meat, honest ingredients, and a better dining experience.
          </p>
          <p className="story-copy">
            Together, they tested and refined each item until only the strongest creations remained.
          </p>
          <figure className="story-card-image-wrap">
            <img src={asset('brand/caricature2.png')} alt="EYT menu concept table spread" className="story-card-image" />
          </figure>
        </article>

        <article className="story-card story-card--story">
          <p className="story-label">Naming</p>
          <h3 className="story-card-title">Why EYT?</h3>
          <p className="story-copy story-copy-compact">
            The name EYT is a playful reinterpretation of the word &quot;Eight.&quot; It reflects creativity,
            precision, and the idea that great things come together through small details, just like
            building the perfect burger.
          </p>
          <figure className="story-card-image-wrap">
            <img src={asset('brand/why_eyt.png')} alt="EYT brand detail" className="story-card-image" />
          </figure>
        </article>

        <article className="story-card story-card--story">
          <p className="story-label">Vision</p>
          <h3 className="story-card-title">Our Vision</h3>
          <p className="story-copy story-copy-compact">
            Led by founder Jean Ramia alongside Chef Mario and a team of trusted partners, EYT Burger is
            built to become a strong local brand with the ambition to grow beyond borders while staying
            hands-on and quality-driven.
          </p>
          <figure className="story-card-image-wrap">
            <img src={asset('brand/caricature5.png')} alt="EYT signature dishes" className="story-card-image" />
          </figure>
        </article>

        <article className="story-card story-card--story story-card--story-media">
          <p className="story-label">Inside EYT</p>
          <h3 className="story-card-title">A Brand Built Visually And Operationally</h3>
          <p className="story-copy story-copy-compact">
            The identity is meant to feel precise and bold, from the menu structure to the plating and the
            in-store atmosphere.
          </p>
          <figure className="story-card-image-wrap">
            <img src={asset('brand/eyt12.png')} alt="EYT Burger signature burger" className="story-card-image" />
          </figure>
        </article>
      </section>

      <section className="story-quote">
        <p className="story-quote-text">
          &quot;Every choice was intentional: fewer items, better execution.&quot;
        </p>
        <p className="story-quote-author">The EYT Philosophy</p>
      </section>

      <section className="story-split">
        <article className="story-panel">
          <p className="story-label">The EYT Approach</p>
          <h2 className="story-heading">Fewer Items. Better Execution.</h2>
          <ul className="story-list story-list--check">
            {storyApproach.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <figure className="story-card-image-wrap story-card-image-wrap--panel">
            <img src={asset('brand/caricature4.png')} alt="EYT burger preparation" className="story-card-image" />
          </figure>
        </article>

        <article className="story-panel">
          <p className="story-label">Our Signatures</p>
          <h3 className="story-card-title">Built Around The Strongest Creations</h3>
          <p className="story-copy story-copy-compact">
            After rounds of tasting and refinement, the menu was built around the items that represent EYT
            best.
          </p>
          <ul className="story-list story-list--signatures">
            {storySignatures.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="story-copy story-copy-secondary">
            Each one is served with signature fries, finished with a beef tallow blend for unmatched depth
            of flavor.
          </p>
          <figure className="story-card-image-wrap story-card-image-wrap--panel">
            <img src={asset('brand/partybox.jpg')} alt="EYT signature menu box" className="story-card-image" />
          </figure>
        </article>
      </section>

      <section className="story-wide">
        <figure className="story-wide-media">
          <img src={asset('brand/caricature6.png')} alt="EYT Burger interior detail" className="story-image" />
        </figure>
        <article className="story-wide-copy">
          <p className="story-label">Brand Direction</p>
          <h2 className="story-heading">More Than a Burger Shop</h2>
          <p className="story-copy">
            EYT was created as a place where quality food meets a relaxed diner experience. From the brand
            language to the in-store atmosphere, every detail was shaped to feel clear, modern, and
            comfortable without losing character.
          </p>
          <p className="story-copy">
            Today, EYT stands on the same philosophy: real quality, real flavor, and a place where meat
            lovers feel at home.
          </p>
        </article>
      </section>

      {showFooter ? <footer className="story-footer">© 2026 EYT Burger. All rights reserved.</footer> : null}
    </div>
  )
}

function StoryPage({ homeHref, asset }: { homeHref: string; asset: (relativePath: string) => string }) {
  return (
    <main className="story-page">
      <StoryContent showTopbar showFooter homeHref={homeHref} asset={asset} />
    </main>
  )
}

function App() {
  const pathname = window.location.pathname
  const route = resolveRoute(pathname)
  const basePath = resolveBasePath(pathname, route)
  const homeHref = buildPath(basePath)
  const asset = (relativePath: string) => buildPath(basePath, relativePath)
  const [heroHover, setHeroHover] = useState<'left' | 'right' | null>(null)

  useEffect(() => {
    if (route === 'story') {
      document.title = 'EYT Burger | Story'
    } else if (route === 'location') {
      document.title = 'EYT Burger | Location'
    } else {
      document.title = 'EYT Burger'
    }
  }, [route])

  useEffect(() => {
    if (route === 'location') {
      return
    }

    const sectionTargets = Array.from(document.querySelectorAll<HTMLElement>('.home-scroll-section'))
    const storyTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        [
          '.story-hero',
          '.story-value-card',
          '.story-card',
          '.story-quote',
          '.story-panel',
          '.story-wide',
        ].join(',')
      )
    )

    sectionTargets.forEach(target => target.classList.add('section-transition'))
    storyTargets.forEach((target, index) => {
      target.classList.add('story-animate')
      target.style.setProperty('--story-delay', `${Math.min(index * 45, 240)}ms`)
    })

    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.classList.toggle('section-transition-visible', entry.isIntersecting)
        })
      },
      { threshold: 0.18, rootMargin: '-8% 0px -8% 0px' }
    )

    const storyObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('story-animate-visible')
            storyObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -12% 0px' }
    )

    sectionTargets.forEach(target => sectionObserver.observe(target))
    storyTargets.forEach(target => storyObserver.observe(target))

    return () => {
      sectionObserver.disconnect()
      storyObserver.disconnect()
    }
  }, [route])

  const scrollToHomeSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  if (route === 'location') {
    return <LocationPage homeHref={homeHref} asset={asset} />
  }

  if (route === 'story') {
    return <StoryPage homeHref={homeHref} asset={asset} />
  }

  return (
    <main className="home-page">
      <section
        className={`home-hero home-hero-v2 ${heroHover === 'left' ? 'home-hero-v2--left' : ''} ${heroHover === 'right' ? 'home-hero-v2--right' : ''}`.trim()}
        onMouseLeave={() => setHeroHover(null)}
      >
        <header className="home-hero-v2-nav">
          <nav className="home-hero-v2-nav-actions" aria-label="Primary actions">
            <a
              href="#home-story"
              className="home-hero-v2-nav-link"
              onClick={event => {
                event.preventDefault()
                scrollToHomeSection('#home-story')
              }}
            >
              OUR STORY
            </a>
            <a
              href="#home-menu"
              className="home-hero-v2-nav-link"
              onClick={event => {
                event.preventDefault()
                scrollToHomeSection('#home-menu')
              }}
            >
              MENU
            </a>
            <a
              href="#home-location"
              className="home-hero-v2-nav-link"
              onClick={event => {
                event.preventDefault()
                scrollToHomeSection('#home-location')
              }}
            >
              LOCATION
            </a>
            <a
              href="#home-order"
              className="home-hero-v2-nav-link"
              onClick={event => {
                event.preventDefault()
                scrollToHomeSection('#home-order')
              }}
            >
              ORDER
            </a>
          </nav>
        </header>

        <div className="home-hero-v2-panels">
          <div className="home-hero-v2-divider-glow" />
          <div className="home-hero-v2-divider" />

          <section
            className="home-hero-v2-panel home-hero-v2-left"
            onMouseEnter={() => setHeroHover('left')}
            aria-label="Hero visual"
          >
            <div className="home-hero-v2-left-pattern" aria-hidden="true" />
          </section>

          <section
            className="home-hero-v2-panel home-hero-v2-right"
            onMouseEnter={() => setHeroHover('right')}
            aria-label="Hero content"
          >
            <div className="home-hero-v2-right-bg" />
            <div className="home-hero-v2-right-grid" />
            <div className="home-hero-v2-right-pattern" />
            <div className="home-hero-v2-word home-hero-v2-word-right">EYT</div>

            <div className="home-hero-v2-content">
              <h1 className="disco-rendezvous-text">
                <span className="hero-line">BUILT BY</span>
                <span className="hero-line">
                  <em>MEAT</em> LOVERS.
                </span>
              </h1>
              <p className="home-hero-v2-copy">
                Crafted with purpose. Premium meat, honest ingredients, and a better dining experience built around
                quality.
              </p>
              <div className="home-hero-v2-ctas">
                <button type="button" className="hero-btn hero-btn-solid" onClick={() => scrollToHomeSection('#home-menu')}>
                  VIEW MENU
                </button>
                <button
                  type="button"
                  className="hero-btn hero-btn-solid"
                  onClick={() => scrollToHomeSection('#home-location')}
                >
                  VISIT US
                </button>
              </div>
            </div>
          </section>
        </div>
      </section>
      <section id="home-story" className="home-scroll-section home-story-section">
        <div className="home-story-embed story-page">
          <StoryContent homeHref={homeHref} asset={asset} />
        </div>
      </section>

      <section id="home-menu" className="home-scroll-section home-menu-section">
        <div className="home-menu-header">
          <img src={asset('brand/logo-amber.png')} alt="EYT logo" className="menu-logo-inline" />
          <p className="home-section-kicker">Burgers</p>
          <h2 className="home-section-title disco-rendezvous-text">Real menu. Real flavor.</h2>
          <p className="home-section-copy">
            Here is the full menu content laid out directly on the website, grouped by category for easy browsing.
          </p>
          <button
            type="button"
            className="hero-btn hero-btn-solid"
            onClick={() => {
              window.location.href = orderWhatsAppUrl
            }}
          >
            ORDER ON WHATSAPP
          </button>
        </div>

        <div className="home-menu-grid">
          {menuCategories.map(category => {
            if (category.title === 'Shakes & Smoothies') {
              return null
            }

            const isRefreshers = category.title === 'Refreshers'
            const refreshersExtraItems = isRefreshers ? shakesAndSmoothiesItems : []
            const itemCount = category.items.length + refreshersExtraItems.length
            const sizeClass =
              itemCount <= 3
                ? 'menu-category-card--compact'
                : itemCount >= 9
                  ? 'menu-category-card--expanded'
                  : ''
            const isDesserts = category.title === 'Desserts'
            const stackClass = itemCount >= 9 ? 'menu-category-stack menu-category-stack--expanded' : 'menu-category-stack'

            const categoryCard = (
              <article key={`${category.title}-card`} className={`menu-category-card ${sizeClass}`.trim()}>
                <div className="menu-category-head">
                  <div className="menu-category-title-wrap">
                    <p className="menu-category-label">Category</p>
                    <h3 className="menu-category-title">{category.title}</h3>
                  </div>
                </div>
                {category.note ? <p className="menu-category-note">{category.note}</p> : null}
                <ul className="menu-item-list">
                  {category.items.map(item => (
                    <li key={`${category.title}-${item.name}`} className="menu-item-line">
                      <div className="menu-item-main">
                        <span className="menu-item-name">{item.name}</span>
                      </div>
                      <p className="menu-item-description">
                        {menuItemDescriptions[item.name] ?? 'Signature preparation by EYT.'}
                      </p>
                    </li>
                  ))}
                  {refreshersExtraItems.length > 0 ? (
                    <li className="menu-item-subsection menu-category-title">Shakes &amp; Smoothies</li>
                  ) : null}
                  {refreshersExtraItems.map(item => (
                    <li key={`${category.title}-shakes-${item.name}`} className="menu-item-line">
                      <div className="menu-item-main">
                        <span className="menu-item-name">{item.name}</span>
                      </div>
                      <p className="menu-item-description">
                        {menuItemDescriptions[item.name] ?? 'Signature preparation by EYT.'}
                      </p>
                    </li>
                  ))}
                </ul>
                {category.title === 'Sandwiches' ? (
                  <figure className="menu-category-image-wrap">
                    <img src={asset('brand/avo.jpg')} alt="EYT sandwich selection" className="menu-category-image" loading="lazy" />
                  </figure>
                ) : category.title === 'Chicken Burgers' ? (
                  <figure className="menu-category-image-wrap">
                    <img src={asset('brand/chikenburger.jpg')} alt="EYT chicken burger selection" className="menu-category-image" loading="lazy" />
                  </figure>
                ) : category.title === 'Frankfurters' ? (
                  <figure className="menu-category-image-wrap">
                    <img src={asset('brand/hofog.jpg')} alt="EYT hotdog selection" className="menu-category-image" loading="lazy" />
                  </figure>
                ) : category.title === 'Beef Burgers' ? (
                  <figure className="menu-category-image-wrap">
                    <img src={asset('brand/lettucebelean.jpg')} alt="EYT beef burger selection" className="menu-category-image" loading="lazy" />
                  </figure>
                ) : category.title === 'Must Try' ? (
                  <figure className="menu-category-image-wrap">
                    <img src={asset('brand/partybox.jpg')} alt="EYT must try menu selection" className="menu-category-image" loading="lazy" />
                  </figure>
                ) : category.title === 'Appetizers' ? (
                  <figure className="menu-category-image-wrap">
                    <img src={asset('brand/loadedparty.jpg')} alt="EYT appetizers selection" className="menu-category-image" loading="lazy" />
                  </figure>
                ) : null}
              </article>
            )

            if (isDesserts) {
              return (
                <div key={`${category.title}-stack`} className={`${stackClass} menu-category-stack--desserts`}>
                  {categoryCard}
                  <figure className="menu-category-image-wrap menu-category-image-wrap--below menu-category-image-wrap--desserts">
                    <img src={asset('brand/pattern1.png')} alt="EYT desserts pattern" className="menu-category-image" loading="lazy" />
                  </figure>
                </div>
              )
            }

            return categoryCard
          })}
        </div>
      </section>

      <section id="home-location" className="home-scroll-section home-location-section">
        <div className="home-section-card">
          <img src={asset('brand/logo-amber.png')} alt="EYT logo" className="section-logo" />
          <p className="home-section-kicker">Our Location</p>
          <h2 className="home-section-title disco-rendezvous-text">See you at EYT</h2>
          <p className="home-section-copy">
            Come by for a modern, casual dine-in experience. Tap below for directions or explore the map
            to plan your visit.
          </p>
          <div className="home-section-actions">
            <button type="button" className="hero-btn hero-btn-solid" onClick={() => window.open(mapsPageUrl, '_blank')}>
              OPEN MAP
            </button>
          </div>
        </div>
        <div className="home-map-card">
          <iframe
            title="EYT Burger Map"
            src={mapsEmbedUrl}
            className="home-map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="home-map-link" href={mapsPageUrl} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
        </div>
      </section>

      <section id="home-order" className="home-scroll-section home-order-section">
        <div className="home-section-card home-order-card">
          <img src={asset('brand/logo-amber.png')} alt="EYT logo" className="section-logo" />
          <p className="home-section-kicker">Order</p>
          <h2 className="home-section-title disco-rendezvous-text">Fresh, Fast, And Built Your Way.</h2>
          <p className="home-section-copy">
            Order directly on WhatsApp and we will take care of the rest. Quick pickup, easy checkout,
            and the same premium quality every time.
          </p>
          <button
            type="button"
            className="hero-btn hero-btn-solid"
            onClick={() => {
              window.location.href = orderWhatsAppUrl
            }}
          >
            ORDER NOW
          </button>
        </div>
      </section>

      <footer className="story-footer home-footer">
        <img src={asset('brand/logo-amber.png')} alt="EYT logo" className="footer-logo" />
        <span>© 2026 EYT Burger. All rights reserved.</span>
      </footer>
    </main>
  )
}

export default App


