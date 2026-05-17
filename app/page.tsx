"use client";

import { useMemo, useState } from "react";

type TabId = "tickets" | "search" | "departures" | "more";

type IconProps = {
  active?: boolean;
  className?: string;
};

type IconComponent = (props: IconProps) => React.ReactNode;

type TabConfig = {
  id: TabId;
  label: string;
  title: string;
  Icon: IconComponent;
};

type MoreRow = {
  label: string;
  Icon: IconComponent;
};

const tabs: TabConfig[] = [
  { id: "tickets", label: "Billetter", title: "Billetter", Icon: TicketTabIcon },
  { id: "search", label: "Reisesøk", title: "Reisesøk", Icon: RouteTabIcon },
  { id: "departures", label: "Avganger", title: "Avganger", Icon: StopTabIcon },
  { id: "more", label: "Mer", title: "Mer", Icon: MoreTabIcon }
];

const savedPlaces = [
  { name: "Hjem", action: "Velg adresse", Icon: HomeCircleIcon },
  { name: "Jobb", action: "Velg adresse", Icon: BriefcaseCircleIcon }
];

const moreRows: MoreRow[] = [
  { label: "Utløpte billetter", Icon: TicketBurstIcon },
  { label: "Hent billett", Icon: DownloadTrayIcon },
  { label: "Betaling", Icon: PaymentIcon },
  { label: "Hjelp og kontakt", Icon: InfoCircleIcon },
  { label: "Innstillinger", Icon: GearIcon }
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabId>("tickets");
  const [departureMode, setDepartureMode] = useState<"favorites" | "nearest">(
    "favorites"
  );

  const activeConfig = useMemo(
    () => tabs.find((tab) => tab.id === activeTab) ?? tabs[0],
    [activeTab]
  );

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto min-h-screen max-w-[590px] bg-black shadow-2xl shadow-black/60">
        <AppShell
          activeTab={activeTab}
          title={activeConfig.title}
          onTabChange={setActiveTab}
        >
          {activeTab === "tickets" && <TicketScreen />}
          {activeTab === "search" && <SearchScreen />}
          {activeTab === "departures" && (
            <DeparturesScreen
              mode={departureMode}
              onModeChange={setDepartureMode}
            />
          )}
          {activeTab === "more" && <MoreScreen />}
        </AppShell>
      </div>
    </main>
  );
}

function AppShell({
  activeTab,
  children,
  onTabChange,
  title
}: {
  activeTab: TabId;
  children: React.ReactNode;
  onTabChange: (tab: TabId) => void;
  title: string;
}) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-black">
      <header className="relative flex h-[132px] shrink-0 items-end justify-center border-b border-white/10 bg-[#101010] px-6 pb-[21px]">
        <h1 className="text-[25px] font-bold leading-none tracking-normal text-white">
          {title}
        </h1>
        <HeaderAction activeTab={activeTab} />
      </header>
      <section className="flex-1 overflow-y-auto pb-[124px] pt-6">
        {children}
      </section>
      <BottomNavigation activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}

function HeaderAction({ activeTab }: { activeTab: TabId }) {
  const iconClass =
    "absolute right-8 bottom-[17px] h-[34px] w-[34px] text-white";

  if (activeTab === "tickets") {
    return <HelpBubbleIcon className={iconClass} />;
  }

  if (activeTab === "search") {
    return <SlidersIcon className={iconClass} />;
  }

  if (activeTab === "departures") {
    return <SearchIcon className={iconClass} />;
  }

  return null;
}

function TicketScreen() {
  return (
    <div className="px-[22px]">
      <DarkCard className="mt-[25px] h-[237px] items-center justify-center px-6">
        <p className="text-center text-[17px] font-medium text-[#8f8f94]">
          Du har ingen gyldige billetter
        </p>
        <div className="absolute bottom-[24px] left-[22px] h-[17px] w-[144px] bg-[#2d2d30]" />
        <div className="absolute bottom-[24px] right-[22px] h-[17px] w-[144px] bg-[#2d2d30]" />
      </DarkCard>

      <div className="fixed bottom-[140px] left-1/2 w-[calc(100%-44px)] max-w-[546px] -translate-x-1/2">
        <button className="h-[76px] w-full rounded-[12px] bg-[#00b642] text-[26px] font-extrabold tracking-normal text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06)] active:scale-[0.99]">
          NY BILLETT
        </button>
      </div>
    </div>
  );
}

