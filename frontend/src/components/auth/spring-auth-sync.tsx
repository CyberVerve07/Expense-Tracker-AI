"use client";

import { useEffect } from "react";
import { fetchCurrentUser } from "@/lib/auth/spring-auth";
import { subscribeToUserData } from "@/lib/firebase/db";
import { useQuantumStore } from "@/store/quantum-store";

export default function SpringAuthSync() {
  const token = useQuantumStore((state) => state.token);
  const user = useQuantumStore((state) => state.user);
  const setAuth = useQuantumStore((state) => state.setAuth);
  const logout = useQuantumStore((state) => state.logout);
  const setCloudData = useQuantumStore((state) => state.setCloudData);
  const hydrateFromBackend = useQuantumStore((state) => state.hydrateFromBackend);

  // Verify persisted JWT against Spring Boot /api/auth/me
  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    fetchCurrentUser(token)
      .then((verifiedUser) => {
        if (!cancelled) {
          setAuth(verifiedUser, token);
          hydrateFromBackend(token);
        }
      })
      .catch(() => {
        if (!cancelled) {
          logout();
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, setAuth, logout, hydrateFromBackend]);

  // Optional Firestore data sync keyed by Spring Boot user ID
  useEffect(() => {
    if (!user?.id) return;
    const unsubscribeDb = subscribeToUserData(user.id, (data) => {
      setCloudData(data);
    });
    return () => unsubscribeDb();
  }, [user?.id, setCloudData]);

  return null;
}
