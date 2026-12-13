import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacy & tracking | TODALS' }

export default function PrivacyPage() {
  return (
    <section className="site-shell site-section site-page__content" data-hj-suppress>
      <p className="site-kicker">PRIVACY</p>
      <h1>Privacy &amp; tracking</h1>
      <div className="site-copy">
        <p>Optional measurement tools are disabled until you choose to allow them. Your choice is stored in this browser for up to 180 days. Use Cookie settings at the bottom of the site to change or withdraw it.</p>
        <h2>Analytics</h2>
        <p>Google Analytics measures visits and interactions. Vercel Analytics and Speed Insights measure traffic and website performance. These tools can receive information such as visited URLs, browser and device information, and interactions.</p>
        <h2>UX &amp; behaviour</h2>
        <p>Hotjar measures how visitors interact with public pages, including clicks, scrolling and session recordings, to help identify usability issues. Login and dashboard pages are not included in this integration.</p>
        <h2>About the providers</h2>
        <p>Read the providers’ information: <a href="https://policies.google.com/privacy">Google privacy policy</a>, <a href="https://www.hotjar.com/legal/policies/privacy/">Hotjar privacy policy</a> and <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a>.</p>
        <p>Withdrawing consent stops future optional tracking after the page reloads. It does not automatically delete data previously sent to providers.</p>
      </div>
    </section>
  )
}
