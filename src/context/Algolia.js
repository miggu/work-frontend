import { createContext } from 'react';
import env from '@beam-australia/react-env';

export const defaultAlgoliaContext = {
  appId: env('ALGOLIA_APP_ID'),
  apiKey: env('ALGOLIA_SEARCH_API_KEY'),
  indexes: {
    main: env('ALGOLIA_INDEX'),
    hot: `${env('ALGOLIA_INDEX')}_order_menu_order`,
    brands: env('ALGOLIA_BRANDS_INDEX'),
    scraper: env("ALGOLIA_SCRAPER_INDEX")
  },
};

export default createContext(defaultAlgoliaContext);
