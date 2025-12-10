import React, { Fragment, useRef, useState, useEffect } from "react";
import { Configure } from "react-instantsearch-dom";

import { Link } from "react-router-dom";
import InstantSearch, { Index, BrandIndex } from "../components/InstantSearch";
import SingleHit from "../components/SingleHit";
import Breadcrumb from "../components/Breadcrumb";
import IfHits from "../components/IfHits";
import Hits from "../components/Hits";
import Result from "../components/Result";

import Meta from "../components/Meta";
import CarouselHits from "../components/CarouselHits";

import Paragraphs from "../components/PageBuilder/Paragraphs";

import useClevertapEvent from "../hooks/useClevertapEvent";

import { reduceTextByNumOfChars, getUrl } from "../utils/index";

import UserInteraction from "../components/UserInteraction";
import ProductList from "../components/ProductList";
import SubBrandList from "../components/SubBrandList";

const heroOptions = ({ slug }) => ({
  filters: `parent:"brand:${slug}"`,
  hitsPerPage: 6,
});

const brandOptions = ({ slug }) => ({
  filters: `type:brand AND slug:${slug}`,
  hitsPerPage: 1
});

const newsOptions = ({ slug }) => ({
  filters: `type:article AND taxonomy.brand:"brand:${slug}"`,
  hitsPerPage: 3,
  clickAnalytics: true
});

const guideOptions = ({ slug }) => ({
  filters: `type:article AND taxonomy.brand:"brand:${slug}" AND taxonomy.tag:"guide"`,
  hitsPerPage: 3,
  clickAnalytics: true
});

const getProductsOptions = ({ slug }) => ({
  filters: `type:product AND taxonomy.brand:"brand:${slug}"`,
  hitsPerPage: 24,
  clickAnalytics: true
});

const subBrandListingOptions = ({ slug }) => ({
  filters: `parent:"brand:${slug}"`,
  hitsPerPage: 80
});

