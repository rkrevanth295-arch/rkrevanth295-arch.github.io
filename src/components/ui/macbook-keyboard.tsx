import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const KEY_SHADOW =
  'rgb(13, 13, 15) 0px -0.5px 2px 0px inset, rgb(13, 13, 15) -0.5px 0px 2px 0px inset';

function KeyCap({
  children,
  widthClass = 'w-6',
  heightClass = 'h-6',
  innerClassName = 'items-center justify-center',
}: {
  children: ReactNode;
  widthClass?: string;
  heightClass?: string;
  innerClassName?: string;
}) {
  return (
    <div className="cursor-pointer rounded-[4px] bg-white/[0.2] p-[0.5px] shadow-md shadow-white/50 transition duration-100 hover:scale-[0.98] hover:shadow-none">
      <div
        className={cn(
          'flex rounded-[3.5px] bg-[#0A090D]',
          heightClass,
          widthClass,
          innerClassName
        )}
        style={{ boxShadow: KEY_SHADOW }}
      >
        {children}
      </div>
    </div>
  );
}

function DualCharKey({ top, bottom }: { top: string; bottom: string }) {
  return (
    <KeyCap>
      <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
        <span className="block">{top}</span>
        <span className="block">{bottom}</span>
      </div>
    </KeyCap>
  );
}

function SingleCharKey({ label }: { label: string }) {
  return (
    <KeyCap>
      <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
        <span className="block">{label}</span>
      </div>
    </KeyCap>
  );
}

