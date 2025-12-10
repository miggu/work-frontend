import { useState, useEffect } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import qs from 'qs';

const serialiseSearch = (search = {}) => (
  `?${qs.stringify(search, { arrayFormat: 'brackets' })}`);

const deserialiseSearch = (search = '?') => qs.parse(search.slice(1));

const serialiseLocation = ({ search = {}, ...rest }) => ({
  search: serialiseSearch(search), ...rest,
});

const deserialiseLocation = ({ search = '?', ...rest }) => ({
  search: deserialiseSearch(search), ...rest,
});

const useLocationState = (
  toLocation = (state = {}) => ({ state }),
  fromLocation = ({ state = {} }) => state,
) => {
  const location = useLocation();
  const history = useHistory();
  const { createHref, push, listen } = history;

  const [state, setState] = useState(() => fromLocation(
    deserialiseLocation(location)));

  useEffect(() => listen(location => setState(fromLocation(
    deserialiseLocation(location)))), [history, listen, fromLocation]);

  const withLocation = f => state => f({
    ...location, ...serialiseLocation(toLocation(state)) });

  return [state, withLocation(push), withLocation(createHref)];
};

export default useLocationState;
