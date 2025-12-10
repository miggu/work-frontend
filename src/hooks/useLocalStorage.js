import { useState, useRef, useEffect, useCallback } from 'react';

const tryParse = value => {
  try {
    return JSON.parse(value);
  }
  catch {
    return value;
  }
};

const storageUndefined = (
  typeof localStorage === 'undefined' || localStorage === null);

const readStorage = storageUndefined ? () => {}
      : key => tryParse(localStorage.getItem(key));

const writeStorage = storageUndefined ? () => {}
      : (key, value) => localStorage.setItem(
        key, typeof value === 'object' ? JSON.stringify(value) : `${value}`);

const deleteStorage = storageUndefined ? () => {}
      : key => localStorage.removeItem(key);

const useLocalStorage = (key, defaultValue = null) => {
  const [{ value, updated }, internalSetState] = useState(
    () => ({ value: readStorage(key) }));

  const defaultValueRef = useRef(defaultValue);
  const valueRef = useRef(value === null ? defaultValueRef.current : value);

  const setState = useCallback((state = {}) => {
    const { value } = state;
    internalSetState(state);
    valueRef.current = value;
  }, []);

  const onStorage = useCallback(({
    storageArea, key: eventKey, newValue,
  }) => {
    if (storageArea === localStorage && eventKey === key) {
      setState({ value: tryParse(newValue), updated: false });
    }
  }, [key, setState]);

  useEffect(() => {
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
    };
  }, [onStorage]);

  return [
    value === null ? defaultValueRef.current : value,
    useCallback(input => {
      const value = typeof input === 'function'
            ? input(valueRef.current) : input;
      writeStorage(key, value);
      setState({ value, updated: true });
    }, [key, setState]),
    useCallback(() => {
      deleteStorage(key);
      setState({ value: null, updated: true });
    }, [key, setState]),
    valueRef,
    updated
  ];
};

export default useLocalStorage;
