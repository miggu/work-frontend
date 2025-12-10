import React, { useMemo, useCallback } from 'react';
import { translatable } from 'react-instantsearch-core';
import { connectPagination } from 'react-instantsearch-dom';
import classNames from 'classnames';

const isMiddleClick = event => event.button === 1;

const isSpecialClick = event => Boolean(
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
    || isMiddleClick(event));

const handleClick = (handler = () => {}) => event => {
  if (isSpecialClick(event)) return;
  handler();
  event.preventDefault();
};

const createClassNames = (block, prefix = 'ais') => (...elements) => {
  const suitElements = elements
    .filter(element => element || element === '')
    .map(element => {
      const baseClassName = `${prefix}-${block}`;

      return element ? `${baseClassName}-${element}` : baseClassName;
    });

  return classNames(suitElements);
};

const cx = createClassNames('Pagination');

const getPages = (currentPage, maxPages, maxSize, defaultOffset) => {
  const size = Math.min(maxSize, maxPages);

  const minRight = Math.max(0, size - defaultOffset - 1);
  const left = currentPage <= defaultOffset ? currentPage :
        currentPage >= maxPages - minRight ? size - (maxPages - currentPage) :
        defaultOffset + 1;

  const first = currentPage - left;
  return [...Array(size)].map((x, i) => first + i + 1);
};

const List = ({
  createURL, items, onSelect,
}) => {
  const renderItem = ({
    label, ariaLabel, key, value, selected, disabled, modifier,
  }) => disabled ? (
    <li key={key || value} className={cx('item', 'item--disabled', modifier)}>
      <span className={cx('link', 'link--disabled')}>
        { label === undefined ? value : label }
      </span>
    </li>
  ) : (
    <li key={key || value}
        className={cx('item', modifier, selected && 'item-selected')}>
      <a className={cx('link', selected && 'link--selected')}
         href={createURL(value)} aria-label={ariaLabel}
         onClick={handleClick(() => onSelect(value))}>
        { label === undefined ? value : label }
      </a>
    </li>
  );

  return (<ul className={cx('list')}>{items.map(renderItem)}</ul>);
};

const paginationTranslatable = translatable({
  separator: '...',
  previous: '‹',
  next: '›',
  first: '«',
  last: '»',
  page: value => value.toString(),
  ariaPrevious: 'Previous page',
  ariaNext: 'Next page',
  ariaFirst: 'First page',
  ariaLast: 'Last page',
  ariaPage: value => `Page ${value.toString()}`,
});

const Pagination = connectPagination(paginationTranslatable(({
  listComponent: ListComponent = List,
  showFirst = true, showPrevious = true, showNext = true, showLast = true,
  totalPages = Infinity, nbPages, translate,
  refine: onSelect, currentRefinement: currentPage,
  getPrePages = () => [], getPostPages = ({ currentPage }) => [currentPage + 49],
  defaultOffset = 7, maxSize = 9, className, ...props
}) => {
  const maxPages = Math.min(nbPages, totalPages);
  const lastPage = maxPages;

  const fromPage = useCallback(value => ({
    key: `${value}`,
    modifier: 'item--page',
    label: translate('page', value),
    ariaLabel: translate('ariaPage', value),
    value,
    selected: value === currentPage,
  }), [currentPage, translate]);

  const inRange = useCallback(
    value => value > 0 && value <= lastPage, [lastPage]);

  const prePages = useMemo(
    () => getPrePages({ currentPage, lastPage }).filter(inRange).map(fromPage),
    [currentPage, lastPage, inRange, fromPage, getPrePages]);
  const postPages = useMemo(
    () => getPostPages({ currentPage, lastPage }).filter(inRange).map(fromPage),
    [currentPage, lastPage, inRange, fromPage, getPostPages]);

  const preSeparator = {
    key: 'pre-separator',
    modifier: 'item--separator',
    disabled: true,
    label: translate('separator'),
    value: 1,
  };

  const postSeparator = {
    key: 'post-separator',
    modifier: 'item--separator',
    disabled: true,
    label: translate('separator'),
    value: 1,
  };

  const items = [
    ...(showFirst ? [{
      key: 'first',
      modifier: 'item--firstPage',
      disabled: currentPage === 1,
      label: translate('first'),
      ariaLabel: translate('ariaFirst'),
      value: 1,
    }] : []),
    ...(showPrevious ? [{
      key: 'previous',
      modifier: 'item--previousPage',
      disabled: currentPage === 1,
      label: translate('previous'),
      ariaLabel: translate('ariaPrevious'),
      value: currentPage - 1,
    }] : []),

    ...prePages,
    ...(prePages.length > 0 ? [preSeparator] : []),
    ...getPages(currentPage, maxPages, maxSize, defaultOffset).map(fromPage),
    ...(postPages.length > 0 ? [postSeparator] : []),
    ...postPages,

    ...(showNext ? [{
      key: 'next',
      modifier: 'item--nextPage',
      disabled: currentPage === lastPage || lastPage <= 1,
      label: translate('next'),
      ariaLabel: translate('ariaNext'),
      value: currentPage + 1,
    }] : []),
    ...(showLast ? [{
      key: 'last',
      modifier: 'item--lastPage',
      disabled: currentPage === lastPage || lastPage <= 1,
      label: translate('last'),
      value: lastPage,
      ariaLabel: translate('ariaLast'),
    }] : []),
  ];

  return (
    <div className={classNames(cx(''), className)}>
      <ListComponent items={items} onSelect={onSelect} {...props} />
    </div>
  );
}));

export default Pagination;
