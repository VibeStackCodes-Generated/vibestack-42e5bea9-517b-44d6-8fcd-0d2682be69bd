import { motion } from 'framer-motion'
import {
  Calendar,
  ChefHat,
  Clock,
  Facebook,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Star,
  Twitter,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const menu = [
  {
    category: 'Starters',
    items: [
      {
        name: 'Burrata & Heirloom Tomatoes',
        description: 'Creamy burrata, basil oil, aged balsamic, toasted crostini.',
        price: '$14',
      },
      {
        name: 'Arancini Siciliani',
        description: 'Crispy risotto balls, mozzarella core, saffron aioli.',
        price: '$12',
      },
    ],
  },
  {
    category: 'Pasta',
    items: [
      {
        name: 'Tagliatelle al Ragù',
        description: 'Slow-simmered beef ragù, Parmigiano-Reggiano, fresh herbs.',
        price: '$24',
      },
      {
        name: 'Lemon Ricotta Gnocchi',
        description: 'Light ricotta gnocchi, charred lemon butter, baby spinach.',
        price: '$22',
      },
    ],
  },
  {
    category: 'Pizza',
    items: [
      {
        name: 'Margherita Classica',
        description: 'San Marzano tomato, fior di latte, basil, olive oil.',
        price: '$19',
      },
      {
        name: 'Prosciutto & Fig',
        description: 'Prosciutto di Parma, caramelized figs, arugula, pecorino.',
        price: '$23',
      },
    ],
  },
  {
    category: 'Main Course',
    items: [
      {
        name: 'Osso Buco Milanese',
        description: 'Braised veal shank, saffron risotto, gremolata.',
        price: '$36',
      },
      {
        name: 'Branzino al Forno',
        description: 'Roasted Mediterranean sea bass, herbs, lemon, caper salsa.',
        price: '$32',
      },
    ],
  },
  {
    category: 'Desserts',
    items: [
      {
        name: 'Tiramisu della Casa',
        description: 'Espresso-soaked ladyfingers, mascarpone, cacao nibs.',
        price: '$12',
      },
      {
        name: 'Pistachio Gelato',
        description: 'House-churned Sicilian pistachio gelato, amaretti crumble.',
        price: '$10',
      },
    ],
  },
  {
    category: 'Beverages',
    items: [
      {
        name: 'Negroni Sbagliato',
        description: 'Prosecco, Campari, sweet vermouth, orange twist.',
        price: '$14',
      },
      {
        name: 'Blood Orange Spritz',
        description: 'Blood orange, rosemary syrup, sparkling water.',
        price: '$9',
      },
    ],
  },
]

const specials = [
  {
    title: 'Truffle Mushroom Risotto',
    description: 'Carnaroli rice, porcini, black truffle, aged parmesan.',
    price: '$28',
    image: 'https://img.vibestack.site/s/creamy-truffle-risotto/600/400',
  },
  {
    title: 'Seafood Linguine',
    description: 'Linguine, clams, prawns, chili, white wine, parsley.',
    price: '$30',
    image: 'https://img.vibestack.site/s/seafood-linguine-plated/600/400',
  },
  {
    title: 'Tuscan Ribeye',
    description: 'Wood-grilled ribeye, rosemary potatoes, Chianti jus.',
    price: '$42',
    image: 'https://img.vibestack.site/s/wood-grilled-steak/600/400',
  },
]

const gallery = [
  'https://img.vibestack.site/s/italian-antipasti-board/600/400',
  'https://img.vibestack.site/s/cozy-italian-restaurant-interior/600/400',
  'https://img.vibestack.site/s/pizza-oven-fire/600/400',
  'https://img.vibestack.site/s/fresh-pasta-prep/600/400',
  'https://img.vibestack.site/s/wine-pouring-table/600/400',
  'https://img.vibestack.site/s/dining-table-candlelight/600/400',
]

const reviews = [
  {
    name: 'Elena Rossi',
    quote:
      'Every dish felt like a trip back to Tuscany. The tagliatelle and service were impeccable.',
    rating: 5,
  },
  {
    name: 'Marco Delaney',
    quote:
      'Warm, elegant, and the best tiramisu in the city. The wine pairing was spot on.',
    rating: 5,
  },
  {
    name: 'Sophia Nguyen',
    quote:
      'The ambiance is cozy and refined. We loved the seafood linguine and chef recommendations.',
    rating: 4,
  },
]

const Index = () => {
  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <ChefHat className="h-5 w-5" />
            </div>
            <span className="serif-title text-xl font-semibold">Bon Appétit</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#about" className="transition hover:text-primary">
              About
            </a>
            <a href="#menu" className="transition hover:text-primary">
              Menu
            </a>
            <a href="#specials" className="transition hover:text-primary">
              Specials
            </a>
            <a href="#gallery" className="transition hover:text-primary">
              Gallery
            </a>
            <a href="#reservations" className="transition hover:text-primary">
              Reservations
            </a>
            <a href="#contact" className="transition hover:text-primary">
              Contact
            </a>
          </nav>
          <Button className="hidden md:inline-flex" size="sm">
            Reserve a Table
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://img.vibestack.site/s/italian-cuisine-table/1600/900"
            alt="Italian cuisine spread"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-6 py-24 text-white md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl space-y-6"
          >
            <Badge className="w-fit bg-white/15 text-white">Authentic Italian Dining</Badge>
            <h1 className="serif-title text-4xl font-semibold leading-tight md:text-6xl">
              Bon Appétit
            </h1>
            <p className="text-lg text-white/90 md:text-xl">
              Experience the True Taste of Italy with slow-simmered classics, seasonal
              ingredients, and warm family hospitality.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground">
                View Menu
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/15"
              >
                Reserve a Table
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-padding">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <Badge className="w-fit bg-secondary text-secondary-foreground">
              Our Story
            </Badge>
            <h2 className="serif-title text-3xl font-semibold md:text-4xl">
              A Love Letter to Italian Tradition
            </h2>
            <p className="text-lg text-muted-foreground">
              At Bon Appétit, every recipe begins with a family memory. Our chefs honor
              regional Italian techniques, slow-cooked sauces, and fresh seasonal produce
              sourced from local farms and coastal markets.
            </p>
            <p className="text-lg text-muted-foreground">
              We welcome you with the warmth of a neighborhood trattoria, pairing rustic
              flavors with refined presentation to create a premium yet cozy experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 rounded-full bg-secondary px-4 py-2">
                <Leaf className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Farm-to-table ingredients</span>
              </div>
              <div className="flex items-center gap-3 rounded-full bg-secondary px-4 py-2">
                <ChefHat className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Handmade pasta daily</span>
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            <Card className="soft-shadow border-none bg-[rgba(255,248,236,0.9)]">
              <CardContent className="space-y-4 p-6">
                <h3 className="serif-title text-2xl">20+ Years of Heritage</h3>
                <p className="text-muted-foreground">
                  From our Nonna's kitchen to your table, we bring generations of Italian
                  hospitality to every service.
                </p>
              </CardContent>
            </Card>
            <Card className="soft-shadow border-none bg-white">
              <CardContent className="space-y-4 p-6">
                <h3 className="serif-title text-2xl">Award-Winning Wine List</h3>
                <p className="text-muted-foreground">
                  Curated Italian varietals and boutique producers selected by our sommelier.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="menu" className="section-padding bg-[url('https://img.vibestack.site/s/warm-wood-texture/1600/900')] bg-cover">
        <div className="mx-auto max-w-6xl space-y-10 rounded-[2rem] bg-background/90 p-8 shadow-xl backdrop-blur">
          <div className="text-center">
            <Badge className="mx-auto w-fit bg-primary text-primary-foreground">
              Menu Highlights
            </Badge>
            <h2 className="serif-title mt-4 text-3xl font-semibold md:text-4xl">
              Crafted with Passion &amp; Simplicity
            </h2>
            <p className="mt-3 text-muted-foreground">
              A curated selection of our signature dishes, rooted in classic Italian flavors.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {menu.map((section) => (
              <Card key={section.category} className="border-border/60">
                <CardContent className="space-y-4 p-6">
                  <h3 className="serif-title text-2xl text-primary">{section.category}</h3>
                  <div className="space-y-4">
                    {section.items.map((item) => (
                      <div key={item.name} className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                        <span className="font-semibold text-primary">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="specials" className="section-padding">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Badge className="w-fit bg-secondary text-secondary-foreground">
                Chef's Recommendation
              </Badge>
              <h2 className="serif-title mt-4 text-3xl font-semibold md:text-4xl">
                Seasonal Specials from the Kitchen
              </h2>
            </div>
            <Button variant="outline">Reserve a Table</Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {specials.map((dish, index) => (
              <motion.div
                key={dish.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full overflow-hidden border-border/60">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                  />
                  <CardContent className="space-y-3 p-6">
                    <h3 className="serif-title text-2xl">{dish.title}</h3>
                    <p className="text-sm text-muted-foreground">{dish.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-primary">{dish.price}</span>
                      <Button size="sm">Order Today</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section-padding bg-secondary/60">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center">
            <Badge className="mx-auto w-fit bg-primary text-primary-foreground">
              Gallery
            </Badge>
            <h2 className="serif-title mt-4 text-3xl font-semibold md:text-4xl">
              Moments of Flavor &amp; Ambiance
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image, index) => (
              <div key={image} className="overflow-hidden rounded-2xl">
                <img
                  src={image}
                  alt={`Bon Appétit gallery ${index + 1}`}
                  className="h-56 w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <Badge className="w-fit bg-secondary text-secondary-foreground">
              Visit Us
            </Badge>
            <h2 className="serif-title text-3xl font-semibold md:text-4xl">
              Location &amp; Hours
            </h2>
            <p className="text-muted-foreground">
              Nestled in the heart of the city, Bon Appétit is the perfect setting for intimate
              dinners, celebrations, and unforgettable Italian experiences.
            </p>
            <div className="space-y-4 rounded-2xl bg-secondary/70 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">101 Via Roma, San Francisco, CA 94105</p>
                  <p className="text-sm text-muted-foreground">Near Embarcadero Center</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">Opening Hours</p>
                  <p className="text-sm text-muted-foreground">
                    Mon–Thu: 5:00 PM – 10:00 PM
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Fri–Sun: 4:00 PM – 11:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-primary" />
                <p className="font-semibold">(415) 555-0198</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-primary" />
                <p className="font-semibold">hello@bonappetititalia.com</p>
              </div>
            </div>
          </div>
          <Card className="overflow-hidden border-border/60">
            <iframe
              title="Bon Appétit location"
              src="https://maps.google.com/maps?q=101%20Via%20Roma%20San%20Francisco%20CA%2094105&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-[320px] w-full"
              loading="lazy"
            />
          </Card>
        </div>
      </section>

      <section id="reservations" className="section-padding bg-[rgba(255,248,236,0.8)]">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-4">
            <Badge className="w-fit bg-primary text-primary-foreground">
              Reservations
            </Badge>
            <h2 className="serif-title text-3xl font-semibold md:text-4xl">
              Reserve a Table or Make an Inquiry
            </h2>
            <p className="text-muted-foreground">
              Share your preferred date and time, and our team will confirm your reservation
              within 24 hours.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <Calendar className="mb-3 h-5 w-5 text-primary" />
                <p className="font-semibold">Private Dining</p>
                <p className="text-sm text-muted-foreground">
                  Celebrate with curated menus for groups of 10+.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <ChefHat className="mb-3 h-5 w-5 text-primary" />
                <p className="font-semibold">Chef's Table</p>
                <p className="text-sm text-muted-foreground">
                  An intimate tasting journey with wine pairings.
                </p>
              </div>
            </div>
          </div>
          <Card className="border-border/60">
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input placeholder="Name" />
                <Input type="email" placeholder="Email" />
                <Input placeholder="Phone" />
                <Input type="date" />
                <Input type="time" />
                <Input placeholder="Guests" />
              </div>
              <Textarea placeholder="Special Requests" className="min-h-[120px]" />
              <Button className="w-full">Submit Reservation</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center">
            <Badge className="mx-auto w-fit bg-secondary text-secondary-foreground">
              Guest Reviews
            </Badge>
            <h2 className="serif-title mt-4 text-3xl font-semibold md:text-4xl">
              Loved by Our Guests
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.name} className="border-border/60">
                <CardContent className="space-y-4 p-6">
                  <div className="flex gap-1 text-primary">
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground">"{review.quote}"</p>
                  <p className="font-semibold">{review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 bg-secondary/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-12 lg:px-20">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ChefHat className="h-5 w-5" />
              </div>
              <span className="serif-title text-xl font-semibold">Bon Appétit</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Authentic Italian cuisine, warm hospitality, and a cozy premium atmosphere in the
              heart of San Francisco.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" className="rounded-full">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold">Quick Links</p>
            <a href="#about" className="block text-muted-foreground hover:text-primary">
              About Us
            </a>
            <a href="#menu" className="block text-muted-foreground hover:text-primary">
              Menu
            </a>
            <a href="#specials" className="block text-muted-foreground hover:text-primary">
              Specials
            </a>
            <a href="#gallery" className="block text-muted-foreground hover:text-primary">
              Gallery
            </a>
            <a
              href="#reservations"
              className="block text-muted-foreground hover:text-primary"
            >
              Reservations
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold">Contact</p>
            <p className="text-muted-foreground">(415) 555-0198</p>
            <p className="text-muted-foreground">hello@bonappetititalia.com</p>
            <p className="text-muted-foreground">101 Via Roma, San Francisco, CA</p>
          </div>
        </div>
        <div className="border-t border-border/60 px-6 py-4 text-center text-xs text-muted-foreground">
          © 2026 Bon Appétit. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Index