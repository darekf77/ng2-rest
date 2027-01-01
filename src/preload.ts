//#region @backend
// THIS FILE IS GENERATED. DO NOT MODIFY.
import { contextBridge, ipcRenderer } from 'electron';

const validateChannel = (channel: string): string => {
  if (
    channel.startsWith('request--') ||
    channel.startsWith('response--') ||
    channel === 'taon-request'
  ) {
    return channel;
  }

  throw new Error(`Unsupported IPC channel: ${channel}`);
};

contextBridge.exposeInMainWorld('electron', {
  ipcRenderer: {
    invoke: (channel: string, ...args: any[]) =>
      ipcRenderer.invoke(validateChannel(channel), ...args),

    send: (channel: string, ...args: any[]) =>
      ipcRenderer.send(validateChannel(channel), ...args),

    on: (channel: string, callback: (...args: any[]) => void) => {
      validateChannel(channel);

      const listener = (_event: unknown, ...args: any[]) =>
        callback(undefined, ...args);

      ipcRenderer.on(channel, listener);

      return () => {
        ipcRenderer.removeListener(channel, listener);
      };
    },

    once: (channel: string, callback: (...args: any[]) => void) => {
      validateChannel(channel);

      const listener = (_event: unknown, ...args: any[]) =>
        callback(undefined, ...args);

      ipcRenderer.once(channel, listener);

      return () => {
        ipcRenderer.removeListener(channel, listener);
      };
    },
  },
});
// THIS FILE IS GENERATED. DO NOT MODIFY.
//#endregion