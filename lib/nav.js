import {
  FiGrid,
  FiShoppingBag,
  FiFileText,
  FiTarget,
  FiRefreshCw,
  FiBookOpen,
  FiBarChart2,
  FiTag,
  FiClipboard,
  FiKey,
  FiAward,
} from "react-icons/fi";
import { LuMagnet } from "react-icons/lu";

// Sidebar structure. Items with children render as expandable groups.
export const sidebarNav = [
  { label: "Dashboard", href: "/dashboard", icon: FiGrid },
  { label: "Sell Now", href: "/sell-now", icon: FiShoppingBag },
  {
    label: "Request Offline Quote",
    icon: FiFileText,
    badge: "NEW",
    children: [
      {
        group: "Motor",
        items: [
          { label: "Motor Request V2", href: "/offline/motor-v2" },
          { label: "All Motor Requests", href: "/offline/motor-all" },
          { label: "Motor Request", href: "/offline/motor-request" },
        ],
      },
      {
        group: "Health",
        items: [
          { label: "All Health Request", href: "/offline/health-all" },
          { label: "All Health Request (v2)", href: "/offline/health-all-v2" },
        ],
      },
      {
        group: "Life",
        items: [
          { label: "New Investment Request", href: "/offline/life-investment" },
          { label: "New Term Request", href: "/offline/life-term" },
          { label: "All Life Request (v2)", href: "/offline/life-all-v2" },
        ],
      },
      {
        group: "Other",
        items: [{ label: "New Other Request", href: "/offline/mapping" }],
      },
      {
        group: "Mapping",
        items: [{ label: "Mapping", href: "/offline/mapping" }],
      },
    ],
  },
  { label: "Lead", href: "/leads", icon: LuMagnet },
  { label: "Contest", href: "/contests", icon: FiTarget, badge: "NEW" },
  { label: "Renewals", href: "/renewals", icon: FiRefreshCw },
  {
    label: "Knowledge Bank",
    icon: FiBookOpen,
    children: [
      {
        items: [
          { label: "Articles", href: "/knowledge/articles" },
          { label: "Newsletter", href: "/knowledge/newsletter" },
          { label: "Brochure", href: "/knowledge/brochure" },
          { label: "Product Videos", href: "/knowledge/product-videos" },
          { label: "Regional Videos", href: "/knowledge/regional-videos" },
          { label: "Saksham: Life Training", href: "/knowledge/saksham" },
        ],
      },
    ],
  },
  {
    label: "Reports",
    icon: FiBarChart2,
    children: [
      {
        items: [
          { label: "Bookings", href: "/reports/bookings" },
          { label: "Product Wise", href: "/reports/product-wise" },
        ],
      },
    ],
  },
  {
    label: "Tickets",
    icon: FiTag,
    children: [
      {
        items: [
          { label: "Endorsement & Other", href: "/tickets/endorsement" },
          { label: "PO Tickets", href: "/tickets/po" },
        ],
      },
    ],
  },
  {
    label: "Claims",
    icon: FiClipboard,
    children: [
      {
        group: "Motor",
        items: [
          { label: "View Request", href: "/claims/view" },
          { label: "Raise New", href: "/claims/raise" },
        ],
      },
    ],
  },
  { label: "Insurer User ID", href: "/insurer-id", icon: FiKey },
  { label: "My Trainings", href: "/trainings", icon: FiAward },
];

// Profile dropdown links (top-right avatar menu).
export const profileNav = [
  { label: "My Account", href: "/profile", badge: "NEW" },
  { label: "IRDA Commission Statement", href: "/irda-commission", badge: "NEW" },
  { label: "My Certificates", href: "/certificates" },
  { label: "Motor PO Grid", href: "/po-grid/motor" },
  { label: "Health PO Grid", href: "/po-grid/health" },
  { label: "Statement", href: "/statement" },
  { label: "Logged-in Devices", href: "/devices" },
  { label: "Certification", href: "/courses" },
];
