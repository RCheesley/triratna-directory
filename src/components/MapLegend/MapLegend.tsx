import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { InformationCircleIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";

// One order member on the map. The map's markers and the key both use this, so they always match.
export function OrderMemberDot() {
  return <div className="size-6 rounded-full bg-gray-600" />;
}

// The clusterer draws groups with its default renderer: red when a group has more than 10 order
// members and more than the average group on the map at that moment, otherwise blue. These copy
// its colours and shape, so the key's examples look like the groups on the map. If the map is
// given its own renderer, update these and the explanation below to match.
const SMALLER_GROUP_COLOUR = "#0000ff";
const BIGGER_GROUP_COLOUR = "#ff0000";

function ExampleGroup({ colour, count }: { colour: string; count: number }) {
  return (
    <svg aria-hidden="true" fill={colour} viewBox="0 0 240 240" className="size-8 split:size-12">
      <circle cx="120" cy="120" opacity=".6" r="70" />
      <circle cx="120" cy="120" opacity=".3" r="90" />
      <circle cx="120" cy="120" opacity=".2" r="110" />
      <text
        x="50%"
        y="50%"
        style={{ fill: "#fff" }}
        textAnchor="middle"
        fontSize="50"
        dominantBaseline="middle"
        fontFamily="roboto,arial,sans-serif"
      >
        {count}
      </text>
    </svg>
  );
}

const KEY_SEEN_KEY = "mapKeySeen";

// The key opens by itself the first time someone visits the map, until they've closed it once
function shouldOpenKey() {
  try {
    return localStorage.getItem(KEY_SEEN_KEY) === null;
  } catch {
    // Without storage we couldn't remember it being closed, so don't open it on every visit
    return false;
  }
}

function rememberKeySeen() {
  try {
    localStorage.setItem(KEY_SEEN_KEY, new Date().toISOString());
  } catch {
    // Storage can be unavailable, e.g. in private browsing
  }
}

// Explains what the markers on the order member map mean. It stays open until it is closed on
// purpose (with its close button, the Key button or Escape), so moving the map doesn't hide it.
export default function MapLegend() {
  // Worked out once, so closing the key doesn't change what it started as
  const [openAtFirst] = useState(shouldOpenKey);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const maxHeight = useSpaceAboveButton(buttonRef);

  return (
    <Disclosure as="div" defaultOpen={openAtFirst} className="relative m-2.5">
      {({ open, close }) => (
        <>
          <RememberWhenClosed open={open} />
          <DisclosurePanel
            className="absolute bottom-full left-0 z-10 mb-2 w-[calc(100vw-1.25rem)] overflow-y-auto rounded-lg bg-white p-3 text-sm text-gray-700 shadow-lg ring-1 ring-black/5 split:w-80 split:p-4"
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key === "Escape") close(buttonRef);
            }}
            style={{ maxHeight }}
          >
            <div className="flex items-start justify-between gap-x-2">
              <h2 className="font-semibold text-gray-900">What the map shows</h2>
              <button
                type="button"
                onClick={() => close(buttonRef)}
                className="-m-1 cursor-pointer rounded-md p-1 text-gray-400 hover:text-gray-500 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <span className="sr-only">Close key</span>
                <XMarkIcon aria-hidden="true" className="size-5" />
              </button>
            </div>
            <dl className="mt-2 space-y-1 split:mt-3 split:space-y-3">
              <div className="flex items-center gap-x-3">
                <dt className="flex w-8 flex-none justify-center split:w-12">
                  <OrderMemberDot />
                  <span className="sr-only">Grey dot</span>
                </dt>
                <dd>One order member</dd>
              </div>
              <div className="flex items-center gap-x-3">
                <dt className="flex w-8 flex-none justify-center split:w-12">
                  <ExampleGroup colour={SMALLER_GROUP_COLOUR} count={8} />
                  <span className="sr-only">Blue circle with a number</span>
                </dt>
                <dd>A group, showing how many are in it</dd>
              </div>
              <div className="flex items-center gap-x-3">
                <dt className="flex w-8 flex-none justify-center split:w-12">
                  <ExampleGroup colour={BIGGER_GROUP_COLOUR} count={64} />
                  <span className="sr-only">Red circle with a number</span>
                </dt>
                <dd>A bigger group, with over 10 and more than the average on the map</dd>
              </div>
            </dl>
            <p className="mt-2 split:mt-4">
              Tap a group to zoom in. Colours can change as you move the map.
            </p>
            <p className="mt-2 text-xs text-gray-500 split:mt-3">
              Everyone is shown at their town or neighbourhood, never their home address. People in
              the same place stay grouped however far you zoom in.
            </p>
          </DisclosurePanel>
          <DisclosureButton
            ref={buttonRef}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key === "Escape" && open) close(buttonRef);
            }}
            className="flex cursor-pointer items-center gap-x-1.5 rounded-sm bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-md hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <InformationCircleIcon aria-hidden="true" className="size-5 text-gray-400" />
            Key
          </DisclosureButton>
        </>
      )}
    </Disclosure>
  );
}

// Once the key has been open and is closed again, it has been seen
function RememberWhenClosed({ open }: { open: boolean }) {
  const hasBeenOpen = useRef(false);
  useEffect(() => {
    if (open) {
      hasBeenOpen.current = true;
    } else if (hasBeenOpen.current) {
      rememberKeySeen();
    }
  }, [open]);
  return null;
}

// The space between the top of the map and the Key button, so the open key fits inside the map. On
// phones the map is only the top half of the screen, which is shorter than the key.
const SPACE_ABOVE_KEY = 10 + 8; // The control's margin at the top of the map and the gap below the key

function useSpaceAboveButton(buttonRef: RefObject<HTMLButtonElement | null>) {
  const [space, setSpace] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    if (!button) return;
    let observer: ResizeObserver | undefined;
    let frame: number | undefined;
    let framesLeft = 300; // About five seconds, in case the map never appears

    // The button is drawn into one of Google's control containers, which the map moves into place
    // after this component appears, so keep looking for the map until it's there
    const attach = () => {
      const map = button.closest(".gm-style");
      if (!map) {
        if (framesLeft-- > 0) frame = requestAnimationFrame(attach);
        return;
      }
      const measure = () => {
        const available =
          button.getBoundingClientRect().top - map.getBoundingClientRect().top - SPACE_ABOVE_KEY;
        setSpace(Math.max(available, 0));
      };
      // Google places its controls over the next few frames, so keep measuring until they've settled
      let settlingFrames = 60;
      const measureWhileSettling = () => {
        measure();
        if (settlingFrames-- > 0) frame = requestAnimationFrame(measureWhileSettling);
      };
      measureWhileSettling();
      observer = new ResizeObserver(measure);
      observer.observe(map);
    };
    attach();

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [buttonRef]);

  return space;
}
