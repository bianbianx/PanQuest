import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  Bluetooth,
  Wifi,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Send,
  Smartphone,
  BookOpen,
  PenTool,
  HelpCircle,
  Home,
} from 'lucide-react';
import { UserProfile } from '../types';

// Nordic UART Service UUIDs shared with esp32_panquest.ino
export const BLE_SERVICE_UUID = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
export const BLE_RX_CHAR_UUID = '6e400002-b5a3-f393-e0a9-e50e24dcca9e'; // Write: Web -> ESP32
export const BLE_TX_CHAR_UUID = '6e400003-b5a3-f393-e0a9-e50e24dcca9e'; // Notify: ESP32 -> Web

export interface TabletTelemetry {
  xp?: number;
  streak?: number;
  wordIdx?: number;
  writeIdx?: number;
  quizScore?: number;
  mode?: string | number;
  wifi?: number;
  ip?: string;
  char?: string;
}

interface HardwareSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  wifiDeviceOnline: boolean;
  wifiDeviceIp: string | null;
  lastWifiSyncAt: number | null;
  bleConnected: boolean;
  bleDeviceName: string | null;
  bleStatusText: string;
  onConnectBle: () => Promise<void>;
  onDisconnectBle: () => void;
  onSendBleText: (payload: string) => Promise<boolean>;
  onManualWifiSync: () => Promise<void>;
  onSendRemoteCommand: (cmd: string) => Promise<void>;
}

