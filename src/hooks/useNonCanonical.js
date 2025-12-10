import { useReducer, useEffect } from 'react';

const useNonCanonical = (actualPath, canonicalPath) => {
  const [state, reset] = useReducer(() => actualPath, actualPath);

  useEffect(() => {
    reset();
  }, [canonicalPath]);

  return state && canonicalPath && state !== canonicalPath;
};

export default useNonCanonical;
