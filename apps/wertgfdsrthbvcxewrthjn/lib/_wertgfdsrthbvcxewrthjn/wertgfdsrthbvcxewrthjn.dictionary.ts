
import { serviceDictionary } from "akanjs/dictionary";

import type { WertgfdsrthbvcxewrthjnEndpoint } from "./wertgfdsrthbvcxewrthjn.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<WertgfdsrthbvcxewrthjnEndpoint>((fn) => ({}))
  .translate({});
