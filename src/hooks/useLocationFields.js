import { useState, useRef, useEffect } from 'react';
import { useLocation, useHistory } from 'react-router-dom';

const useLocationFields = (fieldsToDiscard = []) => {
  const { replace } = useHistory();
  const location = useLocation();
  const { pathname, state: locationState = {} } = location;
  const locationRef = useRef();

  const [state, setState] = useState(locationState);
  const stateRef = useRef();

  useEffect(() => {
    locationRef.current = location;
    stateRef.current = locationState;
  });

  useEffect(() => {
    setState(stateRef.current);
  }, [pathname]);

  const fieldNamesJson = JSON.stringify(fieldsToDiscard);

  useEffect(() => {
    const fieldNames = JSON.parse(fieldNamesJson);
    const state = stateRef.current;

    const nextState = Object.assign(
      {}, ...Object.keys(state)
        .filter(key => !fieldNames.includes(key))
        .map(key => ({ [key]: state[key] })));

    if (fieldNames.length > 0) replace({
      ...locationRef.current, state: nextState,
    });
  }, [fieldNamesJson, replace]);

  return state;
};

export default useLocationFields;
