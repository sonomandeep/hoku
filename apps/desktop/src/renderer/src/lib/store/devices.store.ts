import { create } from "zustand";
import { Tables } from "../database.types";
import { getDevices } from "../services/devices.service";

/*
 * TODO:
 * 1. getDevices(): legge i device e li salva nello store
 * 2. devices: espone i devices con la seguente struttura
 *    {
 *      <device_id>: <device_data>,
 *      <device_id>: <device_data>
 *    }
 */

const useDevicesStore = create<{
  devices: Record<string, Tables<"devices">>;
  setDevices: () => Promise<void>;
}>((set) => ({
  devices: {},
  setDevices: async () => {
    const devices = await getDevices();
    const result: Record<string, Tables<"devices">> = {};

    devices.forEach((device) => {
      result[device.id] = device;
    });

    set(() => ({ devices: result }));
  },
}));

export default useDevicesStore;
