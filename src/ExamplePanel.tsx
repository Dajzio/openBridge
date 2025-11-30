import type { PanelExtensionContext } from "@foxglove/extension";
import "@oicl/openbridge-webcomponents/src/navigation-instruments/azimuth-thruster";
import "@oicl/openbridge-webcomponents/src/palettes/variables.css";
import "@oicl/openbridge-webcomponents/src/navigation-instruments";

export function initExamplePanel(context: PanelExtensionContext): () => void {
  const root = document.createElement("div");
  root.style.width = "100%";
  root.style.height = "100%";

  root.innerHTML = `
    <div class="obc-component-size-regular">
      <div class="wrapper" style="width: 512px; height: 512px">
        <AzimuthThruster angle={45} thrust={30} />
      </div>
    </div>
  `;

  context.panelElement.appendChild(root);

  return () => {
    context.panelElement.removeChild(root);
  };
}
