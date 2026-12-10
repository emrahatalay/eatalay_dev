import { capabilitiesRoute } from "../_capabilities/routes";

const route = capabilitiesRoute("tr");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
