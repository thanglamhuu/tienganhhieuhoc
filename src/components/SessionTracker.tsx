import { useEffect, useRef } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { handleFirestoreError, OperationType } from "../utils/firestoreErrorHandler";

interface SessionTrackerProps {
  user: any;
}

export function parseUserAgent(ua: string) {
  let os = "Unknown OS";
  let browser = "Unknown Browser";
  let deviceType = "Desktop";

  // OS detection
  if (/windows/i.test(ua)) os = "Windows";
  else if (/macintosh/i.test(ua)) os = "macOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/linux/i.test(ua)) os = "Linux";

  // Browser detection
  if (/edg/i.test(ua)) browser = "Edge";
  else if (/chrome/i.test(ua) && !/chromium/i.test(ua)) browser = "Chrome";
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = "Safari";
  else if (/firefox/i.test(ua)) browser = "Firefox";
  else if (/opr|opera/i.test(ua)) browser = "Opera";

  // Device Type detection
  if (/mobile|iphone|ipod|android/i.test(ua)) {
    if (/ipad|tablet/i.test(ua)) {
      deviceType = "Tablet";
    } else {
      deviceType = "Mobile";
    }
  } else if (/ipad|tablet/i.test(ua)) {
    deviceType = "Tablet";
  }

  return { os, browser, deviceType };
}

export default function SessionTracker({ user }: SessionTrackerProps) {
  const hasTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!user || !user.uid) return;

    const now = new Date();
    const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const currentDateStr = `${currentMonthStr}-${String(now.getDate()).padStart(2, "0")}`;
    
    const sessionKey = `tracked_session_${user.uid}_${currentDateStr}`;

    // Check if we tracked this in this session, or sessionStorage
    if (hasTrackedRef.current === sessionKey || sessionStorage.getItem(sessionKey) === "true") {
      return;
    }

    hasTrackedRef.current = sessionKey;

    const trackSession = async () => {
      let geoData = {
        ip: "Unknown IP",
        city: "Unknown City",
        country: "Unknown Country",
      };

      try {
        const res = await fetch("https://ipapi.co/json/");
        if (res.ok) {
          const data = await res.json();
          geoData = {
            ip: data.ip || "Unknown IP",
            city: data.city || "Unknown City",
            country: data.country_name || "Unknown Country",
          };
        } else {
          throw new Error("ipapi failed");
        }
      } catch (err) {
        console.warn("Primary geolocation lookup failed, trying fallback:", err);
        try {
          const res = await fetch("https://ip-api.com/json");
          if (res.ok) {
            const data = await res.json();
            geoData = {
              ip: data.query || "Unknown IP",
              city: data.city || "Unknown City",
              country: data.country || "Unknown Country",
            };
          }
        } catch (fallbackErr) {
          console.error("Fallback geolocation lookup also failed:", fallbackErr);
        }
      }

      const deviceInfo = parseUserAgent(navigator.userAgent);

      try {
        const docPayload = {
          uid: user.uid,
          email: user.email || "",
          displayName: user.displayName || "Học viên",
          month: currentMonthStr,
          date: currentDateStr,
          createdAt: serverTimestamp(),
          ip: geoData.ip,
          os: deviceInfo.os,
          browser: deviceInfo.browser,
          deviceType: deviceInfo.deviceType,
          city: geoData.city,
          country: geoData.country,
        };

        await addDoc(collection(db, "login_sessions"), docPayload);
        sessionStorage.setItem(sessionKey, "true");
      } catch (e) {
        hasTrackedRef.current = null;
        console.error("Failed to track login session:", e);
        try {
          handleFirestoreError(e, OperationType.CREATE, "login_sessions");
        } catch (firestoreErr) {
          // Ignore
        }
      }
    };

    trackSession();
  }, [user]);

  return null;
}
