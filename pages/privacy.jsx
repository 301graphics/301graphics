import Layout from '../components/Layout'
import { site } from '../data/site'

export default function PrivacyNotice() {
  return (
    <Layout title="Privacy Notice | 301 Graphics" description="How 301 Graphics handles website inquiries, files and analytics." canonical="/privacy">
      <article className="shell pt-32 md:pt-40 pb-20">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">301 Graphics</p>
          <h1 className="display h1">Privacy <em>notice.</em></h1>
          <p className="lede mt-7">This notice explains how information is collected and used when you visit our website or request a quote.</p>

          <section className="hairline mt-12 pt-8">
            <h2 className="display h3">Information you provide</h2>
            <p className="body mt-4">When you submit a quote request, we receive the details you choose to provide, such as your contact information, company, project description, installation location and timing, along with any photos or artwork you attach. We use this information to respond to your inquiry, understand the project and prepare an estimate. Please only upload photos or artwork you are authorized to share.</p>
          </section>

          <section className="hairline mt-10 pt-8">
            <h2 className="display h3">How requests are delivered</h2>
            <p className="body mt-4">Our website is hosted by Vercel. Quote requests and attachments are emailed to our business inbox through Resend. If the text-only fallback is used, requests without attachments may be processed through Formspree.</p>
          </section>

          <section className="hairline mt-10 pt-8">
            <h2 className="display h3">Analytics and advertising attribution</h2>
            <p className="body mt-4">We use Google Analytics to understand website visits and actions, such as clicks on contact buttons and successful quote submissions. The website also includes a Vercel Analytics integration, which may collect website usage data if enabled.</p>
            <p className="body mt-4">Campaign tags and ad-click identifiers from a page address may be saved in your browser's session storage and included with your quote request. This helps us understand which campaigns generate inquiries.</p>
            <p className="body mt-4">Your browser settings can help control cookies and clear stored website data.</p>
          </section>

          <section className="hairline mt-10 pt-8">
            <h2 className="display h3">Contact us</h2>
            <p className="body mt-4">If you have questions about this notice or information you have submitted, email us at <a className="text-signal underline break-words" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </section>
        </div>
      </article>
    </Layout>
  )
}
