import { app } from "electron";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { nanoid } from "nanoid";
import path from "path";

const DEVICE_FILE_NAME = "device.json";

type DeviceData = {
  id: string;
};

function getDeviceFilePath(): string {
  return path.join(app.getPath("userData"), DEVICE_FILE_NAME);
}

export function getDeviceData() {
  const data = readDeviceFile();

  if (data !== null && !!data.id) {
    return data;
  }

  return saveDeviceFile();
}

export function readDeviceFile(): DeviceData | null {
  const filePath = getDeviceFilePath();

  if (existsSync(filePath)) {
    const content = readFileSync(filePath, "utf-8");
    return JSON.parse(content) as DeviceData;
  }

  return null;
}

export function saveDeviceFile() {
  console.log("Device file created");
  const info: DeviceData = {
    id: nanoid(),
  };

  const filePath = getDeviceFilePath();
  writeFileSync(filePath, JSON.stringify(info, null, 2), "utf-8");

  return info;
}
