
import Head from 'next/head'

export default function Home() {
  return (
    <div className="min-h-screen text-gray-800">
      <Head>
        <title>A-One Business Growth Solutions</title>
        <meta name="description" content="Fast, data-backed growth sprints for cafés, clinics, and retailers." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
      </Head>

      {/* HERO */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 animate-floaty">
          {/* Decorative shapes */}
          <svg className="absolute -top-10 left-10 w-64 h-64 text-brand-300" viewBox="0 0 200 200" fill="currentColor">
            <path d="M48.1,-53.6C64.1,-42.7,81.7,-32.8,87.5,-18C93.4,-3.2,87.6,16.5,76.5,32.6C65.3,48.7,48.8,61.2,31.3,68.1C13.8,75.1,-4.8,76.6,-20.2,70.7C-35.6,64.8,-47.8,51.7,-58.1,37.1C-68.4,22.6,-76.8,6.6,-74.2,-7.3C-71.6,-21.2,-58,-33,-45,-45.3C-32,-57.6,-20,-70.4,-5.1,-66.6C9.8,-62.9,19.6,-42.4,48.1,-53.6Z" transform="translate(100 100)" />
          </svg>
          <svg className="absolute bottom-0 right-10 w-72 h-72 text-accent-500" viewBox="0 0 200 200" fill="currentColor">
            <path d="M32,-42.7C45.5,-33.5,63.8,-30.6,71.8,-20.2C79.8,-9.7,77.5,8.2,68.8,19.3C60,30.4,44.8,34.7,31.1,41.8C17.5,48.9,5.4,58.9,-7.2,67.6C-19.8,76.4,-39.7,84,-54.3,78.6C-68.8,73.2,-78,54.8,-79.6,36.3C-81.2,17.8,-75.3,-0.8,-66.9,-15.4C-58.5,-30.1,-47.6,-40.8,-35.9,-50.3C-24.2,-59.8,-12.1,-68,0.9,-69.4C13.8,-70.7,27.6,-65,32,-42.7Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-20 pb-28 relative">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
            <div className="flex-1">
              <span className="badge-brand">2-Week Growth Sprints</span>
              <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight" style={{fontFamily:'Poppins, sans-serif'}}>
                Turn local attention into repeat customers
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                We package simple, do-it-yourself growth kits for cafés, clinics, salons and retailers. Your team runs it; we guide and measure.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#services" className="px-5 py-3 rounded-full bg-brand-600 text-white shadow-glow hover:bg-brand-700 transition">See Services</a>
                <a href="#portfolio" className="px-5 py-3 rounded-full bg-white text-brand-700 ring-2 ring-brand-300 hover:bg-brand-50 transition">Portfolio</a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
                <span className="badge-accent">Risk-free: 2 extra weeks if no lift</span>
                <span>📞 <a className="underline" href="tel:+19029880211">902-988-0211</a></span>
                <span>✉️ <a className="underline" href="mailto:aonebusiness9@gmail.com">aonebusiness9@gmail.com</a></span>
              </div>
            </div>

            <div className="flex-1 w-full">
              {/* Visual: autoplay muted loop video from stock source */}
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/60">
                <img
                  alt="Team planning growth"
                  className="w-full h-72 md:h-96 object-cover"
                  src="https://source.unsplash.com/1200x800/?business,team,planning"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-3">
                <img className="h-24 w-full object-cover rounded-xl" src="https://source.unsplash.com/600x400/?coffee,shop" alt="Cafe growth" />
                <img className="h-24 w-full object-cover rounded-xl" src="https://source.unsplash.com/600x400/?retail,store" alt="Retail boost" />
                <img className="h-24 w-full object-cover rounded-xl" src="https://source.unsplash.com/600x400/?clinic,health" alt="Clinic traffic" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title:'Online Visibility Audit', desc:'Fix your hours & info everywhere (Google, Instagram, Facebook).'},
            {title:'Google Business Optimization', desc:'Rank better on “near me” searches with posts, products & Q&A.'},
            {title:'1-Click Ordering', desc:'Make it easy to buy with clean buttons and fewer steps.'},
            {title:'DIY Growth Kits', desc:'Ready-to-print flyers, post templates & UTM (Urchin Tracking Module) links.'},
            {title:'Local Campaigns', desc:'Target neighbours: office hours, condo deals, event ideas.'},
            {title:'Simple Reporting', desc:'Weekly KPIs (Key Performance Indicators) in one page.'},
          ].map((c,i)=> (
            <div key={i} className="card animate-fadeIn">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SPLIT VISUAL + CTA */}
      <section className="max-w-6xl mx-auto px-6 mt-16 grid lg:grid-cols-2 gap-8 items-center">
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <img src="https://source.unsplash.com/1200x800/?marketing,analytics" className="w-full h-80 object-cover" alt="Analytics dashboard" />
        </div>
        <div className="card">
          <h3 className="text-2xl font-bold">Tiny changes, big results</h3>
          <p className="mt-2 text-gray-600">
            We test simple switches (like two late nights or a “text to order” sign) and compare week-over-week results.
            You get a playbook your team can run immediately.
          </p>
          <a href="#contact" className="inline-block mt-4 px-5 py-3 rounded-full bg-accent-500 text-white hover:bg-accent-600 transition">Start a sprint</a>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 mt-16">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {quote:'We grew morning orders by 40% in 2 weeks — just followed the plan.', name:'Local Café Owner'},
            {quote:'Clear instructions, zero fluff. Our map ranking and calls jumped quickly.', name:'Clinic Manager'},
          ].map((t,i)=> (
            <div key={i} className="card">
              <div className="flex items-center gap-4">
                <img src={`https://source.unsplash.com/96x96/?portrait,face,${i}`} className="h-16 w-16 rounded-full object-cover" alt="Client" />
                <div>
                  <p className="italic">“{t.quote}”</p>
                  <p className="mt-1 text-sm text-gray-500">— {t.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="max-w-6xl mx-auto px-6 mt-16">
        <h2 className="text-2xl font-bold mb-4">Portfolio Snapshots</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title:'Local Café', img:'https://source.unsplash.com/600x400/?coffee,latte', points:['Office Coffee Box', '1-tap ordering', 'Google posts']},
            {title:'Retail Pharmacy', img:'https://source.unsplash.com/600x400/?pharmacy,retail', points:['Hours fix', 'Neighbour flyers', 'Foot-traffic push']},
            {title:'Pet Grooming Studio', img:'https://source.unsplash.com/600x400/?pet,grooming', points:['Book-now link', 'Reminder texts', 'Loyalty card']},
          ].map((p,i)=> (
            <div key={i} className="card">
              <img src={p.img} className="h-40 w-full object-cover rounded-xl mb-3" alt={p.title} />
              <h3 className="font-semibold">{p.title}</h3>
              <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                {p.points.map((pt,idx)=> <li key={idx}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 mt-16 mb-20">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <div className="card">
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-2">Call: <a className="underline font-semibold" href="tel:+19029880211">902-988-0211</a> · Email: <a className="underline font-semibold" href="mailto:aonebusiness9@gmail.com">aonebusiness9@gmail.com</a></p>
            <p className="mt-2 text-gray-600">Prefer a form? Paste your Google Form embed below and it will appear here.</p>
            <div className="aspect-video bg-gray-100 border rounded-xl flex items-center justify-center text-gray-500 mt-3">
              <span>Google Form iframe goes here</span>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://source.unsplash.com/1200x800/?team,workflow" className="w-full h-80 object-cover" alt="Team working" />
          </div>
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500 py-8">
        © {new Date().getFullYear()} A-One Business Growth Solutions · All rights reserved.
      </footer>
    </div>
  );
}
