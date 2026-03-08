"use client";

import { useEffect } from 'react';
import useStore from '@context/store';

export default function AuthInitializer({ user, token }) {
  const { setUser } = useStore();

  useEffect(() => {
    if (user) setUser(user);
  }, [user, setUser]);

  return null;
}