const BrandView = ({
  match: {
    params,
    params: { name, slug }
  },
  location,
}) => {
  const [searchState, setSearchState] = useState({});

  const {
    indices: {
      products: productsSearchState = {},
      products: { page: productsPage } = {}
    } = {}
  } = searchState;

  const createAnchor = ref => e => {
    e.preventDefault();

    const yOffset = -67;
    const y = ref.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({top: y, behavior: 'smooth', block: "start"});

  };

  const toStyles = useRef();
  const toProducts = useRef();
  const toNews = useRef();
  const toGuides = useRef();

  useEffect(() => {
    if (productsPage)
    {
      const yOffset = -67;
      const y = toProducts.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth', block: "start"});
    }

  }, [productsPage]);

  const ViewMoreProducts = () => (
    <IfHits>
      <div className="action-box">
        <Link
          to={`/release-dates/?brands[]=${slug}`}
          className="btn btn--outlined"
        >
          {"View more products"}
        </Link>
      </div>
    </IfHits>
  );

  return (
    <>
      <InstantSearch
        indexName="brand"
        searchState={searchState}
        onSearchStateChange={setSearchState}
      >
        <BrandIndex indexId="brand">
          <Configure {...brandOptions(params)} />
          <SingleHit hitComponent={BrandHeader} hitProps={{ location }} />
        </BrandIndex>
        <article className="site-article">
          <section className="site-container hc-tac less-padding-top less-padding-bottom brand--section-select">
            <Index indexId="hero">
              <IfHits>
                <button
                  onClick={createAnchor(toStyles)}
                  className="btn btn--outlined"
                >
                  Styles
                </button>
              </IfHits>
            </Index>

            <Index indexId="products">
              <button
                onClick={createAnchor(toProducts)}
                className="btn btn--outlined"
              >
                Products
              </button>
            </Index>
            <Index indexId="news">
              <IfHits>
                <button
                  onClick={createAnchor(toNews)}
                  className="btn btn--outlined"
                >
                  News
                </button>
              </IfHits>
            </Index>

            <Index indexId="guide">
              <IfHits>
                <button
                  onClick={createAnchor(toGuides)}
                  className="btn btn--outlined"
                >
                  Guides
                </button>
              </IfHits>
            </Index>
          </section>
        </article>
        <article className="site-article hc-bb" ref={toStyles}>
          <section className="site-container full-bleed-mobile less-padding-top">
            <BrandIndex indexId="hero">
              <Configure {...heroOptions(params)} />
              {/* <Hits hitComponent={SubBrand} /> */}
              <CarouselHits
                hitProps={{ parent: `brand:${slug}`, carouselSmall: false }}
                count={6}
                slidesToShow={6}
                infinite={false}
                responsiveness="none"
                className="carousel--hero carousel--brand"
              />
            </BrandIndex>
          </section>
        </article>

        <Index indexId="products">
          <Configure {...getProductsOptions(params)} />
          <article className="site-article" ref={toProducts}>
            <section className="site-container brand-view-container">
              <ProductList
                searchState={productsSearchState}
                showSubBrands={true}
                showSorting={true}
                paginationComponent={ViewMoreProducts}
              />
            </section>
          </article>
        </Index>

        <Index indexId="news">
          <Configure {...newsOptions(params)} />
          <IfHits>
            <article className="site-article hc-gray-bg" ref={toNews}>
              <section className="site-container">
                <div className="three-items">
                  <div className="flex flex__columns flex--center">
                    <div className="sm-12 lg-8">
                      <h2 className="alt-type">Latest news</h2>
                      <div className="three-item-holder">
                        <Hits
                          hitComponent={Result}
                          hitProps={{ showExcerpt: false }}
                        />
                      </div>
                      <div className="action-box">
                        <Link
                          to={`/news/?q=${slug}`}
                          className="btn btn--outlined"
                        >
                          {"View more news"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </article>
          </IfHits>
        </Index>

        <Index indexId="guide">
          <Configure {...guideOptions(params)} />
          <IfHits>
            <article className="site-article hc-gray-bg" ref={toGuides}>
              <section className="site-container">
                <div className="three-items">
                  <div className="flex flex__columns flex--center">
                    <div className="sm-12 lg-8">
                      <h2 className="alt-type">Latest guides</h2>
                      <div className="three-item-holder">
                        <Hits hitComponent={Result} />
                      </div>
                      <div className="action-box">
                        <Link to="/news/" className="btn btn--outlined">
                          {"View more guides"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </article>
          </IfHits>
        </Index>

        <BrandIndex indexId="brand">
          <SingleHit
            hitComponent={BrandFooter}
            hitProps={{ location }}
            notFoundComponent={Fragment}
          />
        </BrandIndex>

        <BrandIndex indexId="subbrandlist">
          <Configure {...subBrandListingOptions(params)} />
          <IfHits>
            <SubBrandList />
          </IfHits>
        </BrandIndex>
      </InstantSearch>
    </>
  );
};

const getExcerpt = ([paragraph = []], ...rest) =>
  reduceTextByNumOfChars(
    paragraph
      .map(particle =>
        typeof particle === "object" ? particle.text : particle
      )
      .join(""),
    ...rest
  );

const today = new Date();


const BrandHeader = ({
  slug,
  name,
  objectID,
  description = [],
  images: {
    logo: {
      alt: logoAlt,
      url: logoUrl,
      url_small: logoUrlSmall
    } = {},
    featured: { url_small: thumbnail } = {}
  } = {},
  seo = {},
  location: { pathname } = {},
  onClickStyles,
  onClickProducts,
  onClickNews,
  onClickGuides
}) => {
  const brand_data = {
    "Brand Name": name,
    "Brand Id": objectID,
    "Brand Slug": slug
  };

  useClevertapEvent("Brand Viewed", brand_data);

  const metaData = {
    title: `Latest ${name} Trainer Releases & Next Drops in ${today.getFullYear()} | The Sole Supplier`,
    description: getExcerpt(description, 160),
    thumbnail,
    url: getUrl(pathname),
    ...seo
  };

  const breadcrumbItems = [
    { pathname: "/brands/", name: "Brands" },
    { pathname, name }
  ];

  return (
    <article className="site-article">
      <section className="site-container less-padding-top less-padding-bottom">
        <Meta {...metaData} />
        <Breadcrumb items={breadcrumbItems} />

        <div className="brand-page-title hc-tac flex--align-middle">
          <img
            className="brand__logo--header"
            alt={logoAlt || getExcerpt(description)}
            src={logoUrlSmall || logoUrl}
          />
          <h1>{name} Trainers</h1>
          <UserInteraction />
        </div>
      </section>
    </article>
  );
};

const BrandFooter = ({ description }) => {
  return (
    <article className="site-article hc-gray-bg">
      <section className="site-container site-container--brand no-padding-top">
        <div className="flex flex__columns flex--center">
          <div className="sm-12 lg-8">
            <article className="brand-description">
              <Paragraphs paragraphs={description} drop_cap={true} />
            </article>
          </div>
        </div>
      </section>
    </article>
  );
};

export default BrandView;
