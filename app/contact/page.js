import Link from 'next/link';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { BANK, WA, PHONE_DISPLAY, PHONE_DIAL, ADDRESS, HOURS, MAPS } from '@/data/catalog';

export const metadata = {
  title: 'Contact',
  description:
    'Contact Spaks Global Ideas — call or WhatsApp +91 92661 05422. E-38 Budh Vihar, Badarpur, Delhi - 110044.',
};

export default function ContactPage() {
  const waMsg = encodeURIComponent('Hello Spaks Global Ideas! I would like to enquire about your products.');

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link> / <span>Contact</span>
          </div>
          <h1>Contact &amp; Enquiry</h1>
          <p>
            Call or WhatsApp for rates, availability and bulk orders. We are happy to help you pick the right product
            and dilution.
          </p>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="contact-grid">
            <div className="cc">
              <div className="ico">
                <Phone className="ic" size={21} />
              </div>
              <b>Call us</b>
              <a href={`tel:${PHONE_DIAL}`}>{PHONE_DISPLAY}</a>
              <span>{HOURS}</span>
            </div>
            <div className="cc">
              <div className="ico">
                <MessageCircle className="ic" size={21} />
              </div>
              <b>WhatsApp</b>
              <a href={`${WA}?text=${waMsg}`} target="_blank" rel="noopener noreferrer">
                {PHONE_DISPLAY}
              </a>
              <span>Fastest way to get the rate list</span>
            </div>
            <div className="cc">
              <div className="ico">
                <MapPin className="ic" size={21} />
              </div>
              <b>Address</b>
              <span>{ADDRESS}</span>
              <a href={MAPS} target="_blank" rel="noopener noreferrer">
                Open in Google Maps →
              </a>
            </div>
            <div className="cc">
              <div className="ico">
                <Clock className="ic" size={21} />
              </div>
              <b>Working hours</b>
              <span>{HOURS}</span>
              <span>Day-time orders &amp; enquiries</span>
            </div>
          </div>

          <div className="two-col">
            <div className="card">
              <h2>Send an enquiry on WhatsApp</h2>
              <p>
                Tap the button below and send us your requirement — product names, pack sizes and quantity. We will
                reply with the latest rates and availability.
              </p>
              <p>
                <a className="btn btn-wa" href={`${WA}?text=${waMsg}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {PHONE_DISPLAY}
                </a>
              </p>
              <h3>Popular questions</h3>
              <p>
                <b>Are rates GST paid?</b>
                <br />
                Yes — all rates in our price list are GST paid, no extra tax. Factory thickners are tax paid 18%.
              </p>
              <p>
                <b>What is the minimum order?</b>
                <br />
                Minimum order is as per the pack size mentioned against each product (1 KG to 50 KG).
              </p>
              <p>
                <b>Do you supply outside Delhi?</b>
                <br />
                Yes — bulk and distributor enquiries are welcome. Call or WhatsApp to discuss delivery for your
                location.
              </p>
            </div>
            <div className="card">
              <h2>Bank / payment details</h2>
              <p>For NEFT / RTGS payments:</p>
              <div className="table-wrap" style={{ boxShadow: 'none' }}>
                <table className="price" style={{ minWidth: 0 }}>
                  <tbody>
                    <tr>
                      <td>
                        <b>Account name</b>
                      </td>
                      <td>{BANK.name}</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Account no.</b>
                      </td>
                      <td style={{ fontFamily: 'Consolas, monospace' }}>{BANK.ac}</td>
                    </tr>
                    <tr>
                      <td>
                        <b>IFSC code</b>
                      </td>
                      <td style={{ fontFamily: 'Consolas, monospace' }}>{BANK.ifsc}</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Branch</b>
                      </td>
                      <td>{BANK.branch}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3>Visit us</h3>
              <p>{ADDRESS}</p>
              <p>
                <a className="btn btn-outline" href={MAPS} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps →
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
