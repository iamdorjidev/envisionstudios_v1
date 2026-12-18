import Image from 'next/image';
import Reveal from './Reveal';
import Icon from './Icon';
import { PRIMARY_CTA } from '@/lib/content';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-glow hero-glow--blue" />
        <span className="hero-glow hero-glow--red" />
        <span className="hero-dots" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <Reveal as="p" className="hero-pill">
            <span className="hero-pill-dot" /> Web studio · Auckland, New Zealand
          </Reveal>

          <Reveal as="h1" className="hero-title" delay={60}>
            We design and build websites that{' '}
            <span className="accent">turn visitors into customers</span>
          </Reveal>

          <Reveal as="p" className="hero-sub" delay={120}>
            Websites, booking systems and business tools for Auckland businesses. You get fewer missed
            enquiries and less admin, and you can see where every job stands.
          </Reveal>

          <Reveal className="hero-actions" delay={180}>
            <a href="/contact" className="btn btn-primary btn-lg">
              {PRIMARY_CTA} <Icon name="arrowRight" size={16} />
            </a>
            <a href="#work" className="btn btn-ghost btn-lg">
              See our work
            </a>
          </Reveal>

          <Reveal as="ul" className="hero-trust" delay={240}>
            <li>
              <Icon name="check" size={14} /> Fixed quote up front
            </li>
            <li>
              <Icon name="check" size={14} /> Local Auckland team
            </li>
            <li>
              <Icon name="check" size={14} /> Live sites, not mock-ups
            </li>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={140}>
          <div className="hero-stage" aria-hidden="true">
            <span className="hero-ring" />
            <span className="hero-ring hero-ring--2" />
            <Image
              src="/brand/mark.png"
              alt=""
              width={595}
              height={442}
              className="hero-mark"
              priority
            />

            <div className="float-card float-card--enquiry">
              <span className="float-icon float-icon--red">
                <Icon name="mail" size={16} />
              </span>
              <div>
                <b>New enquiry</b>
                <span>Kitchen renovation · just now</span>
              </div>
            </div>

            <div className="float-card float-card--booking">
              <span className="float-icon float-icon--blue">
                <Icon name="calendar" size={16} />
              </span>
              <div>
                <b>Booking confirmed</b>
                <span>Thu 10:30am · paid online</span>
              </div>
            </div>

            <div className="float-card float-card--stats">
              <span className="float-label">Enquiries this month</span>
              <strong>
                48 <em>+32%</em>
              </strong>
              <span className="float-bars">
                <i style={{ height: '35%' }} />
                <i style={{ height: '50%' }} />
                <i style={{ height: '42%' }} />
                <i style={{ height: '68%' }} />
                <i style={{ height: '60%' }} />
                <i style={{ height: '88%' }} />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
