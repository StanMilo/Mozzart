import { useState, useEffect, useRef } from "react";
import {
  NEW_MATCH_ANIMATION_DURATION,
  REMOVED_MATCH_ANIMATION_DURATION,
} from "../constants/animations";

/**
 * Hook to detect new matches, removed matches and handle animations
 * @param {Array} currentMatches - Current matches data
 * @returns {Object} - { isNewMatch, removedMatches, isRemovedMatch }
 */
export const useNewMatchDetection = (currentMatches, resetKey) => {
  const [isNewMatch, setIsNewMatch] = useState({});
  const [isRemovedMatch, setIsRemovedMatch] = useState({});
  const [removedMatches, setRemovedMatches] = useState([]);
  const previousMatchesRef = useRef([]);
  const timeoutRefsRef = useRef({});

  // Reset state when filter context changes (e.g., league/search/favorites)
  useEffect(() => {
    // Clear timeouts
    Object.values(timeoutRefsRef.current).forEach((t) => clearTimeout(t));
    timeoutRefsRef.current = {};
    // Reset animations and removed items
    setIsNewMatch({});
    setIsRemovedMatch({});
    setRemovedMatches([]);
    // Align previous to current filtered dataset to avoid cross-filter carryover
    if (Array.isArray(currentMatches)) {
      previousMatchesRef.current = JSON.parse(JSON.stringify(currentMatches));
    } else {
      previousMatchesRef.current = [];
    }
  }, [resetKey]);

  useEffect(() => {
    if (!currentMatches || !Array.isArray(currentMatches)) {
      return;
    }

    detectChanges(currentMatches);
  }, [currentMatches]);

  const detectChanges = (currentMatches) => {
    const previousIds = previousMatchesRef.current.map((m) => m.id);
    const currentIds = currentMatches.map((m) => m.id);

    // FIRST LOAD: Skip animation, just initialize the ref
    if (previousMatchesRef.current.length === 0) {
      previousMatchesRef.current = JSON.parse(JSON.stringify(currentMatches));
      return;
    }

    //  Compare with previous iteration
    const newMatches = currentMatches.filter(
      (m) => !previousIds.includes(m.id)
    );

    const removed = previousMatchesRef.current.filter(
      (m) => !currentIds.includes(m.id)
    );

    // Clear stale animation flags for matches that are now back
    const nowBackMatches = currentMatches
      .filter((m) => previousIds.includes(m.id))
      .map((m) => m.id);
    setIsNewMatch((prev) => {
      const updated = { ...prev };
      nowBackMatches.forEach((id) => {
        if (updated[id]) {
          delete updated[id];
        }
      });
      return updated;
    });
    setIsRemovedMatch((prev) => {
      const updated = { ...prev };
      nowBackMatches.forEach((id) => {
        if (updated[id]) {
          delete updated[id];
        }
      });
      return updated;
    });

    // Mark new matches for animation
    if (newMatches.length > 0) {
      const newMatchIds = {};
      newMatches.forEach((m) => {
        //  (avoid double animation)
        if (!removed.some((rm) => rm.id === m.id)) {
          newMatchIds[m.id] = true;
        }
      });

      // Merge with existing animations instead of replacing
      setIsNewMatch((prev) => ({ ...prev, ...newMatchIds }));

      // This prevents a match from having both isNew and isRemoved flags
      const newMatchIdsList = Object.keys(newMatchIds);
      setIsRemovedMatch((prev) => {
        const updated = { ...prev };
        newMatchIdsList.forEach((matchId) => {
          if (updated[matchId]) {
            delete updated[matchId];
          }
        });

        return updated;
      });

      // Also remove from removedMatches state
      setRemovedMatches((prev) => {
        const filtered = prev.filter((m) => !newMatchIdsList.includes(m.id));

        return filtered;
      });

      newMatches.forEach((m) => {
        // Only create a timeout if one doesn't already exist for this match
        if (!timeoutRefsRef.current[`new_${m.id}`]) {
          const timeoutId = setTimeout(() => {
            setIsNewMatch((prev) => {
              const updated = { ...prev };
              delete updated[m.id];
              return updated;
            });
            delete timeoutRefsRef.current[`new_${m.id}`];
          }, NEW_MATCH_ANIMATION_DURATION);

          timeoutRefsRef.current[`new_${m.id}`] = timeoutId;
        }
      });
    }

    // Mark removed matches for animation
    if (removed.length > 0) {
      const removedIds = {};
      removed.forEach((m) => {
        removedIds[m.id] = true;
      });

      // Merge with existing animations instead of replacing
      setIsRemovedMatch((prev) => ({ ...prev, ...removedIds }));
      setRemovedMatches((prev) => [...prev, ...removed]);

      // Set individual timeout for EACH removed match
      removed.forEach((m) => {
        // Clear any existing timeout for this match
        if (timeoutRefsRef.current[`removed_${m.id}`]) {
          clearTimeout(timeoutRefsRef.current[`removed_${m.id}`]);
        }

        const timeoutId = setTimeout(() => {
          setIsRemovedMatch((prev) => {
            const updated = { ...prev };
            delete updated[m.id];
            return updated;
          });
          setRemovedMatches((prev) => prev.filter((item) => item.id !== m.id));
          delete timeoutRefsRef.current[`removed_${m.id}`];
        }, REMOVED_MATCH_ANIMATION_DURATION);

        timeoutRefsRef.current[`removed_${m.id}`] = timeoutId;
      });
    }

    // Update previous matches
    previousMatchesRef.current = JSON.parse(JSON.stringify(currentMatches));
  };

  useEffect(() => {
    return () => {
      Object.values(timeoutRefsRef.current).forEach((timeout) => {
        clearTimeout(timeout);
      });
      timeoutRefsRef.current = {};
    };
  }, []);

  return { isNewMatch, removedMatches, isRemovedMatch };
};
