import { ListCard } from "./ListCard";
import "./listwrapper.css";
import { useEffect, useRef, useState } from "react";

const OVER_SCANPX = 250;
const itemHeight = 160; // must match .ListCardContainer height in listcard.css
const gap = 10;
export const ListWrapper = (props) => {
  const { products } = props;
  const containerRef = useRef(null);
  const [rangeInd, setRangeInd] = useState(null);
  const rowStride = itemHeight + gap;
  const rows = products.length;
  const containerHeight = Math.max(0, rowStride * rows - gap);

  useEffect(() => {
    const element = containerRef.current;
    let raf = 0;
    let listening = false;
    const update = () => {
      raf = 0;
      const { top } = element.getBoundingClientRect();
      const start = Math.max(0, Math.floor((-top - OVER_SCANPX) / rowStride));
      const end = Math.min(
        rows - 1,
        Math.floor((window.innerHeight - top + OVER_SCANPX) / rowStride),
      );
      setRangeInd((prev) =>
        prev && prev.start === start && prev.end === end
          ? prev
          : { start: start, end: end },
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const stopListening = () => {
      if (listening) {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        listening = false;
      }
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!listening) {
            window.addEventListener("scroll", schedule, { passive: true });
            window.addEventListener("resize", schedule, { passive: true });
            listening = true;
          }
          update();
        } else {
          listening = false;
          setRangeInd(null);
          stopListening();
        }
      },
      { rootMargin: `${OVER_SCANPX}px 0px` },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      stopListening();
    };
  }, [rowStride, rows]);

  const visibleProducts =
    rangeInd && rangeInd.end >= rangeInd.start
      ? products.slice(rangeInd.start, rangeInd.end + 1)
      : [];
  // assume display only one column
  return (
    <div className="ListWrapperContainer">
      <div
        className="ListContainer"
        ref={containerRef}
        style={{ height: containerHeight }}
      >
        {rows > 0 ? (
          <ul
            className="List"
            style={{
              gap,
              transform: `translateY(${(rangeInd?.start ?? 0) * rowStride}px)`,
            }}
          >
            {visibleProducts.map((item, index) => (
              <li key={item.id}>
                <ListCard index={index} {...item} />
              </li>
            ))}
          </ul>
        ) : (
          <div>No Products found</div>
        )}
      </div>
    </div>
  );
};
