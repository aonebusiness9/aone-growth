
import Head from 'next/head'
import CrispChat from '../components/CrispChat'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6 space-y-12">
      <Head>
        <title>A-One Business Growth Solutions</title>
        <meta name="description" content="Helping local businesses grow with data, strategy & smart tools." />
      </Head>
      <CrispChat />

      <header className="text-center">
        <h1 className="text-4xl font-bold mb-2">A-One Business Growth Solutions</h1>
        <p className="text-lg">Helping Local Businesses Grow with Data, Strategy & Smart Tools</p>
      </header>

      <section id="services" className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">🚀 What We Do</h2>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Online Visibility Audits:</strong> Fix inconsistent listings on Google, Instagram, Facebook</li>
          <li><strong>Google Business Optimization:</strong> Improve how you appear in "near me" searches</li>
          <li><strong>Click-Path & Ordering Fixes:</strong> Make it easier for customers to place orders</li>
          <li><strong>DIY Growth Kits:</strong> Flyers, post templates, UTM (Urchin Tracking Module) links & tracking guides</li>
          <li><strong>Local Campaign Planning:</strong> Drive foot traffic through events, offers, and neighbour targeting</li>
          <li><strong>Simple Reporting:</strong> Weekly KPI (Key Performance Indicator) dashboards made easy</li>
        </ul>
      </section>

      <section id="why" className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">📈 How We Help You Win</h2>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Data-First:</strong> Every idea is backed by live search, map visibility, and click-behavior analysis</li>
          <li><strong>Simple Tools:</strong> No complicated dashboards — we use checklists, Google tools, and automation</li>
          <li><strong>Self-Run Strategy:</strong> You don’t need to hire — we hand you the playbook, you run the moves</li>
        </ul>
      </section>

      <section id="testimonials" className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">💬 Client Testimonials</h2>
        <div className="space-y-4">
          <blockquote className="border-l-4 border-yellow-500 pl-4 italic">
            “We grew our morning coffee orders by 40% in just 2 weeks — and all we did was follow the plan.” – Local Café Owner
          </blockquote>
          <blockquote className="border-l-4 border-yellow-500 pl-4 italic">
            “Finally a growth consultant who gave us clear, simple instructions instead of confusing reports.” – Retail Shop Owner
          </blockquote>
        </div>
      </section>

      <section id="portfolio" className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">🧰 Portfolio Snapshots</h2>
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Ambit Café:</strong> 2-week "Office Coffee" pilot with flyers & Google tracking</li>
          <li><strong>Retail Pharmacy:</strong> Visibility audit + foot traffic flyer campaign</li>
          <li><strong>Pet Grooming Studio:</strong> "Book Now" link setup with automated reminders</li>
        </ul>
      </section>

      <section id="contact" className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">📮 Contact</h2>
        <p className="mb-4">Call: <a href="tel:+19029880211" className="underline font-semibold">902-988-0211</a> · Email: <a className="underline font-semibold" href="mailto:aonebusiness9@gmail.com">aonebusiness9@gmail.com</a></p>
        <p className="mb-2">Prefer a form? Embed your Google Form below by replacing the <code>src</code> URL.</p>
        <div className="aspect-video bg-gray-100 border rounded-xl flex items-center justify-center text-gray-500">
          <span>Google Form iframe goes here (replace src)</span>
        </div>
        {/* Example:
        <iframe src="YOUR_GOOGLE_FORM_EMBED_URL" width="100%" height="640" allow="camera *; microphone *"></iframe>
        */}
      </section>

      <section className="bg-yellow-100 rounded-2xl p-6 max-w-3xl mx-auto text-center">
        <h2 className="text-xl font-semibold mb-3">📞 Ready to Grow?</h2>
        <p className="mb-2">We offer a 2-week test plan. If it doesn’t bring you more orders, we help you free for 2 more weeks.</p>
        <p className="text-lg font-bold">Call: <a href="tel:+19029880211" className="underline">902-988-0211</a><br />
        Email: <a href="mailto:aonebusiness9@gmail.com" className="underline">aonebusiness9@gmail.com</a></p>
      </section>

      <footer className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} A-One Business Growth Solutions. All rights reserved.
      </footer>
    </div>
  );
}
