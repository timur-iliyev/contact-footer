import { ContactForm } from "@/widgets/ContactForm";
import { Logo } from "@/shared/ui";
import flowerSrc from "@/assets/flower.svg";
import leafSrc from "@/assets/leaf.svg";
import "./Footer.scss";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__container container">
          <div className="footer__heading-wrapper">
            <h2 className="footer__heading h1">
              <span className="footer__heading-top footer__heading-1">
                Nepropásněte
              </span>
              <span className="footer__heading-bottom">
                <span className="footer__heading-2">život</span>
                <span className="footer__heading-3">na Letné</span>
              </span>
            </h2>
          </div>

          <div className="footer__body">
            <div className="footer__form-col">
              <p className="footer__description">
                Máte otázky nebo si chcete domluvit osobní setkání? Obraťte se
                na nás a my vám rádi odpovíme na vše, co vás zajímá.
              </p>
              <ContactForm />
            </div>

            <div className="footer__info-col">
              <div className="footer__direct-contact">
                <p className="footer__direct-contact-text">
                  Nemáte rádi formuláře?
                  <br />
                  Ozvěte se nám přímo.
                </p>
                <a
                  href="mailto:example@example.com"
                  className="footer__direct-contact-link"
                >
                  example@example.com
                </a>
                <a
                  href="tel:+420999999999"
                  className="footer__direct-contact-link"
                >
                  +420 999 999 999
                </a>
              </div>

              <img
                className="footer__flower"
                src={flowerSrc}
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bar">
        <div className="footer__bar-inner container">
          <div className="footer__bar-top">
            <div className="footer__bar-left">
              <Logo className="footer__bar-logo" />
            </div>

            <img
              className="footer__leaf footer__leaf--1"
              src={leafSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="footer__leaf footer__leaf--2"
              src={leafSrc}
              alt=""
              aria-hidden="true"
            />

            <div className="footer__bar-right">
              <nav className="footer__bar-links">
                <a href="#lokalita" className="footer__bar-link">
                  LOKALITA
                </a>
                <a href="#kontakt" className="footer__bar-link">
                  KONTAKT
                </a>
              </nav>

              <div className="footer__bar-contacts">
                <div className="footer__bar-contact">
                  <span className="footer__bar-contact-label">E-MAIL</span>
                  <a
                    href="mailto:example@example.com"
                    className="footer__bar-contact-value"
                  >
                    example@example.com
                  </a>
                </div>

                <div className="footer__bar-contact">
                  <span className="footer__bar-contact-label">TELEFON</span>
                  <a
                    href="tel:+420999999999"
                    className="footer__bar-contact-value"
                  >
                    +420 999 999 999
                  </a>
                </div>

                <div className="footer__bar-contact">
                  <span className="footer__bar-contact-label">
                    KLIENTSKÉ CENTRUM
                  </span>
                  <address className="footer__bar-contact-value">
                    Jankovcová 1595/14
                    <br />
                    170 00, Praha 7
                  </address>
                </div>
              </div>
            </div>
          </div>

          <p className="footer__disclaimer">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Et quaerat
            atque alias ipsa rerum dolorum reprehenderit quod aut! Excepturi
            sapiente harum debitis natus a sit iusto numquam eius. Facilis
            veritatis rem culpa provident inventore, accusantium et neque esse.
            Deserunt soluta asperiores placeat quos eius, maiores perferendis.
            Eum eius natus ipsam.
          </p>

          <div className="footer__bottom-row">
            <span className="footer__copyright">
              © 2026 PARK LIVING, S.R.O. VŠECHNA PRÁVA VYHRAZENA
            </span>
            <a href="/gdpr" className="footer__gdpr-link">
              GDPR
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
