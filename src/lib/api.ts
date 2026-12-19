/**
 * API surface delegated to the shared playhub API package.
 */

import { createRequire } from "node:module";
import type { GameSummary } from "unofficial-ravensburger-playhub-api";

const require = createRequire(import.meta.url);
const playhubApi = require("unofficial-ravensburger-playhub-api") as typeof import("unofficial-ravensburger-playhub-api");

function normalizeGamesResponse(response: unknown): GameSummary[] {
  if (Array.isArray(response)) {
    return response as GameSummary[];
  }

  if (
    response &&
    typeof response === "object" &&
    "results" in response &&
    Array.isArray((response as { results?: unknown }).results)
  ) {
    return (response as { results: GameSummary[] }).results;
  }

  throw new Error("Unexpected games response shape");
}

export const STATUSES = playhubApi.STATUSES;
export const expandStatusesForApi = playhubApi.expandStatusesForApi;
export const loadFilterOptions = playhubApi.loadFilterOptions;
export const updateFilterMaps = playhubApi.updateFilterMaps;
export const fetchGameplayFormats = playhubApi.fetchGameplayFormats;
export const fetchCategories = playhubApi.fetchCategories;
export const fetchEventQuickFilters = playhubApi.fetchEventQuickFilters;
export const fetchEvents = playhubApi.fetchEvents;
export const fetchEventDetails = playhubApi.fetchEventDetails;
export const fetchEventRegistrations = playhubApi.fetchEventRegistrations;
export const fetchTournamentRoundStandings = playhubApi.fetchTournamentRoundStandings;
export const fetchTournamentRoundMatches = playhubApi.fetchTournamentRoundMatches;
export const fetchStores = playhubApi.fetchStores;
export const fetchStoreDetails = playhubApi.fetchStoreDetails;
export async function fetchGames(): Promise<GameSummary[]> {
  const response = await playhubApi.fetchGames() as unknown;
  return normalizeGamesResponse(response);
}
export const fetchGameDetails = playhubApi.fetchGameDetails;
export const geocodeAddress = playhubApi.geocodeAddress;
export const geocodePlaceId = playhubApi.geocodePlaceId;
export const autocompletePlaces = playhubApi.autocompletePlaces;
export const searchCardsQuick = playhubApi.searchCardsQuick;
export const searchCardsWithFilters = playhubApi.searchCardsWithFilters;
export const fetchCardById = playhubApi.fetchCardById;
export const resolveFormatIds = playhubApi.resolveFormatIds;
export const resolveCategoryIds = playhubApi.resolveCategoryIds;
export const resolveFormatIdsStrict = playhubApi.resolveFormatIdsStrict;
export const resolveCategoryIdsStrict = playhubApi.resolveCategoryIdsStrict;
export const getCategoryName = playhubApi.getCategoryName;
export const fetchAllRoundStandings = playhubApi.fetchAllRoundStandings;
export const getEventStandings = playhubApi.getEventStandings;
export const fetchAllEventStandings = playhubApi.fetchAllEventStandings;
export const areDecklistsPublished = playhubApi.areDecklistsPublished;
export const fetchEventDecklistEntries = playhubApi.fetchEventDecklistEntries;
export const searchEventDecklistEntries = playhubApi.searchEventDecklistEntries;
export const fetchDecklist = playhubApi.fetchDecklist;
