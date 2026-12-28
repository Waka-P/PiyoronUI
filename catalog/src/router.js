// ページの切り替え(URL の # のあとにページの名前を書く。静的な置き場所でもそのまま動く)

import { useEffect, useState } from 'react';

// 今のページの名前(# がなければ start)
function current() {
  return location.hash.replace(/^#\/?/, '') || 'start';
}

// ページを移る
export function go(id) {
  location.hash = id === 'start' ? '/' : `/${id}`;
}

// 今のページの名前を使う(# が変わると描き直す)
export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    // # が変わったら、ページを変えて先頭へ戻す
    const onChange = () => {
      setRoute(current());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
