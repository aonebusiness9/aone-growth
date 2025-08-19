
import Head from 'next/head'

export default function Home() {
  return (
    <div className="min-h-screen text-gray-800">
      <Head>
        <title>A-One Business Growth Solutions</title>
        <meta name="description" content="Fast, data-backed growth sprints for cafés, clinics, and retailers." />
      </Head>

      {/* HERO */}
      <section className="hero-gradient">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <span className="badge-brand">2-Week Growth Sprints</span>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight">
            Turn local attention into repeat customers
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl">
            We package simple, do-it-yourself growth kits for cafés, clinics, salons and retailers. Your team runs it; we guide and measure.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#services" className="px-5 py-3 rounded-full bg-brand-500 text-white shadow-glow hover:bg-brand-700 transition">See Services</a>
            <a href="#portfolio" className="px-5 py-3 rounded-full bg-white text-brand-700 ring-2 ring-brand-300 hover:bg-brand-100 transition">Portfolio</a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-gray-700">
            <span className="badge-accent">Risk-free: 2 extra weeks if no lift</span>
            <span>📞 <a className="underline" href="tel:+19029880211">902-988-0211</a></span>
            <span>✉️ <a className="underline" href="mailto:aonebusiness9@gmail.com">aonebusiness9@gmail.com</a></span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title:'Online Visibility Audit', icon:'🧭', desc:'Fix your hours & info everywhere (Google, Instagram, Facebook).'},
            {title:'Google Business Optimization', icon:'📍', desc:'Rank better on “near me” searches with posts, products & Q&A.'},
            {title:'1-Click Ordering', icon:'🛒', desc:'Make it easy to buy with clean buttons and fewer steps.'},
            {title:'DIY Growth Kits', icon:'🧰', desc:'Ready-to-print flyers, post templates & UTM (Urchin Tracking Module) links.'},
            {title:'Local Campaigns', icon:'📣', desc:'Target neighbours: office hours, condo deals, event ideas.'},
            {title:'Simple Reporting', icon:'📊', desc:'Weekly KPIs (Key Performance Indicators) in one page.'},
          ].map((c,i)=> (
            <div key={i} className="card animate-fadeIn">
              <div className="text-3xl">{c.icon}</div>
              <h3 className="mt-2 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VALUE BLOCK */}
      <section className="max-w-6xl mx-auto px-6 mt-16 grid lg:grid-cols-2 gap-8 items-start">
        <div className="card">
          <h3 className="text-2xl font-bold">Tiny changes, big results</h3>
          <p className="mt-2 text-gray-600">
            We test simple switches (like two late nights or a “text to order” sign) and compare week-over-week results.
            You get a playbook your team can run immediately.
          </p>
          <div className="mt-4 space-x-2">
            <span className="pill">Late-night pilot</span>
            <span className="pill">Text-to-order</span>
            <span className="pill">Neighbour campaigns</span>
          </div>
        </div>
        <div className="card">
          <h3 className="text-2xl font-bold">What you get</h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Step-by-step checklists (no fluff)</li>
            <li>Post templates & printable flyers</li>
            <li>Tracking links and a 1-page weekly report</li>
          </ul>
        </div>
      </section>

      {/* TESTIMONIALS without images */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 mt-16">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {quote:'We grew morning orders by 40% in 2 weeks — just followed the plan.', name:'Local Café Owner', initials:'LC'},
            {quote:'Clear instructions, zero fluff. Our map ranking and calls jumped quickly.', name:'Clinic Manager', initials:'CM'},
          ].map((t,i)=> (
            <div key={i} className="card">
              <div className="flex items-center gap-4">
                <div className="avatar">{t.initials}</div>
                <div>
                  <p className="italic">“{t.quote}”</p>
                  <p className="mt-1 text-sm text-gray-500">— {t.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO without images */}
      <section id="portfolio" className="max-w-6xl mx-auto px-6 mt-16">
        <h2 className="text-2xl font-bold mb-4">Portfolio Snapshots</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {title:'Local Café', points:['Office Coffee Box', '1-tap ordering', 'Google posts']},
            {title:'Retail Pharmacy', points:['Hours fix', 'Neighbour flyers', 'Foot-traffic push']},
            {title:'Pet Grooming Studio', points:['Book-now link', 'Reminder texts', 'Loyalty card']},
          ].map((p,i)=> (
            <div key={i} className="card">
              <div className="text-3xl">✨</div>
              <h3 className="mt-2 font-semibold">{p.title}</h3>
              <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                {p.points.map((pt,idx)=> <li key={idx}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT (no form, no blanks) */}
      <section id="contact" className="max-w-6xl mx-auto px-6 mt-16 mb-20">
        <div className="card">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2">Call: <a className="underline font-semibold" href="tel:+19029880211">902-988-0211</a> · Email: <a className="underline font-semibold" href="mailto:aonebusiness9@gmail.com">aonebusiness9@gmail.com</a></p>
          <p className="mt-2 text-gray-600">Prefer WhatsApp? Message and we’ll share a quick booking link.</p>
        </div>
      </section>

      <footer className="text-center text-sm text-gray-500 py-8">
        © {new Date().getFullYear()} A-One Business Growth Solutions · All rights reserved.
      </footer>
    </div>
  );
}