export function HardwareSyncModal({
  isOpen,
  onClose,
  profile,
  wifiDeviceOnline,
  wifiDeviceIp,
  lastWifiSyncAt,
  bleConnected,
  bleDeviceName,
  bleStatusText,
  onConnectBle,
  onDisconnectBle,
  onSendBleText,
  onManualWifiSync,
  onSendRemoteCommand,
}: HardwareSyncModalProps) {
  const [serverUrls, setServerUrls] = useState<string[]>([]);
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [serverHost, setServerHost] = useState('');
  const [actionMsg, setActionMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const webBluetoothSupported =
    typeof navigator !== 'undefined' && 'bluetooth' in navigator;

  const fetchServerStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/device/status');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.serverUrls)) {
        setServerUrls(data.serverUrls);
        if (!serverHost && data.serverUrls.length > 0) {
          setServerHost(data.serverUrls[0]);
        }
      }
    } catch {
      // ignore
    }
  }, [serverHost]);

  useEffect(() => {
    if (isOpen) {
      fetchServerStatus();
      setActionMsg(null);
    }
  }, [isOpen, fetchServerStatus]);

  if (!isOpen) return null;

  const handleSendWifiOverBle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bleConnected) {
      setActionMsg({ type: 'err', text: 'Connect to PanQuest-Tablet over Bluetooth first.' });
      return;
    }
    if (!wifiSsid.trim()) {
      setActionMsg({ type: 'err', text: 'Please enter your 2.4 GHz Wi-Fi name (SSID).' });
      return;
    }
    setBusy(true);
    try {
      const payload = `WIFI:${JSON.stringify({
        ssid: wifiSsid.trim(),
        pass: wifiPass,
        host: (serverHost || serverUrls[0] || window.location.origin).trim(),
      })}`;
      const ok = await onSendBleText(payload);
      setActionMsg(
        ok
          ? { type: 'ok', text: 'Wi-Fi settings sent! Your ESP-32S is connecting now.' }
          : { type: 'err', text: 'Failed to send Wi-Fi settings over Bluetooth.' }
      );
    } finally {
      setBusy(false);
    }
  };

  const handlePushProgressBle = async () => {
    setBusy(true);
    try {
      const payload = `SYNC:${JSON.stringify({
        xp: profile.xp,
        streak: profile.streak,
      })}`;
      const ok = await onSendBleText(payload);
      setActionMsg(
        ok
          ? { type: 'ok', text: `Synced ${profile.xp} XP & ${profile.streak} streak via Bluetooth!` }
          : { type: 'err', text: 'Could not sync over Bluetooth.' }
      );
    } finally {
      setBusy(false);
    }
  };

  const handleManualWifi = async () => {
    setBusy(true);
    try {
      await onManualWifiSync();
      await fetchServerStatus();
      setActionMsg({ type: 'ok', text: 'Wi-Fi state synced with PanQuest server!' });
    } catch {
      setActionMsg({ type: 'err', text: 'Failed to reach PanQuest server.' });
    } finally {
      setBusy(false);
    }
  };

  const handleRemoteMode = async (modeCmd: string, label: string) => {
    setBusy(true);
    try {
      await onSendRemoteCommand(modeCmd);
      setActionMsg({ type: 'ok', text: `Sent "${label}" to PanQuest Tablet!` });
    } catch {
      setActionMsg({ type: 'err', text: `Failed to send "${label}".` });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="PanQuest Tablet Wireless Sync"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 flex items-center justify-center text-white">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">
                PanQuest Tablet Sync
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dual Wi-Fi + Bluetooth (BLE) for ESP-32S
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Feedback Banner */}
          {actionMsg && (
            <div
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold border-2 ${
                actionMsg.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300'
                  : 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-300'
              }`}
            >
              {actionMsg.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{actionMsg.text}</span>
            </div>
          )}

          {/* Section 1: Wi-Fi Sync */}
          <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wifi className={`w-5 h-5 ${wifiDeviceOnline ? 'text-emerald-500' : 'text-slate-400'}`} />
                <span className="font-black text-sm text-slate-800 dark:text-slate-100">
                  Wi-Fi Auto-Sync
                </span>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                  wifiDeviceOnline
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {wifiDeviceOnline ? `Online (${wifiDeviceIp || 'LAN'})` : 'Waiting for tablet'}
              </span>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <p>
                Server URL for ESP-32S:{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold text-emerald-700 dark:text-emerald-400">
                  {serverUrls[0] || window.location.origin}
                </code>
              </p>
              {lastWifiSyncAt && (
                <p className="text-[11px] text-slate-400">
                  Last Wi-Fi sync: {new Date(lastWifiSyncAt).toLocaleTimeString()}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={handleManualWifi}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 text-white font-extrabold text-xs transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
              <span>Sync Progress Over Wi-Fi Now</span>
            </button>
          </div>

          {/* Section 2: Bluetooth (BLE) Sync */}
          <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bluetooth className={`w-5 h-5 ${bleConnected ? 'text-sky-500' : 'text-slate-400'}`} />
                <span className="font-black text-sm text-slate-800 dark:text-slate-100">
                  Bluetooth (BLE) Direct Sync
                </span>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                  bleConnected
                    ? 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {bleConnected ? bleDeviceName || 'Paired' : 'Not paired'}
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">{bleStatusText}</p>

            {!webBluetoothSupported ? (
              <div className="text-xs text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
                Web Bluetooth requires <strong>Chrome</strong> or <strong>Edge</strong> on desktop/Android.
              </div>
            ) : (
              <div className="flex gap-2">
                {!bleConnected ? (
                  <button
                    type="button"
                    onClick={onConnectBle}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 border-b-4 border-sky-700 text-white font-extrabold text-xs transition-all cursor-pointer"
                  >
                    <Bluetooth className="w-4 h-4" />
                    <span>Pair PanQuest-Tablet</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handlePushProgressBle}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 border-b-4 border-sky-700 text-white font-extrabold text-xs transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Push XP via BLE</span>
                    </button>
                    <button
                      type="button"
                      onClick={onDisconnectBle}
                      className="py-2.5 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-extrabold text-xs cursor-pointer"
                    >
                      Disconnect
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Send Wi-Fi Credentials Over BLE */}
            {bleConnected && (
              <form onSubmit={handleSendWifiOverBle} className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Configure Tablet Wi-Fi Wirelessly (via BLE)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="2.4 GHz Wi-Fi SSID"
                    value={wifiSsid}
                    onChange={(e) => setWifiSsid(e.target.value)}
                    className="px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-sky-500"
                  />
                  <input
                    type="password"
                    placeholder="Wi-Fi Password"
                    value={wifiPass}
                    onChange={(e) => setWifiPass(e.target.value)}
                    className="px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-sky-500"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Server URL (e.g. http://192.168.1.10:3000)"
                  value={serverHost}
                  onChange={(e) => setServerHost(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold outline-none focus:border-sky-500"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white font-extrabold text-xs cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Wi-Fi Setup to ESP-32S</span>
                </button>
              </form>
            )}
          </div>

          {/* Section 3: Remote Mode Switcher (works over BLE or Wi-Fi!) */}
          <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <p className="font-black text-sm text-slate-800 dark:text-slate-100">
              Open Mode on PanQuest Tablet
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleRemoteMode('MODE:WRITE', 'Write Hanzi')}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs cursor-pointer"
              >
                <PenTool className="w-4 h-4" />
                <span>Write</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleRemoteMode('MODE:FLASHCARD', 'Flashcards')}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/40 border-2 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 font-extrabold text-xs cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleRemoteMode('MODE:QUIZ', 'Practice Quiz')}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/40 border-2 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 font-extrabold text-xs cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Quiz</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleRemoteMode('MODE:MENU', 'Home Menu')}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-extrabold text-xs cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
