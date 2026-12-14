import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getJson } from '../api/client.js';

type Props<T> = {
  title: string;
  description: string;
  endpoint: string;
  emptyText: string;
  selectItems: (response: T) => ReactNode[];
};

export function CapabilityCard<T>({ title, description, endpoint, emptyText, selectItems }: Props<T>) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [items, setItems] = useState<ReactNode[]>([]);
  const selectItemsRef = useRef(selectItems);
  selectItemsRef.current = selectItems;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    getJson<T>(endpoint)
      .then((response) => {
        if (active) setItems(selectItemsRef.current(response));
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [endpoint]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!loading && error && <p role="alert">Unable to load {title.toLowerCase()} - {error}</p>}
        {!loading && !error && items.length === 0 && <p>{emptyText}</p>}
        {!loading && !error && items.length > 0 && <ul className="list-unstyled mb-0">{items.map((item, index) => <li className="mb-2" key={index}>{item}</li>)}</ul>}
      </div>
    </section>
  );
}
