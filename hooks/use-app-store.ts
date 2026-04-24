"use client";

import { create } from "zustand";
import { demoData } from "@/lib/data/demo-data";
import { clearAppData, loadAppData, saveAppData } from "@/lib/data/storage";
import { defaultDerivatives } from "@/lib/domain/constants";
import { generateAssetBrief } from "@/lib/domain/brief-generator";
import { calculateHarvestRate } from "@/lib/domain/harvest-rate";
import { calculateProofStrength } from "@/lib/domain/proof-strength";
import { calculateSignalScore } from "@/lib/domain/scoring";
import {
  AppData,
  Asset,
  DecisionLog,
  Derivative,
  EnergyLog,
  Offer,
  ProofItem,
  RevenueEvent,
  Signal
} from "@/lib/domain/types";
import { createId } from "@/lib/utils/ids";

type AppState = AppData & {
  hydrated: boolean;
  initialize: () => void;
  resetDemoData: () => void;
  setActiveOffer: (offerId: string) => void;
  updateProfile: (payload: Partial<AppData["profile"]>) => void;
  addSignal: (signal: Omit<Signal, "id" | "createdAt" | "updatedAt" | "status"> & { status?: Signal["status"] }) => void;
  updateSignal: (id: string, payload: Partial<Signal>) => void;
  deleteSignal: (id: string) => void;
  createAssetFromSignal: (signalId: string) => void;
  addAsset: (asset: Omit<Asset, "id" | "createdAt" | "updatedAt" | "leverageScore" | "qualityScore" | "harvestRate">) => void;
  updateAsset: (id: string, payload: Partial<Asset>) => void;
  generateDerivatives: (assetId: string) => void;
  updateDerivative: (id: string, payload: Partial<Derivative>) => void;
  addProofItem: (proof: Omit<ProofItem, "id" | "createdAt" | "updatedAt" | "strength">) => void;
  updateProofItem: (id: string, payload: Partial<ProofItem>) => void;
  deleteProofItem: (id: string) => void;
  addRevenueEvent: (event: Omit<RevenueEvent, "id" | "createdAt">) => void;
  addEnergyLog: (log: Omit<EnergyLog, "id" | "createdAt">) => void;
  addDecisionLog: (log: Omit<DecisionLog, "id" | "createdAt" | "updatedAt">) => void;
  updateDecisionLog: (id: string, payload: Partial<DecisionLog>) => void;
  addOffer: (offer: Omit<Offer, "id" | "createdAt" | "updatedAt">) => void;
  updateOffer: (id: string, payload: Partial<Offer>) => void;
  exportData: () => string;
  importData: (raw: string) => { ok: boolean; message: string };
};

function persistState(data: AppData) {
  saveAppData(data);
}

function withPersistence(set: (partial: Partial<AppState> | ((state: AppState) => Partial<AppState>)) => void, updater: (state: AppState) => Partial<AppState>) {
  set((state) => {
    const next = updater(state);
    persistState({
      profile: next.profile ?? state.profile,
      activeOfferId: next.activeOfferId ?? state.activeOfferId,
      signals: next.signals ?? state.signals,
      offers: next.offers ?? state.offers,
      assets: next.assets ?? state.assets,
      assetSignals: next.assetSignals ?? state.assetSignals,
      derivatives: next.derivatives ?? state.derivatives,
      proofItems: next.proofItems ?? state.proofItems,
      revenueEvents: next.revenueEvents ?? state.revenueEvents,
      energyLogs: next.energyLogs ?? state.energyLogs,
      recommendations: next.recommendations ?? state.recommendations,
      decisionLogs: next.decisionLogs ?? state.decisionLogs
    });
    return next;
  });
}

function recalculateAssetHarvest(assetId: string, derivatives: Derivative[], assets: Asset[]) {
  return assets.map((asset) =>
    asset.id === assetId
      ? {
          ...asset,
          harvestRate: calculateHarvestRate(
            derivatives.filter((derivative) => derivative.parentAssetId === asset.id)
          )
        }
      : asset
  );
}

