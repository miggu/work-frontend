import React  from "react";
import Meta from "../../components/Meta";
import { getUrl, getCdnUrl } from '../../utils';
import ContactForm from "../../components/forms/ContactForm";
import { Link } from "react-router-dom"

import useClevertapEvent from '../../hooks/useClevertapEvent';

const getMetaData = pathname => ({
  url: getUrl(pathname),
  schema_org: {
    "@context": "https://schema.org",
    "@type": "Organization",
    url: getUrl(),
    sameAs: [
      "http://facebook.com/thesolesupplier",
      "https://www.instagram.com/thesolesupplier",
      "https://twitter.com/thesolesupplier",
      "https://www.youtube.com/user/thesolesupplier"
    ],
    "@id": getUrl("/#organization"),
    name: "The Sole Supplier",
    logo: getUrl("/logo.png")
  }
});



const About = ({ location: { pathname } }) => {

  const page_data = {
    "Page": "About us",
    "Slug": "/about/"
  }
  useClevertapEvent( 'Page View', page_data );

  return (
    <div className="site-container static-pages">
      <Meta {...getMetaData(pathname)} />
      <div className="article col-md-8">
        <div className="flex flex--rows ">
          <div className="sm-2 lg-4 hc-only-desktop ">
            <ul className="static-page-nav">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
              <li>
                <a href="#meet-the-team">Meet The Team</a>
              </li>
              <li>
                <a href="#editorial-policy">Editorial Policy</a>
              </li>
            </ul>
          </div>

          <div className="article__copy ">
            <h1 style={{fontSize:'25px'}} className="post__title post__title--static" id="about">
              About
            </h1>
            <p>
              The Sole Supplier was founded in 2013, with the aim to provide
              accurate trainer news and release information for the UK and
              European market. Our community of partners (brands and
              enthusiasts) provide us with new and exclusive content daily
              alongside our dedicated in-house team of experts.
            </p>

            <p>
              Curation and selection are key processes for The Sole Supplier.
              Each item on site is handpicked with insight into legacy, fashion
              trends, audience and heritage considerations. Through working with
              over 50 different retailers online, we provide up to date release
              information on the most coveted footwear from across the
              continent. The release dates section has become a pivotal
              destination for the sneaker and streetwear community, especially
              those looking to stay up to date with trends.
            </p>

            <p>
              The Sole supplier’s news section is the landing place for all
              rumours and breaking information from the footwear community.
              Visitors will find this section littered with rumoured releases,
              leaked images and reviews from our team of trusted experts. Video
              content is also a heavy focus, to give a more dynamic, informative
              and visual insight into the latest trend from the footwear scene.
            </p>

            <p>
              The Sole Supplier iOS app relaunched in late 2018, with the
              purpose of providing an even smoother user experience for the
              sneaker community. Through our app, we also deliver all the latest
              releases, launch dates and confirmed stockists.
            </p>

            <section className="section-divider">
              <h1 id="contact">Contact</h1>
              <p>T: 020 3743 1482</p>

              <p>
                The Sole Supplier
                <br />
                70 CKR House
                <br />
                East Hill
                <br />
                Dartford
                <br />
                DA11RZ
              </p>

              <p>
                For press and editorial please contact
                <br />
                <a href="mailto:dan@thesolesupplier.co.uk?subject=editorial">
                  dan@thesolesupplier.co.uk
                </a>
              </p>

              <p>
                For advertising enquiries or to request a media kit please
                contact:
                <br />
                <a href="mailto:christian@thesolesupplier.co.uk?subject=RequestMediaKit">
                  christian@thesolesupplier.co.uk
                </a>
              </p>
            </section>
            <ContactForm />

            <section className="section-divider" id="meet-the-team">
              <h1 className="post__title post__title--static h2">
                Meet The Team
              </h1>
              <ul className="author-list">
                <li>
                  <Link to="/news/author/george/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/02/17333679_193237551166245_5103018040727961600_n-1-380x380.jpg')}
                      alt="George"
                    />
                  </Link>
                  <h3 className="author__name">George Sullivan</h3>
                  <h4 className="author__role">CEO &amp; Founder</h4>
                </li>
                <li>
                  <Link to="/news/author/dan/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/02/DSC09395-1-380x380.jpg')}
                      alt="Dan"
                    />
                  </Link>
                  <h3 className="author__name">Dan Timcke</h3>
                  <h4 className="author__role">Creative Director</h4>
                </li>
                <li>
                  <Link to="/news/author/christian/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/03/IMG-0293-copy-380x380.jpg')}
                      alt="Christian"
                    />
                  </Link>
                  <h3 className="author__name">Christian Davies</h3>
                  <h4 className="author__role">
                    Head Of Content &amp; Affiliate Partnerships
                  </h4>
                </li>
                <li>
                  <Link to="/news/author/chris/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/02/DSC09374-1-380x380.jpg')}
                      alt="Chris"
                    />
                  </Link>
                  <h3 className="author__name">Chris Moore</h3>
                  <h4 className="author__role">Head of PR and Releases</h4>
                </li>
                <li>
                  <Link to="/news/author/adam-cheung/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/03/SaturLower-380x380.jpg')}
                      alt="Adam"
                    />
                  </Link>
                  <h3 className="author__name">Adam Cheung</h3>
                  <h4 className="author__role">
                    Head Of Breaking News &amp; Creative Assets
                  </h4>
                </li>
                <li>
                  <Link to="/news/author/tegan/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/02/DSC09386-1-380x380.jpg')}
                      alt="Tegan"
                    />
                  </Link>
                  <h3 className="author__name">Tegan Price</h3>
                  <h4 className="author__role">
                    Head Of Creative: The Sole Womens
                  </h4>
                </li>
                <li>
                  <Link to="/news/author/miles-denton/">
                    <img
                      className="author__avatar"
                      src={getCdnUrl('/2019/03/Miles-headshot2-380x380.jpg')}
                      alt="Miles"
                    />
                  </Link>
                  <h3 className="author__name">Miles Denton</h3>
                  <h4 className="author__role">
                    Social Media Assistant &amp; Product Co-ordinator
                  </h4>
                </li>
                <li>
                  {/* <Link to="/news/author/pedrom-pourkashanian"> */}

                  <img
                    className="author__avatar"
                    src={getCdnUrl('/2019/02/DSC09385-1-380x380.jpg')}
                    alt="Ped"
                  />
                  <h3 className="author__name">Pedrom Pourkashanian</h3>
                  <h4 className="author__role">Head Of Acquisition</h4>
                  {/* </Link> */}
                </li>
              </ul>
            </section>

            <section className="section-divider" id="editorial-policy">
              <h1>Editorial Policy</h1>
              <p>
                Born in 2013, The Sole Supplier aims to deliver the most up to
                date sneaker news and release information for the UK / European
                market. We are the fastest and most comprehensive sneaker news
                site, delivering daily news and content on exclusive sneaker
                releases.
              </p>

              <p>
                The Sole Supplier are committed to the highest editorial
                standards, ensuring our news and content is accurate and
                truthful. As sneaker experts we are passionate about our content
                and giving our readers informed and up-to-date sneaker news. We
                live and breathe sneakers so take great pride in our editorial
                principles and process.
              </p>

              <h2>Editorial principles</h2>
              <p>Our editorial principles are:</p>

              <ul className="bullet-list">
                <li>Accuracy</li>
                <li>Impartiality</li>
                <li>Transparency</li>
                <li>Accountability</li>
                <li>Originality</li>
              </ul>

              <p>
                We work to ensure our content is accurate, impartial,
                transparent and that we are fully accountable to our readers.
                Our content and news is original, unique and serves an audience
                who are just as passionate about sneakers as we are.
              </p>

              <h2>Editorial process</h2>

              <p>
                To ensure we consistently meet our editorial principles, The
                Sole Supplier has a clear and rigorous editorial process –
              </p>

              <h3>Planning</h3>
              <p>
                We have a detailed content calendar which allows us to plan and
                structure our articles carefully over time, whilst also giving
                us the flexibility to respond to breaking news stories when they
                arise.
              </p>

              <h3>Research</h3>
              <p>
                Before writing our content comences, we undertake methodical
                research on each topic. All our content is carefully researched
                and fact checked to ensure accuracy at every level.
              </p>

              <h3>Production</h3>
              <p>
                Once a piece of content has been researched and planned, our
                dedicated team of sneaker specialists formally draft the article
                or news item.
              </p>

              <h3>Visual assets</h3>
              <p>
                During production we source relevant imagery or visual assets
                (and any associated permissions), or undertake our own imagery
                to give each article a unique visual edge.
              </p>

              <h3>Editing and sign off</h3>
              <p>
                Once drafted, each article is reviewed and edited by our senior
                team. Articles are checked for accuracy, tone, presentation and
                spelling/grammar. Once approved by an editor the articles are
                either pushed live or scheduled for a particular date and time.
              </p>

              <h3>Review and moderation</h3>
              <p>
                Once an article is live, it is reviewed again for accuracy and
                presentation, to ensure all correct spelling and styling has
                been implemented correctly. We also take feedback on all content
                from our audience on social media, and feed this back to the
                wider editorial team. This helps us to understand the kinds of
                content and formats which are resonating best with our audience,
                helping to inform our future content plans.
              </p>
            </section>

            <div className="swp-content-locator"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
