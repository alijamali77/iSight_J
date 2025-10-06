import { observer } from "mobx-react-lite";
import { store, useStore } from "../../app/stores/store";
import { useMemo, useRef, useEffect, useCallback } from "react";

export default observer(function Pagination() {
  const {
    commonStore: { pagination },
  } = useStore();

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // ---- Coalesced navigation (جمع کردن کلیک‌های پشت‌سرهم) ----
  const debounceMs = 120; // می‌تونی 150-250 هم بذاری
  const timerRef = useRef(null);
  const pendingTargetRef = useRef(pagination.currentPage);

  // اگر صفحه از سمت استور تغییر کرد، پنـدینگ رو هم همگام کن
  useEffect(() => {
    pendingTargetRef.current = pagination.currentPage;
  }, [pagination.currentPage]);

  const commitNavigation = useCallback(() => {
    timerRef.current = null;
    const target = clamp(
      pendingTargetRef.current,
      1,
      pagination.totalPages || 1
    );
    if (target !== pagination.currentPage) {
      store.commonStore.changePage(target);
    }
  }, [pagination.currentPage, pagination.totalPages]);

  const scheduleNavigation = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(commitNavigation, debounceMs);
  }, [commitNavigation]);

  const goTo = useCallback(
    (page) => {
      if (!pagination.totalPages) return;
      pendingTargetRef.current = clamp(page, 1, pagination.totalPages);
      scheduleNavigation();
    },
    [pagination.totalPages, scheduleNavigation]
  );

  const goNext = useCallback(() => goTo(pendingTargetRef.current + 1), [goTo]);
  const goPrev = useCallback(() => goTo(pendingTargetRef.current - 1), [goTo]);

  useEffect(() => () => timerRef.current && clearTimeout(timerRef.current), []);

  // ---- ساخت لیست صفحات: ۲ اول + پنجره ۵تایی اطراف فعلی + ۲ آخر ----
  const pages = useMemo(() => {
    const total = pagination.totalPages || 0;
    const current = pagination.currentPage || 1;
    if (total === 0) return [];

    const windowSize = 5;
    let start = Math.max(1, current - Math.floor(windowSize / 2));
    let end = Math.min(total, start + windowSize - 1);
    // اگر پنجره کمتر از ۵ شد، از سمت چپ جبران کن
    start = Math.max(1, Math.min(start, end - windowSize + 1));

    const set = new Set();
    // دو تای اول
    set.add(1);
    if (total >= 2) set.add(2);
    // پنجره میانی
    for (let i = start; i <= end; i++) set.add(i);
    // دو تای آخر
    if (total >= 2) set.add(total - 1);
    set.add(total);

    return Array.from(set).filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  }, [pagination.currentPage, pagination.totalPages]);

  // برای نمایش «…» بین فاصله‌ها
  const renderPages = () => {
    const items = [];
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      const prev = pages[i - 1];
      if (i > 0 && p - prev > 1) {
        items.push(
          <li key={`gap-${prev}-${p}`} className="mx-1 select-none opacity-60">
            …
          </li>
        );
      }
      items.push(
        <li
          key={p}
          onClick={() => goTo(p)}
          className={`mx-1 pointer select-none pr-0 ${
            p === pagination.currentPage
              ? "font-bold border  rounded-full border-black"
              : ""
          }`}
          aria-current={p === pagination.currentPage ? "page" : undefined}
          role="button"
        >
          {p}
        </li>
      );
    }
    return items;
  };

  const atStart = pagination.currentPage <= 1;
  const atEnd = pagination.currentPage >= (pagination.totalPages || 1);

  return (
    <ul className="text-base flex gap-3 items-center justify-center my-5">
      {pagination.totalPages > 0 && (
        <li
          onClick={() => (!atStart ? goPrev() : null)}
          className={`color-9 flex items-center gap-1 mr-3 select-none ${
            atStart ? "opacity-40 cursor-not-allowed" : "pointer"
          }`}
          aria-disabled={atStart}
          role="button"
        >
          <svg className="w-5 h-5" style={{ transform: "rotate(90deg)" }}>
            <use href="#icon-colored-arrow-down"></use>
          </svg>
          Prev
        </li>
      )}

      {renderPages()}

      {pagination.totalPages > 0 && (
        <li
          onClick={() => (!atEnd ? goNext() : null)}
          className={`color-9 flex items-center gap-1 ml-3 select-none ${
            atEnd ? "opacity-40 cursor-not-allowed" : "pointer"
          }`}
          aria-disabled={atEnd}
          role="button"
        >
          Next
          <svg className="w-4 h-4" style={{ transform: "rotate(-90deg)" }}>
            <use href="#icon-colored-arrow-down"></use>
          </svg>
        </li>
      )}
    </ul>
  );
});
