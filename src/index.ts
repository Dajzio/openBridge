import { ExtensionContext } from "@foxglove/extension";
import "@oicl/openbridge-webcomponents/src/palettes/variables.css";
import { initExamplePanel } from "./ExamplePanel";

export function activate(extensionContext: ExtensionContext): void {
  extensionContext.registerPanel({ name: "Azimuth Thruster", initPanel: initExamplePanel });
}
