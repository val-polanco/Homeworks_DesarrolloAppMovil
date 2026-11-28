import { Preferences } from "@capacitor/preferences";

export interface UAOConnectPreferences {
  showResolved: boolean;
  newestFirst: boolean;
}

const DEFAULT_PREFERENCES: UAOConnectPreferences = {
  showResolved: true,
  newestFirst: true,
};

const savedKey = (userId: string) =>
  `uao-connect-saved-reports-${userId}`;

const preferencesKey = (userId: string) =>
  `uao-connect-preferences-${userId}`;


/* ================================
   REPORTES GUARDADOS / FAVORITOS
================================ */

export const getSavedReportIds = async (
  userId: string
): Promise<string[]> => {
  const result = await Preferences.get({
    key: savedKey(userId),
  });

  if (!result.value) {
    return [];
  }

  try {
    const parsed = JSON.parse(result.value);

    return Array.isArray(parsed)
      ? parsed
      : [];
  } catch {
    return [];
  }
};


export const setSavedReportIds = async (
  userId: string,
  ids: string[]
) => {
  await Preferences.set({
    key: savedKey(userId),
    value: JSON.stringify(ids),
  });
};


export const toggleSavedReport = async (
  userId: string,
  reportId: string
): Promise<{
  ids: string[];
  saved: boolean;
}> => {
  const current =
    await getSavedReportIds(userId);

  const alreadySaved =
    current.includes(reportId);

  const next = alreadySaved
    ? current.filter(
        (id) => id !== reportId
      )
    : [...current, reportId];

  await setSavedReportIds(
    userId,
    next
  );

  return {
    ids: next,
    saved: !alreadySaved,
  };
};


/* ================================
   PREFERENCIAS
================================ */

export const getUAOPreferences =
  async (
    userId: string
  ): Promise<UAOConnectPreferences> => {

    const result =
      await Preferences.get({
        key: preferencesKey(userId),
      });

    if (!result.value) {
      return DEFAULT_PREFERENCES;
    }

    try {
      return {
        ...DEFAULT_PREFERENCES,
        ...JSON.parse(result.value),
      };
    } catch {
      return DEFAULT_PREFERENCES;
    }
  };


export const saveUAOPreferences =
  async (
    userId: string,
    preferences: UAOConnectPreferences
  ) => {
    await Preferences.set({
      key: preferencesKey(userId),
      value:
        JSON.stringify(
          preferences
        ),
    });
  };