function SearchScreen() {
  return (
    <div className="px-[22px]">
      <DarkCard className="relative h-[200px] overflow-visible">
        <div className="flex h-1/2 items-center border-b border-white/10 px-[22px]">
          <span className="w-[68px] text-[20px] font-bold">Fra</span>
          <LocationArrowIcon className="mr-[10px] h-[31px] w-[31px] text-[#0a84ff]" />
          <span className="text-[20px] font-medium">Min posisjon</span>
        </div>
        <div className="flex h-1/2 items-center px-[22px]">
          <span className="w-[68px] text-[20px] font-bold">Til</span>
          <span className="text-[20px] font-medium text-[#dfdfe3]">
            Velg sted
          </span>
        </div>
        <button
          aria-label="Bytt fra og til"
          className="absolute right-[40px] top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#a9a9b0] bg-[#2a2a2e] text-white"
        >
          <SwapVerticalIcon className="h-[31px] w-[31px]" />
        </button>
      </DarkCard>

      <div className="mt-[89px] flex items-center justify-between px-[28px]">
        <h2 className="text-[18px] font-medium uppercase text-[#d8d8de]">
          Mine steder
        </h2>
        <button className="text-[18px] font-medium text-[#0a84ff]">
          Legg til
        </button>
      </div>

      <DarkCard className="mt-[14px] overflow-hidden">
        {savedPlaces.map((place, index) => (
          <div
            className="flex h-[78px] items-center px-[22px]"
            key={place.name}
          >
            <span className="text-[21px] font-bold">{place.name}</span>
            <button className="ml-auto text-[20px] font-medium text-[#0a84ff]">
              {place.action}
            </button>
            <span className="ml-[12px] flex h-[40px] w-[40px] items-center justify-center rounded-full border-2 border-[#bdbdc3] text-white">
              <place.Icon className="h-[28px] w-[28px]" />
            </span>
            {index === 0 && (
              <div className="absolute left-[28px] right-0 top-[78px] h-px bg-white/10" />
            )}
          </div>
        ))}
      </DarkCard>
    </div>
  );
}

function DeparturesScreen({
  mode,
  onModeChange
}: {
  mode: "favorites" | "nearest";
  onModeChange: (mode: "favorites" | "nearest") => void;
}) {
  return (
    <div className="px-[42px]">
      <SegmentedControl mode={mode} onModeChange={onModeChange} />

      <div className="mt-[36px] flex h-[210px] items-center justify-center rounded-[4px] border border-[#232326] px-4 text-center">
        <div>
          <h2 className="text-[22px] font-bold">Du har ingen favoritter</h2>
          <p className="mt-[14px] text-[17px] font-medium text-[#f0f0f3]">
            Trykk på stjernen for å merke en favoritt.
          </p>
        </div>
      </div>
    </div>
  );
}

function MoreScreen() {
  return (
    <div className="px-[29px] pt-[1px]">
      <DarkCard className="overflow-hidden">
        {moreRows.map((row, index) => (
          <ListRow
            Icon={row.Icon}
            isLast={index === moreRows.length - 1}
            key={row.label}
            label={row.label}
          />
        ))}
      </DarkCard>
    </div>
  );
}

function DarkCard({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative flex w-full flex-col rounded-[12px] bg-[#1c1c1e] shadow-[0_0_0_1px_rgba(255,255,255,0.025)] ${className}`}
    >
      {children}
    </div>
  );
}

function ListRow({
  Icon,
  isLast,
  label
}: {
  Icon: IconComponent;
  isLast: boolean;
  label: string;
}) {
  return (
    <div className="relative flex h-[94px] items-center px-[28px]">
      <Icon className="mr-[28px] h-[38px] w-[38px] text-[#0a84ff]" />
      <span className="text-[21px] font-bold">{label}</span>
      <ChevronIcon className="ml-auto h-[28px] w-[28px] text-[#5b5b60]" />
      {!isLast && (
        <div className="absolute bottom-0 left-[28px] right-0 h-px bg-white/10" />
      )}
    </div>
  );
}

function SegmentedControl({
  mode,
  onModeChange
}: {
  mode: "favorites" | "nearest";
  onModeChange: (mode: "favorites" | "nearest") => void;
}) {
  return (
    <div className="mx-auto flex h-[44px] w-[238px] rounded-[8px] bg-[#3c3c40] p-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
      <button
        className={`flex-1 rounded-[7px] text-[18px] font-bold ${
          mode === "favorites"
            ? "bg-[#7c7c84] text-white"
            : "text-[#ededf1]"
        }`}
        onClick={() => onModeChange("favorites")}
      >
        Favoritter
      </button>
      <button
        className={`flex-1 rounded-[7px] text-[18px] font-bold ${
          mode === "nearest" ? "bg-[#7c7c84] text-white" : "text-[#ededf1]"
        }`}
        onClick={() => onModeChange("nearest")}
      >
        Nærmeste
      </button>
    </div>
  );
}

function BottomNavigation({
  activeTab,
  onTabChange
}: {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}) {
  return (
    <nav className="fixed bottom-0 left-1/2 z-10 h-[118px] w-full max-w-[590px] -translate-x-1/2 border-t border-white/10 bg-[#151515] pb-[max(18px,env(safe-area-inset-bottom))] pt-[12px]">
      <div className="grid h-[77px] grid-cols-4 items-start">
        {tabs.map((tab) => (
          <BottomTab
            active={tab.id === activeTab}
            Icon={tab.Icon}
            key={tab.id}
            label={tab.label}
            onClick={() => onTabChange(tab.id)}
          />
        ))}
      </div>
      <div className="mx-auto mt-[5px] h-[5px] w-[181px] rounded-full bg-white" />
    </nav>
  );
}

function BottomTab({
  active,
  Icon,
  label,
  onClick
}: {
  active: boolean;
  Icon: IconComponent;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`flex h-[72px] flex-col items-center justify-start gap-[6px] text-[16px] font-medium ${
        active ? "text-[#0a84ff]" : "text-[#8d8d93]"
      }`}
      onClick={onClick}
    >
      <Icon
        active={active}
        className={`h-[31px] w-[48px] ${active ? "text-[#0a84ff]" : ""}`}
      />
      <span>{label}</span>
    </button>
  );
}

