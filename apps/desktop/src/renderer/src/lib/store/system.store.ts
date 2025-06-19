import { create } from "zustand";
import { Tables } from "../database.types";
import { createDevice, getDevice } from "../services/system.service";
import { getUserId } from "../services/user.service";

type SystemStore = {
  deviceData: Tables<"devices"> | null;
  setDeviceData: () => Promise<void>;
};

const useSystemStore = create<SystemStore>((set) => ({
  deviceData: null,
  setDeviceData: async () => {
    const deviceData = await window.api.device.getDeviceInfo();
    const deviceExists = await getDevice(deviceData.deviceId);

    // if device exists on supabase
    if (deviceExists.data && deviceExists.data !== null) {
      set({ deviceData: deviceExists.data });
      return;
    }

    const user = await getUserId();

    if (user.error) {
      throw new Error("Handle fetch user id error");
    }

    const { data, error } = await createDevice({
      ...deviceData,
      userId: user.data,
    });

    if (error || !data) {
      console.error(error);
      throw new Error("Handle createDevice error.");
    }

    set({ deviceData: data! });
  },
}));

export default useSystemStore;
