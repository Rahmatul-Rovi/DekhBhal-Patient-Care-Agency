// নোটিফিকেশন বদলালে Navbar কে জানায় (লাল সংখ্যা সাথে সাথে বদলাতে)
export function notifyChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("cg-notif-changed"));
  }
}