export const useAppStore = create<AppState>((set, get) => ({
  ...demoData,
  hydrated: false,
  initialize: () => {
    const stored = loadAppData();
    set({
      ...(stored ?? demoData),
      hydrated: true
    });
    persistState(stored ?? demoData);
  },
  resetDemoData: () => {
    clearAppData();
    set({ ...demoData, hydrated: true });
    persistState(demoData);
  },
  setActiveOffer: (offerId) =>
    withPersistence(set, () => ({
      activeOfferId: offerId
    })),
  updateProfile: (payload) =>
    withPersistence(set, (state) => ({
      profile: {
        ...state.profile,
        ...payload,
        updatedAt: new Date().toISOString()
      }
    })),
  addSignal: (signal) =>
    withPersistence(set, (state) => ({
      signals: [
        {
          ...signal,
          id: createId("sig"),
          status: signal.status ?? "unprocessed",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        ...state.signals
      ]
    })),
  updateSignal: (id, payload) =>
    withPersistence(set, (state) => ({
      signals: state.signals.map((signal) =>
        signal.id === id ? { ...signal, ...payload, updatedAt: new Date().toISOString() } : signal
      )
    })),
  deleteSignal: (id) =>
    withPersistence(set, (state) => ({
      signals: state.signals.filter((signal) => signal.id !== id),
      assetSignals: state.assetSignals.filter((link) => link.signalId !== id)
    })),
  createAssetFromSignal: (signalId) => {
    const state = get();
    const signal = state.signals.find((item) => item.id === signalId);
    if (!signal) return;

    const offer =
      state.offers.find((item) => item.id === state.activeOfferId) ??
      state.offers.find((item) => item.status === "active");

    const brief = generateAssetBrief({
      signal,
      profile: state.profile,
      offer
    });

    const assetId = createId("asset");
    withPersistence(set, (currentState) => ({
      assets: [
        {
          id: assetId,
          status: "brief",
          leverageScore: calculateSignalScore(signal),
          qualityScore: 0,
          harvestRate: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...brief
        },
        ...currentState.assets
      ],
      assetSignals: [
        {
          id: createId("asset_signal"),
          assetId,
          signalId
        },
        ...currentState.assetSignals
      ],
      signals: currentState.signals.map((item) =>
        item.id === signalId
          ? { ...item, status: "asset_created", updatedAt: new Date().toISOString() }
          : item
      )
    }));
  },
  addAsset: (asset) =>
    withPersistence(set, (state) => ({
      assets: [
        {
          ...asset,
          id: createId("asset"),
          leverageScore: 0,
          qualityScore: 0,
          harvestRate: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        ...state.assets
      ]
    })),
  updateAsset: (id, payload) =>
    withPersistence(set, (state) => ({
      assets: state.assets.map((asset) =>
        asset.id === id ? { ...asset, ...payload, updatedAt: new Date().toISOString() } : asset
      )
    })),
  generateDerivatives: (assetId) =>
    withPersistence(set, (state) => {
      const existingTypes = new Set(
        state.derivatives
          .filter((derivative) => derivative.parentAssetId === assetId)
          .map((derivative) => derivative.type)
      );
      const newDerivatives = defaultDerivatives
        .filter((type) => !existingTypes.has(type))
        .map((type) => ({
          id: createId("der"),
          parentAssetId: assetId,
          type,
          title: `${type} for ${state.assets.find((asset) => asset.id === assetId)?.title ?? "asset"}`,
          status: "not_started" as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
      const derivatives = [...newDerivatives, ...state.derivatives];
      return {
        derivatives,
        assets: recalculateAssetHarvest(assetId, derivatives, state.assets)
      };
    }),
  updateDerivative: (id, payload) =>
    withPersistence(set, (state) => {
      const derivatives = state.derivatives.map((derivative) =>
        derivative.id === id
          ? { ...derivative, ...payload, updatedAt: new Date().toISOString() }
          : derivative
      );
      const changed = derivatives.find((derivative) => derivative.id === id);
      return {
        derivatives,
        assets: changed
          ? recalculateAssetHarvest(changed.parentAssetId, derivatives, state.assets)
          : state.assets
      };
    }),
  addProofItem: (proof) =>
    withPersistence(set, (state) => {
      const item = {
        ...proof,
        id: createId("proof"),
        strength: calculateProofStrength(proof),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      return { proofItems: [item, ...state.proofItems] };
    }),
  updateProofItem: (id, payload) =>
    withPersistence(set, (state) => ({
      proofItems: state.proofItems.map((proof) =>
        proof.id === id
          ? {
              ...proof,
              ...payload,
              strength: calculateProofStrength({
                ...proof,
                ...payload
              }),
              updatedAt: new Date().toISOString()
            }
          : proof
      )
    })),
  deleteProofItem: (id) =>
    withPersistence(set, (state) => ({
      proofItems: state.proofItems.filter((proof) => proof.id !== id)
    })),
  addRevenueEvent: (event) =>
    withPersistence(set, (state) => ({
      revenueEvents: [
        {
          ...event,
          id: createId("rev"),
          createdAt: new Date().toISOString()
        },
        ...state.revenueEvents
      ]
    })),
  addEnergyLog: (log) =>
    withPersistence(set, (state) => ({
      energyLogs: [
        {
          ...log,
          id: createId("eng"),
          createdAt: new Date().toISOString()
        },
        ...state.energyLogs
      ]
    })),
  addDecisionLog: (log) =>
    withPersistence(set, (state) => ({
      decisionLogs: [
        {
          ...log,
          id: createId("dec"),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        ...state.decisionLogs
      ]
    })),
  updateDecisionLog: (id, payload) =>
    withPersistence(set, (state) => ({
      decisionLogs: state.decisionLogs.map((item) =>
        item.id === id
          ? { ...item, ...payload, updatedAt: new Date().toISOString() }
          : item
      )
    })),
  addOffer: (offer) =>
    withPersistence(set, (state) => ({
      offers: [
        {
          ...offer,
          id: createId("offer"),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        ...state.offers
      ]
    })),
  updateOffer: (id, payload) =>
    withPersistence(set, (state) => ({
      offers: state.offers.map((offer) =>
        offer.id === id ? { ...offer, ...payload, updatedAt: new Date().toISOString() } : offer
      )
    })),
  exportData: () =>
    JSON.stringify(
      (({
        profile,
        activeOfferId,
        signals,
        offers,
        assets,
        assetSignals,
        derivatives,
        proofItems,
        revenueEvents,
        energyLogs,
        recommendations,
        decisionLogs
      }) => ({
        profile,
        activeOfferId,
        signals,
        offers,
        assets,
        assetSignals,
        derivatives,
        proofItems,
        revenueEvents,
        energyLogs,
        recommendations,
        decisionLogs
      }))(get()),
      null,
      2
    ),
  importData: (raw) => {
    try {
      const parsed = JSON.parse(raw) as AppData;
      set({ ...parsed, hydrated: true });
      persistState(parsed);
      return { ok: true, message: "Data imported." };
    } catch {
      return { ok: false, message: "Invalid import payload." };
    }
  }
}));
