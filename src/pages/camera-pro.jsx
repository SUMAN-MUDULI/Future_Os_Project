import dynamic from "next/dynamic";
import CameraPro from "../apps/CameraPro";

const CameraPro = dynamic(() => import("../apps/CameraPro"), {
  ssr: false,
});

export default function CameraProPage() {
  return <CameraPro />;
}