export function MacBookKeyboard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex w-full items-center justify-center overflow-hidden py-8 sm:py-14 md:py-16',
        className
      )}
    >
      <div className="mx-auto h-fit w-fit origin-center scale-[0.82] rounded-md bg-zinc-800 p-1 sm:scale-[1.28] md:scale-[1.52]">
        {/* Function Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KeyCap widthClass="w-10" innerClassName="items-end justify-start pl-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-start justify-center text-[5px] text-white">
              esc
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                <path d="M12 5l0 .01" />
                <path d="M17 7l0 .01" />
                <path d="M19 12l0 .01" />
                <path d="M17 17l0 .01" />
                <path d="M12 19l0 .01" />
                <path d="M7 17l0 .01" />
                <path d="M5 12l0 .01" />
                <path d="M7 7l0 .01" />
              </svg>
              <span className="mt-1 inline-block">F1</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                <path d="M12 5l0 -2" />
                <path d="M17 7l1.4 -1.4" />
                <path d="M19 12l2 0" />
                <path d="M17 17l1.4 1.4" />
                <path d="M12 19l0 2" />
                <path d="M7 17l-1.4 1.4" />
                <path d="M6 12l-2 0" />
                <path d="M7 7l-1.4 -1.4" />
              </svg>
              <span className="mt-1 inline-block">F2</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z" />
                <path d="M3 10h18" />
                <path d="M10 3v18" />
              </svg>
              <span className="mt-1 inline-block">F3</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                <path d="M21 21l-6 -6" />
              </svg>
              <span className="mt-1 inline-block">F4</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z" />
                <path d="M5 10a7 7 0 0 0 14 0" />
                <path d="M8 21l8 0" />
                <path d="M12 17l0 4" />
              </svg>
              <span className="mt-1 inline-block">F5</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
              </svg>
              <span className="mt-1 inline-block">F6</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M21 5v14l-8 -7z" />
                <path d="M10 5v14l-8 -7z" />
              </svg>
              <span className="mt-1 inline-block">F7</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M4 5v14l12 -7z" />
                <path d="M20 5l0 14" />
              </svg>
              <span className="mt-1 inline-block">F8</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M3 5v14l8 -7z" />
                <path d="M14 5v14l8 -7z" />
              </svg>
              <span className="mt-1 inline-block">F9</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
                <path d="M16 10l4 4m0 -4l-4 4" />
              </svg>
              <span className="mt-1 inline-block">F10</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M15 8a5 5 0 0 1 0 8" />
                <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
              </svg>
              <span className="mt-1 inline-block">F11</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                <path d="M15 8a5 5 0 0 1 0 8" />
                <path d="M17.7 5a9 9 0 0 1 0 14" />
                <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
              </svg>
              <span className="mt-1 inline-block">F12</span>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
              <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95% p-px">
                <div className="h-full w-full rounded-full bg-black" />
              </div>
            </div>
          </KeyCap>
        </div>

        {/* Number Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <DualCharKey top="~" bottom="`" />
          <DualCharKey top="!" bottom="1" />
          <DualCharKey top="@" bottom="2" />
          <DualCharKey top="#" bottom="3" />
          <DualCharKey top="$" bottom="4" />
          <DualCharKey top="%" bottom="5" />
          <DualCharKey top="^" bottom="6" />
          <DualCharKey top="&" bottom="7" />
          <DualCharKey top="*" bottom="8" />
          <DualCharKey top="(" bottom="9" />
          <DualCharKey top=")" bottom="0" />
          <DualCharKey top="—" bottom="_" />
          <DualCharKey top="+" bottom="=" />
          <KeyCap widthClass="w-10" innerClassName="items-end justify-end pr-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-end justify-center text-[5px] text-white">
              delete
            </div>
          </KeyCap>
        </div>

        {/* QWERTY Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KeyCap widthClass="w-10" innerClassName="items-end justify-start pl-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-start justify-center text-[5px] text-white">
              tab
            </div>
          </KeyCap>
          {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((ch) => (
            <SingleCharKey key={ch} label={ch} />
          ))}
          <DualCharKey top="{" bottom="[" />
          <DualCharKey top="}" bottom="]" />
          <DualCharKey top="|" bottom="\" />
        </div>

        {/* Home Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KeyCap widthClass="w-[2.8rem]" innerClassName="items-end justify-start pl-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-start justify-center text-[5px] text-white">
              caps lock
            </div>
          </KeyCap>
          {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'].map((ch) => (
            <SingleCharKey key={ch} label={ch} />
          ))}
          <DualCharKey top=":" bottom=";" />
          <DualCharKey top='"' bottom="'" />
          <KeyCap widthClass="w-[2.85rem]" innerClassName="items-end justify-end pr-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-end justify-center text-[5px] text-white">
              return
            </div>
          </KeyCap>
        </div>

        {/* Bottom Alpha Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KeyCap widthClass="w-[3.65rem]" innerClassName="items-end justify-start pl-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-start justify-center text-[5px] text-white">
              shift
            </div>
          </KeyCap>
          {['Z', 'X', 'C', 'V', 'B', 'N', 'M'].map((ch) => (
            <SingleCharKey key={ch} label={ch} />
          ))}
          <DualCharKey top="<" bottom="," />
          <DualCharKey top=">" bottom="." />
          <DualCharKey top="?" bottom="/" />
          <KeyCap widthClass="w-[3.65rem]" innerClassName="items-end justify-end pr-[4px] pb-[2px]">
            <div className="flex w-full flex-col items-end justify-center text-[5px] text-white">
              shift
            </div>
          </KeyCap>
        </div>

        {/* Modifiers & Spacebar Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KeyCap>
            <div className="flex h-full w-full flex-col items-center justify-between py-[4px] text-[5px] text-white">
              <div className="flex w-full justify-end pr-1">
                <span className="block">fn</span>
              </div>
              <div className="flex w-full justify-start pl-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                  <path d="M3.6 9h16.8" />
                  <path d="M3.6 15h16.8" />
                  <path d="M11.5 3a17 17 0 0 0 0 18" />
                  <path d="M12.5 3a17 17 0 0 1 0 18" />
                </svg>
              </div>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex h-full w-full flex-col items-center justify-between py-[4px] text-[5px] text-white">
              <div className="flex w-full justify-end pr-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                  <path d="M6 15l6 -6l6 6" />
                </svg>
              </div>
              <div className="flex w-full justify-start pl-1">
                <span className="block">control</span>
              </div>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex h-full w-full flex-col items-center justify-between py-[4px] text-[5px] text-white">
              <div className="flex w-full justify-end pr-1">
                <svg fill="none" viewBox="0 0 32 32" className="h-[6px] w-[6px]">
                  <rect stroke="currentColor" strokeWidth={2} x={18} y={5} width={10} height={2} />
                  <polygon stroke="currentColor" strokeWidth={2} points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 " />
                </svg>
              </div>
              <div className="flex w-full justify-start pl-1">
                <span className="block">option</span>
              </div>
            </div>
          </KeyCap>

          <KeyCap widthClass="w-8">
            <div className="flex h-full w-full flex-col items-center justify-between py-[4px] text-[5px] text-white">
              <div className="flex w-full justify-end pr-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                  <path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10" />
                </svg>
              </div>
              <div className="flex w-full justify-start pl-1">
                <span className="block">command</span>
              </div>
            </div>
          </KeyCap>

          <KeyCap widthClass="w-[8.2rem]">
            <div className="flex w-full flex-col items-center justify-center text-[5px] text-white" />
          </KeyCap>

          <KeyCap widthClass="w-8">
            <div className="flex h-full w-full flex-col items-center justify-between py-[4px] text-[5px] text-white">
              <div className="flex w-full justify-start pl-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-[6px] w-[6px]">
                  <path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10" />
                </svg>
              </div>
              <div className="flex w-full justify-start pl-1">
                <span className="block">command</span>
              </div>
            </div>
          </KeyCap>

          <KeyCap>
            <div className="flex h-full w-full flex-col items-center justify-between py-[4px] text-[5px] text-white">
              <div className="flex w-full justify-start pl-1">
                <svg fill="none" viewBox="0 0 32 32" className="h-[6px] w-[6px]">
                  <rect stroke="currentColor" strokeWidth={2} x={18} y={5} width={10} height={2} />
                  <polygon stroke="currentColor" strokeWidth={2} points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 " />
                </svg>
              </div>
              <div className="flex w-full justify-start pl-1">
                <span className="block">option</span>
              </div>
            </div>
          </KeyCap>

          {/* Arrow cluster */}
          <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
            <KeyCap widthClass="w-6" heightClass="h-3">
              <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
                  <path d="M12 6l-6 9h12z" />
                </svg>
              </div>
            </KeyCap>
            <div className="flex">
              <KeyCap widthClass="w-6" heightClass="h-3">
                <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
                    <path d="M6 12l9-6v12z" />
                  </svg>
                </div>
              </KeyCap>
              <KeyCap widthClass="w-6" heightClass="h-3">
                <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
                    <path d="M12 18l-6-9h12z" />
                  </svg>
                </div>
              </KeyCap>
              <KeyCap widthClass="w-6" heightClass="h-3">
                <div className="flex w-full flex-col items-center justify-center text-[5px] text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
                    <path d="M18 12l-9-6v12z" />
                  </svg>
                </div>
              </KeyCap>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MacBookKeyboard;