function Svg({
  children,
  className,
  viewBox = "0 0 48 48"
}: {
  children: React.ReactNode;
  className?: string;
  viewBox?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

function TicketTabIcon({ active, className }: IconProps) {
  const color = active ? "#0a84ff" : "currentColor";
  return (
    <Svg className={className}>
      <rect
        height="21"
        rx="1.5"
        stroke={color}
        strokeWidth="2.2"
        width="36"
        x="6"
        y="13"
      />
      <path d="M10 18H17" stroke={color} strokeLinecap="round" strokeWidth="1.8" />
      <path d="M31 18H38" stroke={color} strokeLinecap="round" strokeWidth="1.8" />
      <path
        d="M21 16C24.5 18 26.5 22 27 28"
        stroke={color}
        strokeLinecap="round"
        strokeWidth="1.7"
      />
      <path
        d="M16 18C21 20 23 24.5 23.5 31"
        stroke={color}
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </Svg>
  );
}

function RouteTabIcon({ active, className }: IconProps) {
  const color = active ? "#0a84ff" : "currentColor";
  return (
    <Svg className={className}>
      <path
        d="M17 11L33 20L31 37L16 28L17 11Z"
        fill={active ? color : "none"}
        stroke={color}
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
      <path
        d="M20 28L27 20"
        stroke={active ? "#151515" : color}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M25 20H29V24"
        stroke={active ? "#151515" : color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </Svg>
  );
}

function StopTabIcon({ active, className }: IconProps) {
  const color = active ? "#0a84ff" : "currentColor";
  return (
    <Svg className={className}>
      <path d="M11 33H37" stroke={color} strokeLinecap="round" strokeWidth="2.4" />
      <path d="M14 18H34" stroke={color} strokeLinecap="round" strokeWidth="2.4" />
      <path d="M16 18V33" stroke={color} strokeLinecap="round" strokeWidth="2.4" />
      <path d="M32 18V33" stroke={color} strokeLinecap="round" strokeWidth="2.4" />
      <path d="M17 25H31" stroke={color} strokeLinecap="round" strokeWidth="2" />
      <path d="M20 33V38" stroke={color} strokeLinecap="round" strokeWidth="2.4" />
      <path d="M28 33V38" stroke={color} strokeLinecap="round" strokeWidth="2.4" />
    </Svg>
  );
}

function MoreTabIcon({ active, className }: IconProps) {
  const color = active ? "#0a84ff" : "currentColor";
  return (
    <Svg className={className}>
      <circle cx="16" cy="24" fill={color} r="2.8" />
      <circle cx="24" cy="24" fill={color} r="2.8" />
      <circle cx="32" cy="24" fill={color} r="2.8" />
    </Svg>
  );
}

function TicketBurstIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M10 30L35 10L41 18L36 22L39 26L15 45L10 38L14 35L10 30Z"
        fill="currentColor"
      />
      <path d="M18 23L22 28" stroke="#1c1c1e" strokeLinecap="round" strokeWidth="2.5" />
      <path d="M26 17L30 22" stroke="#1c1c1e" strokeLinecap="round" strokeWidth="2.5" />
      <path d="M13 13L17 17" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      <path d="M6 23H12" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      <path d="M28 4V10" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
    </Svg>
  );
}

function DownloadTrayIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M24 7V29" stroke="currentColor" strokeLinecap="round" strokeWidth="4" />
      <path
        d="M14 21L24 31L34 21"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path d="M12 39H36" stroke="currentColor" strokeLinecap="round" strokeWidth="4" />
    </Svg>
  );
}

function PaymentIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect fill="currentColor" height="29" rx="3" width="39" x="5" y="11" />
      <rect fill="#1c1c1e" height="5" rx="1" width="28" x="11" y="27" />
    </Svg>
  );
}

function InfoCircleIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="24" cy="24" fill="currentColor" r="18" />
      <circle cx="24" cy="15" fill="#1c1c1e" r="2.3" />
      <rect fill="#1c1c1e" height="17" rx="2" width="5" x="21.5" y="22" />
    </Svg>
  );
}

function GearIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M21 5H27L29 11C30.3 11.4 31.5 11.9 32.7 12.6L38.4 9.7L42.6 13.9L39.7 19.6C40.3 20.8 40.9 22 41.2 23.3L47 25.1V31.1L41 33.1C40.6 34.4 40.1 35.6 39.4 36.8L42.2 42.4L38 46.6L32.4 43.8C31.2 44.5 29.9 45 28.6 45.4L26.7 51H20.7L18.8 45.4C17.5 45 16.3 44.5 15.1 43.8L9.5 46.6L5.3 42.4L8.1 36.8C7.4 35.6 6.9 34.4 6.5 33.1L1 31.2V25.2L6.5 23.3C6.9 22 7.4 20.8 8.1 19.6L5.2 13.9L9.4 9.7L15.1 12.6C16.3 11.9 17.5 11.4 18.8 11L21 5Z"
        fill="currentColor"
        transform="scale(.9) translate(2 0)"
      />
      <circle cx="24" cy="28" fill="#1c1c1e" r="7" />
    </Svg>
  );
}

function ChevronIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M19 14L29 24L19 34"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </Svg>
  );
}

function HelpBubbleIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M12 11H36C39.3 11 42 13.7 42 17V29C42 32.3 39.3 35 36 35H27L20 42V35H12C8.7 35 6 32.3 6 29V17C6 13.7 8.7 11 12 11Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M20 20C20.3 16.6 23.1 14.8 26.2 15.5C29 16.1 30.8 18.4 30.4 21C30.1 23.1 28.8 24 26.9 25.2C25.4 26.2 24.5 27.1 24.5 29"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <circle cx="24.5" cy="33.6" fill="currentColor" r="1.9" />
    </Svg>
  );
}

function SlidersIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9 14H39" stroke="currentColor" strokeLinecap="round" strokeWidth="2.7" />
      <path d="M9 24H39" stroke="currentColor" strokeLinecap="round" strokeWidth="2.7" />
      <path d="M9 34H39" stroke="currentColor" strokeLinecap="round" strokeWidth="2.7" />
      <circle cx="29" cy="14" fill="#101010" r="4" stroke="currentColor" strokeWidth="2.7" />
      <circle cx="19" cy="24" fill="#101010" r="4" stroke="currentColor" strokeWidth="2.7" />
      <circle cx="31" cy="34" fill="#101010" r="4" stroke="currentColor" strokeWidth="2.7" />
    </Svg>
  );
}

function SearchIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="21" cy="21" r="12" stroke="currentColor" strokeWidth="3" />
      <path d="M30.5 30.5L40 40" stroke="currentColor" strokeLinecap="round" strokeWidth="3.5" />
    </Svg>
  );
}

function LocationArrowIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M39 7L8 22L22 27L27 41L39 7Z" fill="currentColor" />
      <path d="M22 27L39 7L27 41" stroke="#0064c8" strokeLinejoin="round" strokeWidth="1.2" />
    </Svg>
  );
}

function SwapVerticalIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M18 8V39" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
      <path
        d="M10 17L18 9L26 17"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <path d="M31 40V9" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
      <path
        d="M23 31L31 39L39 31"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
    </Svg>
  );
}

function HomeCircleIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M10 24L24 12L38 24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M15 24V38H33V24"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path d="M22 38V30H27V38" stroke="currentColor" strokeLinejoin="round" strokeWidth="4" />
    </Svg>
  );
}

function BriefcaseCircleIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect
        height="22"
        rx="2"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="4"
        width="31"
        x="8.5"
        y="17"
      />
      <path d="M18 17V13H30V17" stroke="currentColor" strokeWidth="4" />
      <path d="M24 17V39" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
    </Svg>
  );
}
